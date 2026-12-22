import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
const privateField =
	/^(?:protect_code|base64_encoded_data|password|password_hash|rp_token|reset_password_token|access_token|consumer_secret|token_secret|cc_number|cc_cid|cc_cvv|cc_owner|cc_number_enc|cc_ss_start_month|cc_ss_start_year|cc_ss_issue|cc_exp_month|cc_exp_year|cc_type|cc_last4|cc_trans_id|cc_number|additional_information|card_number|private_key|auth_token|gateway_token|payment_method_nonce|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
function scrub(value: unknown): unknown {
	if (typeof value === 'string') {
		if (
			/https?:\/\/[^\s]{1,2048}(?:[?&](?:token|signature|access_token|X-Amz-Signature|X-Goog-Signature|sig|api_key|activation_code|join_token|jwt|key)=|\/(?:invite|activate|join|reset-password)\/)/i.test(
				value,
			)
		)
			return '[private link omitted]';
		if (
			/(?:one[- ]time (?:password|code)|verification code|activation code|login code|your otp)\D{0,18}\d{4,10}\b/i.test(
				value,
			)
		)
			return '[private code omitted]';
	}
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					(typeof v !== 'object' && typeof v !== 'string'),
			)
			.map(([k, v]) => [k, userMap.test(k) ? v : scrub(v)]),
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
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid AdobeCommerce path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, baseUrl } = JSON.parse(resolved) as {
		key: string;
		baseUrl: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	const server = new URL(
		baseUrl.includes('://') ? baseUrl : 'https://' + baseUrl,
	);
	if (
		server.username ||
		server.password ||
		/[\\@]/.test(baseUrl.split(/[?#]/)[0] ?? '') ||
		!(
			server.protocol === 'https:' ||
			(server.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(server.hostname))
		)
	)
		throw new Error('Invalid site URL. Use HTTPS or loopback HTTP.');
	const root =
		server.origin +
		server.pathname
			.replace(/\/+$/, '')
			.replace(/\/rest\/default(?:\/V1)?$/i, '');
	const url = new URL(root + '/rest/default' + target);
	headers.set('Authorization', 'Bearer ' + key);
	if (id === 'images.download') {
		headers.delete('Authorization');
		url.pathname = root.slice(server.origin.length) + target;
	}
	if (id === 'images.upload') {
		const upload = await resolveFileInput(FileInputSchema.parse(fields.body), {
			maxBytes: 16 * 1024 * 1024,
		});
		const entry = {
			media_type: 'image',
			label: fields.label ?? upload.filename,
			position: fields.position ?? 1,
			disabled: fields.disabled ?? false,
			types: [],
			content: {
				base64_encoded_data: Buffer.from(upload.bytes).toString('base64'),
				type: upload.contentType,
				name: upload.filename,
			},
		};
		fields.label = undefined;
		fields.position = undefined;
		fields.disabled = undefined;
		fields.body = { entry };
	}
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	if (
		'collection' in route &&
		!Object.entries(fields).some(
			([name, v]) => name.startsWith('searchCriteria[') && v !== undefined,
		)
	)
		fields['searchCriteria[pageSize]'] = 20;
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (Array.isArray(value)) {
			value.forEach((v, i) =>
				url.searchParams.append(k + '[' + i + ']', String(v)),
			);
			continue;
		}
		url.searchParams.append(k, String(value));
	}
	const isDownload = new Set<string>(['images.download']).has(id);
	if (isDownload) headers.set('Accept', '*/*');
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
			'AdobeCommerce connection failed.' +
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
			'AdobeCommerce ' +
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
		if (isDownload) {
			const bytes = await readBytes(response);
			if (!bytes.length) return undefined;
			return toFileOutput(bytes, response.headers.get('content-type'), {
				text: false,
				maxBytes: 128 * 1024 * 1024,
			});
		}
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		const text = await read(response);
		return scrub(JSON.parse(text));
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		return undefined;
	}
}
