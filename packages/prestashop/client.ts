function escapeXml(v: unknown) {
	return (typeof v === 'boolean' ? (v ? '1' : '0') : String(v))
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
}
function serialize(resource: string, data: object, id: unknown) {
	const values = Object.entries(data)
		.map(([k, v]) => {
			const content =
				typeof v === 'object' && v
					? Object.entries(v)
							.map(
								([lang, x]) =>
									'<language id="' + lang + '">' + escapeXml(x) + '</language>',
							)
							.join('')
					: escapeXml(v);
			return '<' + k + '>' + content + '</' + k + '>';
		})
		.join('');
	return (
		'<prestashop><' +
		resource +
		'>' +
		(id === undefined ? '' : '<id>' + escapeXml(id) + '</id>') +
		values +
		'</' +
		resource +
		'></prestashop>'
	);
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

const privateField =
	/^(?:.*(?:secret|password|passphrase|authorization|private[_-]?key|api[_-]?key|access[_-]?token|auth[_-]?token|signing[_-]?key|stream[_-]?key|recovery[_-]?code)|channel_credentials|client_credentials|secret_for_overridden_callback_urls|authentication|client_key|clientKey|credit_code|cc_number|cc_cid|cc_cvv|cc_owner|card_number|additional_information|userprivateaccesskey|enrolmentkey|enrolpassword|privateaccesskey|reset_password_token|reset_password_validity|securekey|passwd|secure_key|ws_key|wstoken|auth_pass|credentials|streamKey|api[_-]?key|access[_-]?token|auth[_-]?token|authorization|client[_-]?secret|secret|token|signing[_-]?(?:key|secret)|password|private[_-]?key|authorization_header|headers|webhook_secret|webhook_url|secret_key|api_secret|request_body|response_body|shareId|accessCode|shareToken|auth_secret|api_token|personal_access_token|__proto__|constructor|prototype|webhook_url|secret_key|environment_api_key|server_key|token_key)$/i;
// Sanitization visits scalars, arrays and objects before the endpoint schema validates the response.
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([k]) => !privateField.test(k))
			.map(([k, x]) => [k, scrub(x)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/?#%\u0000-\u001f]/.test(String(value))
		)
			throw new Error('Invalid PrestaShop path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, baseUrl } = JSON.parse(resolved) as {
		key: string;
		baseUrl: string;
	};
	const headers = new Headers({ Accept: 'application/json' });
	const server = new URL(
		baseUrl.includes('://') ? baseUrl : 'https://' + baseUrl,
	);
	if (
		server.username ||
		server.password ||
		/[?#\\@]/.test(baseUrl) ||
		!(
			server.protocol === 'https:' ||
			(server.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(server.hostname))
		)
	)
		throw new Error('Invalid site URL. Use HTTPS or loopback HTTP.');
	const root =
		server.origin + server.pathname.replace(/\/+$/, '').replace(/\/api$/i, '');
	const url = new URL(root + target);
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	url.searchParams.set('output_format', 'JSON');
	const body =
		'resource' in route && fields.body && typeof fields.body === 'object'
			? serialize(route.resource, fields.body, args.id)
			: undefined;
	fields.body = undefined;
	if (body) headers.set('Content-Type', 'application/xml');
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
			body: body,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'PrestaShop connection failed.' +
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
			'PrestaShop ' +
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
		if (
			method === 'DELETE' &&
			text === '' &&
			(response.status === 200 || response.status === 204)
		)
			return null;
		return scrub(JSON.parse(text));
	} catch {
		return undefined;
	}
}
