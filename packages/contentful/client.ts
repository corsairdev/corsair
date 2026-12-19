import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { ReadTransportError } from './error-handlers';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type Options = {
	method?: Method;
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	query?: Record<string, unknown>;
	body?: unknown;
	emptyStatus?: number;
	delivery?: boolean;
	version?: number;
	contentType?: string;
	visibility?: 'public' | 'private';
};
function retryDelay(response: Response) {
	const after =
		response.headers.get('retry-after')?.trim() ||
		(response.status === 429
			? response.headers.get('x-contentful-ratelimit-reset')
			: undefined);
	if (!after) return;
	const wait = Number.isFinite(Number(after))
		? Number(after) * 1000
		: Date.parse(after) - Date.now();
	if (Number.isFinite(wait)) return Math.max(0, wait);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function json(response: Response, limit: number): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Contentful response');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('Contentful response too large');
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function send(
	url: URL,
	method: Method,
	headers: Record<string, string>,
	body?: string,
	emptyStatus?: number,
): Promise<unknown> {
	try {
		const response = await fetch(url.toString(), {
			method,
			headers: { Accept: 'application/json', ...headers },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		}).catch(() => {
			if (method === 'GET')
				throw new ReadTransportError('Contentful did not return a response.');
			throw new Error('Contentful request failed');
		});
		if (!response.ok) {
			const wait = retryDelay(response);
			if (!response.bodyUsed) await response.body?.cancel().catch(() => {});
			// Avoid carrying query strings, echoed request bodies and status text into logs.
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: response.status,
					statusText: 'Request failed',
					ok: false,
					body: undefined,
				},
				'Contentful request failed (' + response.status + ').',
				{ retryAfter: wait },
			);
		}

		if (emptyStatus !== undefined && response.status === emptyStatus) {
			await response.body?.cancel().catch(() => {});
			return { status: response.status };
		}
		return await json(response, 32 * 1024 * 1024);
	} catch (error) {
		if (error instanceof ReadTransportError || error instanceof ApiError)
			throw error;
		throw new Error(
			'Contentful did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

const token = z
	.string()
	.regex(/^[!-~]+$/)
	.optional();
const credentials = z.object({
	management: token,
	delivery: token,
	region: z.enum(['us', 'eu']),
	space: z
		.string()
		.regex(/^[a-zA-Z0-9_-]+$/)
		.optional(),
});
function parseKey(key: string) {
	try {
		return credentials.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid Contentful credentials');
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function call(
	key: string,
	path: string,
	options: Options = {},
): Promise<unknown> {
	const { method = 'GET', query, body, emptyStatus } = options;

	const { region, management, delivery, space } = parseKey(key);
	const check = path === '/users/me' && !!space;
	const cda = options.delivery || check;
	const access = cda ? delivery : management;
	if (!access)
		throw new Error(
			cda
				? 'A Contentful Delivery token is required'
				: 'A Contentful Management token is required',
		);
	if (cda && space && !check && path.split('/')[2] !== space)
		throw new Error('Select the configured delivery space');
	const url = new URL(
		'https://' +
			(cda ? 'cdn' : 'api') +
			(region === 'eu' ? '.eu' : '') +
			'.contentful.com' +
			(check ? '/spaces/' + space : path),
	);
	const authorization = 'Bearer ' + access;

	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined) continue;
		if (Array.isArray(value)) {
			url.searchParams.set(name, value.join(','));
		} else url.searchParams.set(name, String(value));
	}
	return send(
		url,
		method,
		{
			Authorization: authorization,
			...(body !== undefined
				? { 'Content-Type': 'application/vnd.contentful.management.v1+json' }
				: {}),
			...(options.version !== undefined
				? { 'X-Contentful-Version': String(options.version) }
				: {}),
			...(options.contentType
				? { 'X-Contentful-Content-Type': options.contentType }
				: {}),
			...(options.visibility
				? { 'X-Contentful-Tag-Visibility': options.visibility }
				: {}),
		},
		body === undefined ? undefined : JSON.stringify(body),
		emptyStatus,
	);
}
