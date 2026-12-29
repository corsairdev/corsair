import { ApiError } from 'corsair/http';
import { z } from 'zod';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
// Approval records persist the operation arguments. The execution context resolves the current connection.
export const writeTarget = z.strictObject({
	cloudId: z.uuid(),
	accountId: z.string().min(1),
});
export type Options = {
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	query?: Record<string, unknown>;
	body?: unknown;
	emptyStatus?: number;
} & (
	| { method?: 'GET'; target?: never }
	| { method: Exclude<Method, 'GET'>; target: z.output<typeof writeTarget> }
);
function retryDelay(response: Response) {
	const after = response.headers.get('retry-after')?.trim();
	if (!after) return;
	const wait = Number.isFinite(Number(after))
		? Number(after) * 1000
		: Date.parse(after) - Date.now();
	if (Number.isFinite(wait)) return Math.max(0, wait);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function json(response: Response, limit: number): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Jira Service Management response');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('Jira Service Management response too large');
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function failure(method: Method, status: number, retryAfter?: number) {
	// Avoid carrying query strings, echoed request bodies and status text into logs.
	return new ApiError(
		{ url: '/', method },
		{
			url: '/',
			status,
			statusText: 'Request failed',
			ok: false,
			body: undefined,
		},
		'Jira Service Management request failed (' + status + ').',
		{ retryAfter },
	);
}

async function send(
	url: URL,
	method: Method,
	headers: Record<string, string>,
	body?: string,
): Promise<Response> {
	try {
		return await fetch(url.toString(), {
			method,
			headers: { Accept: 'application/json', ...headers },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		});
	} catch (error) {
		if (error instanceof ApiError)
			throw failure(method, error.status, error.retryAfter);
		throw new Error(
			'Jira Service Management returned no response. Check the account before resubmitting a change.',
		);
	}
}

// Each operation validates its own JSON shape after the common HTTP checks.
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function decode(
	response: Response,
	method: Method,
	emptyStatus?: number,
): Promise<unknown> {
	if (!response.ok) {
		const wait = retryDelay(response);
		if (!response.bodyUsed) await response.body?.cancel().catch(() => {});
		throw failure(method, response.status, wait);
	}

	if (emptyStatus !== undefined && response.status === emptyStatus) {
		await response.body?.cancel().catch(() => {});
		return { status: response.status };
	}
	try {
		return await json(response, 32 * 1024 * 1024);
	} catch {
		throw new Error(
			'Jira Service Management did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

const credentials = z.object({
	token: z.string().regex(/^[!-~]+$/),
	cloudId: z.string().nullish(),
});
function parseKey(key: string) {
	try {
		return credentials.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid Jira Service Management credentials');
	}
}

export type RequestAuth = {
	$getAccountId?: () => Promise<string>;
	key: string;
	_refreshAuth?: () => Promise<string>;
};

export async function call(
	auth: RequestAuth,
	path: string,
	options: Options = {},
): Promise<unknown> {
	const { method = 'GET', query, body, emptyStatus, target } = options;

	const { token, cloudId } = parseKey(auth.key);
	const discovery = path === '/oauth/token/accessible-resources';
	if (!discovery && !z.uuid().safeParse(cloudId).success)
		throw new Error('Select a cloud ID from sites.list.');
	if (
		method !== 'GET' &&
		(!target ||
			target.cloudId !== cloudId ||
			target.accountId !== (await auth.$getAccountId?.()))
	) {
		throw new Error(
			'Jira Service Management write target does not match the selected account and site. Check the connection before requesting approval again.',
		);
	}
	const url = new URL(
		'https://api.atlassian.com' +
			(discovery
				? path
				: '/ex/jira/' + cloudId + '/rest/servicedeskapi' + path),
	);

	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined) continue;
		if (Array.isArray(value)) {
			url.searchParams.set(name, value.join(','));
		} else url.searchParams.set(name, String(value));
	}
	const payload = body === undefined ? undefined : JSON.stringify(body);
	const submit = (accessToken: string) =>
		send(
			url,
			method,
			{
				Authorization: 'Bearer ' + accessToken,
				...(discovery ? {} : { 'X-ExperimentalApi': 'opt-in' }),
				...(payload !== undefined
					? { 'Content-Type': 'application/json' }
					: {}),
			},
			payload,
		);
	let response = await submit(token);
	// Core handles reads. A write can only be repeated on an actual HTTP 401,
	// before parsing, once and with the original site and serialized body.
	if (method !== 'GET' && response.status === 401 && auth._refreshAuth) {
		await response.body?.cancel().catch(() => {});
		const fresh = parseKey(await auth._refreshAuth());
		if (fresh.cloudId !== cloudId)
			throw new Error('Jira Service Management site changed during refresh.');
		response = await submit(fresh.token);
	}
	return decode(response, method, emptyStatus);
}
