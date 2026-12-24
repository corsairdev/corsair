import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

function read(response: Response): Promise<string>;
function read(response: Response, binary: true): Promise<Buffer>;
async function read(
	response: Response,
	binary = false,
): Promise<Buffer | string> {
	if (!response.body) return binary ? Buffer.alloc(0) : '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 100 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return binary
			? Buffer.concat(parts)
			: Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';
import { server } from './server';
// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, baseUrl, oauth } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	const body = fields.body;
	Reflect.deleteProperty(fields, 'body');
	const target = path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const v = fields[field];
		Reflect.deleteProperty(fields, field);
		if (
			(typeof v !== 'number' && typeof v !== 'string') ||
			String(v)
				.split('/')
				.some((p) => !p || /^(?:\.|\.\.)$|[\\\u0000-\u001f\u007f]/.test(p))
		)
			throw new Error('Invalid path field ' + field);
		if (
			id === 'actionsCapabilities.getAction' ||
			id === 'actionsCapabilities.getCapabilities'
		)
			return String(v).split('/').map(encodeURIComponent).join('/');
		return encodeURIComponent(String(v));
	});
	const url = new URL(server(baseUrl) + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		for (const item of (route.csv as readonly string[]).includes(k)
			? [list.join(',')]
			: list)
			if (item != null)
				url.searchParams.append(
					Array.isArray(v) && ['columns', 'highlightedAttributes'].includes(k)
						? k + '[]'
						: k,
					String(item),
				);
	}
	const headers: Record<string, string> = {
		Accept: accept,
		Authorization: oauth
			? 'Bearer ' + key
			: 'Basic ' + Buffer.from('apikey:' + key).toString('base64'),
	};
	let payload: RequestInit['body'] | undefined;
	if (method === 'POST' || method === 'PATCH')
		headers['Content-Type'] = 'application/json';
	if (body !== undefined) {
		headers['Content-Type'] = contentType;
		payload = JSON.stringify(wrap ? { [wrap]: body } : body);
	}
	if (contentType === 'multipart/form-data') {
		const form = new FormData();
		// The selected operation validates this dynamic value at runtime.
		const data = body as Record<string, unknown>;
		const f = await resolveFileInput(FileInputSchema.parse(data.file), {
			maxBytes: 100 * 1024 * 1024,
		});
		form.append(
			'metadata',
			JSON.stringify(data.metadata ?? { fileName: f.filename }),
		);
		form.append('file', f.file);
		Reflect.deleteProperty(headers, 'Content-Type');
		payload = form;
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	try {
		const res = await fetch(url, {
			method,
			headers,
			body: payload,
			redirect: id === 'projects.copy' ? 'manual' : 'error',
			signal: AbortSignal.timeout(60000),
		});
		// The server acknowledges a queued project copy with a redirect. Only keep the job ID.
		if (id === 'projects.copy' && res.status === 302) {
			const location = res.headers.get('location') ?? '';
			const jobId = /\/api\/v3\/job_statuses\/([a-zA-Z0-9_-]+)\/?$/.exec(
				location,
			)?.[1];
			await res.body?.cancel().catch(() => undefined);
			return { accepted: true, jobId };
		}
		if (!res.ok) {
			const code = await read(res)
				.then((s) => JSON.parse(s)?.errorIdentifier?.split(':').pop())
				.catch(() => undefined);
			const suffix =
				typeof code === 'string' &&
				/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
				code !== key
					? ' ' +
						code +
						(code === 'UpdateConflict'
							? '. Read the work package again for its latest lockVersion.'
							: '')
					: '';
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'OpenProject ' +
					id +
					' failed (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		if (accept === 'application/pdf') {
			const bytes = await read(res, true);
			if (
				/html/i.test(res.headers.get('content-type') ?? '') ||
				bytes.subarray(0, 5).toString('ascii') !== '%PDF-'
			)
				throw new Error('Invalid PDF response');
			return toFileOutput(bytes, 'application/pdf', {
				filename: 'work-package.pdf',
			});
		}
		const text = await read(res);
		if (!text && route.empty) return null;
		const data = JSON.parse(text);
		if (
			id.startsWith('storages.') ||
			(id.startsWith('users.') && !id.endsWith('Schema'))
		) {
			for (const item of data?._embedded?.elements ?? [data]) {
				if (!item || typeof item !== 'object') continue;
				for (const name of [
					'applicationPassword',
					'currentPassword',
					'password',
				])
					Reflect.deleteProperty(item, name);
			}
		}
		return data;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('OpenProject ' + id + ': ' + reason + '.' + warning);
	}
}
