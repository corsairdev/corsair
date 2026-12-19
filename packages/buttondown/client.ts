import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes as publicRoutes } from './endpoints/routes';
import { pathId, subscriberId } from './endpoints/types';

const routes = {
	...publicRoutes,
	'subscription.create': {
		method: 'POST',
		path: '/webhooks',
		auth: true,
		empty: false,
		riskLevel: 'destructive',
	},
	'subscription.update': {
		method: 'PATCH',
		path: '/webhooks/{id}',
		auth: true,
		empty: false,
		riskLevel: 'destructive',
	},
} as const;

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

// Provider responses can include configuration credentials. Strip them even
// in nested objects and undocumented fields before handing data to a caller.
const privateField =
	/^(?:api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|ip_address|error_message|response_headers|request_headers)$/i;
// Archive errors may quote raw messages, credentials or subscriber data.
// Keep the diagnostic vocabulary while withholding unrecognized details.
const importTerms = new Set(
	'a an and archive at attachment attachments bad be body column columns could csv data date duplicate email emails empty encoding error failed file for format found from header headers html import imported importing in invalid is json line malformed message missing no not of on or parse parsed parsing read required row rows source subject the this to too unable unsupported valid was were'.split(
		' ',
	),
);
function importError(message: string) {
	const words: string[] = [];
	for (const word of message.slice(0, 512).split(/\s+/)) {
		if (importTerms.has(word.replace(/[.,:]$/, '').toLowerCase()))
			words.push(word);
		else if (word && words.at(-1) !== '[redacted]') words.push('[redacted]');
	}
	return words.join(' ');
}
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
function scrub(value: unknown, imports = false): unknown {
	if (Array.isArray(value)) return value.map((item) => scrub(item, imports));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k]) => !privateField.test(k) || (imports && k === 'error_message'),
			)
			.map(([k, x]) => {
				if (imports && k === 'error_message' && typeof x === 'string')
					return [k, importError(x)];
				return [k, scrub(x, imports && k === 'results')];
			}),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		const schema = name === 'id_or_email' ? subscriberId : pathId;
		const parsed = schema.safeParse(
			typeof value === 'number' ? String(value) : value,
		);
		if (!parsed.success) throw new Error('Invalid Buttondown path');
		delete fields[name];
		return encodeURIComponent(parsed.data);
	});
	const url = new URL('https://api.buttondown.com/v1' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (route.auth) {
		if (!key || /[^\x21-\x7e]/.test(key))
			throw new AuthMissingError('buttondown', 'api_key');
		headers.set('Authorization', 'Token ' + key);
	}
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Buttondown connection failed.' +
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
			'Buttondown ' +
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
		if (route.empty) return response.status === 204 ? null : undefined;
		const text = await read(response);
		return scrub(
			JSON.parse(text),
			id === 'imports.get' || id === 'imports.list',
		);
	} catch {
		return undefined;
	}
}
