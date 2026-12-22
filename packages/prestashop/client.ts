// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';

function escapeXml(v: unknown) {
	return (typeof v === 'boolean' ? (v ? '1' : '0') : String(v))
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
}
function serialize(resource: string, data: object, id: unknown) {
	const values = Object.entries(data)
		.map(([k, v]) => {
			if (k === 'associations') return associationXml(v);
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
const associationNames = {
	cart_rows: 'cart_row',
	product_option_values: 'product_option_value',
	categories: 'category',
	products: 'product',
	images: 'image',
	combinations: 'combination',
	product_features: 'product_feature',
	tags: 'tag',
	accessories: 'product',
	groups: 'group',
	attachments: 'attachment',
	product_bundle: 'product',
	stock_availables: 'stock_available',
	customizations: 'customization',
} as const;

function associationXml(
	data: Record<string, Record<string, string | number | boolean>[]>,
) {
	return (
		'<associations>' +
		Object.entries(data)
			.map(([group, rows]) => {
				const tag = associationNames[group as keyof typeof associationNames];
				return (
					'<' +
					group +
					'>' +
					rows
						.map(
							(row) =>
								'<' +
								tag +
								'>' +
								Object.entries(row)
									.map(
										([name, value]) =>
											'<' + name + '>' + escapeXml(value) + '</' + name + '>',
									)
									.join('') +
								'</' +
								tag +
								'>',
						)
						.join('') +
					'</' +
					group +
					'>'
				);
			})
			.join('') +
		'</associations>'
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
	/^(?:passwd|password|secure_key|reset_password_token|reset_password_validity|ws_key|access_key|download_hash|private_key|api_key|token|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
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
			throw new Error('Invalid PrestaShop path');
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
			.replace(
				/\/(?:api|index\.php|admin[a-z0-9_-]*\/index\.php(?:\/.*)?)$/i,
				'',
			);
	const url = new URL(root + target);
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	url.searchParams.set('output_format', 'JSON');
	let body: string | FormData | undefined =
		'resource' in route && fields.body && typeof fields.body === 'object'
			? serialize(route.resource, fields.body, args.id)
			: undefined;
	if (id === 'images.getProductImage') url.searchParams.delete('output_format');
	if (id === 'images.addProductImage') {
		const upload = await resolveFileInput(FileInputSchema.parse(fields.body), {
			maxBytes: 16 * 1024 * 1024,
		});
		body = new FormData();
		body.append('image', upload.file);
	}
	fields.body = undefined;
	if (typeof body === 'string') headers.set('Content-Type', 'application/xml');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	const isDownload = new Set<string>(['images.getProductImage']).has(id);
	if (isDownload) headers.set('Accept', '*/*');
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
			'PrestaShop ' +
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
			if (response.headers.get('content-type')?.includes('text/html'))
				throw new Error('Expected a product image but received HTML.');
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
		if (id === 'images.addProductImage' && text.trimStart().startsWith('<')) {
			const imageId = /<id>\s*(?:<!\[CDATA\[)?(\d+)(?:\]\]>)?\s*<\/id>/.exec(
				text,
			)?.[1];
			return imageId ? { image: { id: imageId } } : undefined;
		}
		if (method === 'DELETE' && !text.trim()) return null;
		return scrub(JSON.parse(text));
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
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
