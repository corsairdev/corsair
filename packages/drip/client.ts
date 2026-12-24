import { AuthMissingError } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) return;
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	id: Id,
	args: Fields,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	const basic = /^Basic [A-Za-z0-9+/]+=*$/.test(key);
	if (!basic && (!key || /[^!-~]/.test(key)))
		throw new AuthMissingError('drip', 'api_key');
	const { path, query, method, riskLevel } = routes[id];
	const url = new URL(
		'https://api.getdrip.com' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (Array.isArray(value))
			for (const item of value) url.searchParams.append(n + '[]', String(item));
		else if (value !== undefined) url.searchParams.set(n, String(value));
	}
	const headers = new Headers({
		Authorization: basic ? key : 'Bearer ' + key,
		Accept: 'application/json',
		'User-Agent': 'Corsair-Drip/0.1',
	});
	const upload =
		id === 'images.upload'
			? (args.body as { file: FileInput; name?: string })
			: undefined;
	const file = upload
		? await resolveFileInput(upload.file, { maxBytes: 10485760 })
		: undefined;
	if (file && !file.file.size) throw new Error('An image cannot be empty');
	const body = JSON.stringify(
		file ? { filenames: [file.filename], name: upload?.name } : args.body,
	);
	if (method !== 'GET') headers.set('Content-Type', routes[id].media);
	const warning =
		riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error('Drip ' + id + ' connection failed.' + warning);
	}

	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const code = errorCode(problem, key);
		const status = response.status;
		throw new ApiError(
			{ method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Drip ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	// Request and response shapes vary by operation and are checked at runtime.
	let data: unknown;
	try {
		const text = await response.text();
		data = text.trim() ? JSON.parse(text) : null;
	} catch {
		throw new Error('Drip ' + id + ' returned an invalid response.' + warning);
	}
	if (
		data &&
		typeof data === 'object' &&
		'errors' in data &&
		Array.isArray(data.errors) &&
		data.errors.length
	) {
		const code = errorCode(data as Fields, key);
		throw new Error(
			'Drip ' +
				id +
				' failed' +
				(code ? ' (' + code + ')' : '') +
				'.' +
				warning,
		);
	}
	if (file) {
		// The upload form is a short-lived credential. Post exactly the issued fields, without Drip authorization.
		const issued = receipt.safeParse(data);
		if (!issued.success) {
			const id = z
				.object({ uploads: z.array(z.object({ image_id: imageId })) })
				.safeParse(data).data?.uploads[0]?.image_id;
			throw new Error(
				'Invalid image upload instructions. Check ' +
					(id ? 'images.get for ' + id : 'pending uploads') +
					' before retrying.',
			);
		}
		const job = issued.data.uploads[0]!;
		const form = new FormData();
		for (const [k, v] of Object.entries(job.multipart.fields))
			form.append(k, v);
		form.append(job.multipart.file_field, file.file, file.filename);
		let stored = false;
		try {
			const result = await fetch(job.url, {
				method: 'POST',
				headers: job.headers,
				body: form,
				redirect: 'manual',
				signal: AbortSignal.timeout(60000),
			});
			stored = result.ok;
		} catch {
			/* The object may have arrived. The image ID lets callers check before retrying. */
		}
		if (!stored)
			throw new Error(
				'Check images.get for ' + job.image_id + ' before retrying the upload.',
			);
		return { image_id: job.image_id };
	}
	if (id.startsWith('webhooks.')) {
		const checked = z
			.object({
				webhooks: z.array(z.looseObject({ post_url: z.string().nullish() })),
			})
			.safeParse(data);
		if (checked.success)
			for (const row of checked.data.webhooks) {
				if (row.post_url)
					try {
						const url = new URL(row.post_url);
						if (url.password) {
							url.password = '***';
							row.post_url = url.href;
						}
					} catch {
						Reflect.deleteProperty(row, 'post_url');
					}
			}
		if (checked.success && data && typeof data === 'object')
			return { ...data, webhooks: checked.data.webhooks };
	}
	return data;
}
const imageId = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const receipt = z.object({
	uploads: z
		.array(
			z.object({
				image_id: imageId,
				method: z.literal('POST'),
				url: z.url({ protocol: /^https$/ }),
				headers: z.record(z.string(), z.string()).optional(),
				multipart: z.object({
					file_field: z.string(),
					fields: z.record(z.string(), z.string()),
				}),
			}),
		)
		.min(1),
});

// Only fixed machine codes can leave the transport. Messages may contain customer data.
// Vendor failures may contain strings or numbers, or omit the code.
function safeCode(value: unknown, credential: string) {
	const raw = credential.startsWith('Basic ')
		? Buffer.from(credential.slice(6), 'base64').toString('utf8').slice(0, -1)
		: credential;
	const code =
		typeof value === 'string' || typeof value === 'number' ? String(value) : '';
	return /^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
		!code.includes(credential) &&
		!code.includes(raw)
		? code
		: '';
}
function errorCode(problem: Fields, credential: string) {
	const first = Array.isArray(problem.errors) ? problem.errors[0] : undefined;
	if (first && typeof first === 'object') {
		const code = safeCode(first.code, credential);
		const field = safeCode(first.attribute, credential);
		return [code, field].filter(Boolean).join(' ');
	}
	return safeCode(
		problem.code ?? problem.type ?? problem.errorcode,
		credential,
	);
}

export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Fields,
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		const fresh = await ctx._refreshAuth();
		return send(fresh, id, args);
	}
}
