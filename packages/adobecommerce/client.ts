// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { createHmac, randomBytes } from 'node:crypto';
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

function escapeOAuth(s: string) {
	return encodeURIComponent(s).replace(
		/[!'()*]/g,
		(c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
	);
}
function authorize(
	url: URL,
	method: string,
	key: string,
	consumerKey?: string,
	consumerSecret?: string,
	tokenSecret?: string,
) {
	if (!consumerKey && !consumerSecret && !tokenSecret) return 'Bearer ' + key;
	if (!consumerKey || !consumerSecret || !tokenSecret)
		throw new Error(
			'Supply the consumer key, consumer secret and access token secret together.',
		);
	const oauth = {
		oauth_consumer_key: consumerKey,
		oauth_nonce: randomBytes(20).toString('hex'),
		oauth_signature_method: 'HMAC-SHA256',
		oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
		oauth_token: key,
		oauth_version: '1.0',
	};
	const parameters = [...url.searchParams, ...Object.entries(oauth)]
		.map(([k, v]) => [escapeOAuth(k), escapeOAuth(v)] as const)
		.sort(([a, b], [c, d]) =>
			a === c ? (b < d ? -1 : b === d ? 0 : 1) : a < c ? -1 : 1,
		)
		.map((parts) => parts.join('='))
		.join('&');
	const base = [method, url.origin + url.pathname, parameters]
		.map(escapeOAuth)
		.join('&');
	const signature = createHmac(
		'sha256',
		escapeOAuth(consumerSecret) + '&' + escapeOAuth(tokenSecret),
	)
		.update(base)
		.digest('base64');
	return (
		'OAuth ' +
		Object.entries({ ...oauth, oauth_signature: signature })
			.map(([k, v]) => k + '="' + escapeOAuth(v) + '"')
			.join(', ')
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
// Adobe returns nested extension attributes from merchant modules. Their runtime values are unknown until parsed.
function scrub(value: unknown): unknown {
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
	const { key, baseUrl, consumerKey, consumerSecret, tokenSecret, storeCode } =
		JSON.parse(resolved) as {
			key: string;
			baseUrl: string;
			consumerKey: string;
			consumerSecret: string;
			tokenSecret: string;
			storeCode: string;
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

	if (/(^|\.)api\.commerce\.adobe\.com$/i.test(server.hostname))
		throw new Error(
			'Adobe Commerce as a Cloud Service requires IMS and is unsupported. Use the on-premises store URL.',
		);
	const sitePath = server.pathname.replace(/\/+$/, '');
	const rest = sitePath.match(
		/\/rest(?:\/(?!V1(?:\/|$))([a-z0-9_]+))?(?:\/V1(?:\/.*)?)?$/i,
	);
	const root =
		server.origin +
		(rest
			? sitePath.slice(0, rest.index)
			: sitePath.replace(
					/\/(?:admin[a-z0-9_-]*|backend)\/(?:admin\/)?(?:dashboard|index)(?:\/.*)?$/i,
					'',
				));
	const store = storeCode || rest?.[1];
	if (store && !/^[a-z0-9_]+$/i.test(store))
		throw new Error('Invalid store code.');

	const url = new URL(root + '/rest' + (store ? '/' + store : '') + target);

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
	if (Array.isArray(fields.skuRequests)) {
		fields.skuRequests.forEach(({ sku, qty }, index) => {
			url.searchParams.set('skuRequests[' + index + '][sku]', sku);
			url.searchParams.set('skuRequests[' + index + '][qty]', String(qty));
		});
		fields.skuRequests = undefined;
	}
	if (Array.isArray(fields.filterGroups)) {
		fields.filterGroups.forEach((group, i) =>
			group.forEach((filter: Record<string, string | number>, n: number) => {
				for (const [field, v] of Object.entries(filter))
					if (v !== undefined)
						url.searchParams.set(
							'searchCriteria[filterGroups][' +
								i +
								'][filters][' +
								n +
								'][' +
								field +
								']',
							String(v),
						);
			}),
		);
		fields.filterGroups = undefined;
	}
	if (
		!url.search &&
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
	if (id !== 'images.download') headers.set('Content-Type', 'application/json');
	url.search = url.search.replaceAll('+', '%20');
	if (id === 'products.create') {
		const product = (body as { product: { sku: string } }).product;
		const lookup = new URL(
			url.origin + url.pathname + '/' + encodeURIComponent(product.sku),
		);
		if (!product.sku.trim() || ['.', '..'].includes(product.sku))
			throw new Error('Enter a valid SKU.');
		let existing: Response;
		try {
			existing = await fetch(lookup.toString(), {
				method: 'GET',
				headers: {
					Accept: 'application/json',
					'Content-Type': 'application/json',
					Authorization: authorize(
						lookup,
						'GET',
						key,
						consumerKey,
						consumerSecret,
						tokenSecret,
					),
				},
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(60000),
			});
		} catch {
			throw new Error('Cannot verify SKU availability. No product was saved.');
		}
		await existing.body?.cancel().catch(() => undefined);
		if (existing.ok)
			throw new Error('This SKU already exists. Use products.update instead.');
		if (existing.status !== 404)
			throw new Error(
				'Cannot verify SKU availability (' +
					existing.status +
					'). No product was saved.',
			);
	}
	if (id !== 'images.download')
		headers.set(
			'Authorization',
			authorize(url, method, key, consumerKey, consumerSecret, tokenSecret),
		);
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
		const code = await errorCode(response);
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
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
					? '. Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (isDownload) {
			const bytes = await readBytes(response);
			if (!bytes.length) return undefined;
			return toFileOutput(bytes, response.headers.get('content-type'), {
				filename: downloadName(id, args),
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
function fixedCode(value: unknown): string | undefined {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;
}
function details(payload: unknown) {
	const obj =
		payload && typeof payload === 'object'
			? (payload as Record<string, unknown>)
			: {};
	const item = Array.isArray(obj.errors) ? obj.errors[0] : undefined;
	const error =
		obj.error && typeof obj.error === 'object'
			? (obj.error as Record<string, unknown>)
			: undefined;
	const code = fixedCode(
		obj.errorcode ??
			obj.code ??
			obj.errorCode ??
			obj['error-code'] ??
			item?.code ??
			error?.code ??
			obj.type,
	);
	const type = fixedCode(item?.type);
	return [...new Set([code, type].filter(Boolean))].join(' ');
}
async function errorCode(response: Response) {
	try {
		return details(JSON.parse(await read(response)));
	} catch {
		return '';
	}
}
function downloadName(id: string, args: Record<string, unknown>) {
	switch (id) {
		case 'reports.downloadReport':
			return 'report.zip';
		case 'voice.downloadRecording':
			return 'recording.mp3';
		case 'recordings.download':
			return 'recording.' + String(args.format);
		case 'fax.download':
			return 'fax.pdf';
		default:
			return 'download';
	}
}
