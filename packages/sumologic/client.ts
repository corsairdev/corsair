export function deployment(raw: string) {
	const value = raw.trim().toLowerCase();
	if (/^(?:us1|us2|au|ca|ch|de|eu|fed|jp|kr)$/.test(value)) return value;
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('Unknown Sumo Logic deployment');
	}
	const match =
		/^(?:service|api|app)(?:\.(us2|au|ca|ch|de|eu|fed|jp|kr))?\.sumologic\.com$/.exec(
			url.hostname,
		);
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		!match
	)
		throw new Error('Unknown Sumo Logic deployment');
	return match[1] ?? 'us1';
}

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

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const {
		oauth,
		key,
		accessId,
		region,
	}: { oauth: boolean; key: string; accessId: string; region: string } =
		JSON.parse(resolved);

	const route = routes[id];
	const { method, path } = route;
	const fields: Record<string, unknown> = { ...args, ...route.fixed };
	const target = path.replace(/\{([\w.-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		delete fields[name];
		if (typeof value !== 'string' && typeof value !== 'number')
			throw new Error('Invalid path');
		const parts = [String(value)];
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/?#%\u0000-\u001f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join('/job/');
	});
	const code = deployment(region);
	const url = new URL(
		'https://api.' +
			(code === 'us1' ? '' : code + '.') +
			'sumologic.com/api' +
			target,
	);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set(
		'Authorization',
		oauth
			? 'Bearer ' + key
			: 'Basic ' + Buffer.from(accessId + ':' + key).toString('base64'),
	);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			route.form ? 'application/x-www-form-urlencoded' : 'application/json',
		);
	for (const [k, v] of Object.entries(fields))
		if (v !== undefined) url.searchParams.set(k, String(v));
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body:
				body === undefined
					? undefined
					: route.form
						? new URLSearchParams(body as Record<string, string>).toString()
						: JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'SumoLogic connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'SumoLogic ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (Number(route.status) === 204)
			return response.status === 204 ? null : undefined;
		return JSON.parse(await read(response));
	} catch {
		return undefined;
	}
}
