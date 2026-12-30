import util from 'node:util';
import { ApiError } from 'corsair/http';
import {
	describeIpinfoError,
	extractIpinfoErrorDetails,
	IpinfoAPIError,
	IpinfoNetworkError,
	makeIpinfoRequest,
	segment,
} from './client';
import {
	errorPlanForbidden,
	errorPlanUnauthorized,
	errorQuotaExceeded,
	errorUnknownTokenCustom,
	errorUnknownTokenStandard,
	errorWrongIp,
	liteResponse,
	standardIpv4Response,
} from './test-fixtures';

const API_KEY = 'ipinfo-secret-test-token-9876';

let fetchMock: jest.SpyInstance;

function respond(
	// unknown: each test answers with its own fixture shape or plain text.
	body: unknown,
	status: number,
	headers: Record<string, string> = {},
) {
	fetchMock.mockResolvedValueOnce(
		new Response(typeof body === 'string' ? body : JSON.stringify(body), {
			status,
			headers: {
				'Content-Type':
					typeof body === 'string' ? 'text/plain' : 'application/json',
				...headers,
			},
		}),
	);
}

// unknown: the promise under test resolves to whatever the request returned.
async function failure(promise: Promise<unknown>): Promise<IpinfoAPIError> {
	// unknown: a rejection can be any value until the test checks it.
	const error = await promise.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(IpinfoAPIError);
	if (!(error instanceof IpinfoAPIError)) throw error;
	return error;
}

async function networkFailure(
	// unknown: the promise under test resolves to whatever the request returned.
	promise: Promise<unknown>,
): Promise<IpinfoNetworkError> {
	// unknown: a rejection can be any value until it is checked.
	const error = await promise.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(IpinfoNetworkError);
	if (!(error instanceof IpinfoNetworkError)) throw error;
	return error;
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('makeIpinfoRequest', () => {
	it('sends the token as a Bearer header, never in the URL', async () => {
		respond(standardIpv4Response, 200);

		const result = await makeIpinfoRequest(API_KEY, {
			host: 'legacy',
			method: 'GET',
			path: '/8.8.8.8',
		});

		expect(result).toEqual(standardIpv4Response);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/8.8.8.8`);
		expect(init.method).toBe('GET');
		const headers = new Headers(init.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('authorization')).toBe(`Bearer ${API_KEY}`);
		expect(headers.get('content-type')).toBeNull();
		expect(url).not.toContain(API_KEY);
	});

	it('targets api.ipinfo.io when host is api', async () => {
		respond(liteResponse, 200);

		const result = await makeIpinfoRequest(API_KEY, {
			host: 'api',
			method: 'GET',
			path: '/lite/8.8.8.8',
		});

		expect(result).toEqual(liteResponse);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/lite/8.8.8.8`);
	});

	it('sends the Bearer header and JSON body on POST requests', async () => {
		respond({ '8.8.8.8': liteResponse }, 200);

		await makeIpinfoRequest(API_KEY, {
			host: 'api',
			method: 'POST',
			path: '/batch/lite',
			body: ['8.8.8.8'],
			readOnly: true,
		});

		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/batch/lite`);
		expect(init.method).toBe('POST');
		expect(new Headers(init.headers).get('authorization')).toBe(
			`Bearer ${API_KEY}`,
		);
		expect(new Headers(init.headers).get('content-type')).toBe(
			'application/json',
		);
		expect(JSON.parse(String(init.body))).toEqual(['8.8.8.8']);
	});

	it('sends extra query params without the token', async () => {
		respond({ ip: '1.1.1.1', total: 0, domains: [] }, 200);

		await makeIpinfoRequest(API_KEY, {
			host: 'legacy',
			method: 'GET',
			path: '/domains/1.1.1.1',
			query: { page: 2, limit: 50 },
		});

		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/domains/1.1.1.1?page=2&limit=50`);
	});

	it('parses standard nested 403 Unknown token errors as auth errors', async () => {
		respond(errorUnknownTokenStandard, 403);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/8.8.8.8' }),
		);

		expect(error.status).toBe(403);
		expect(error.title).toBe('Unknown token');
		expect(error.isAuthError).toBe(true);
		expect(error.isPlanError).toBe(false);
		expect(error.message).toContain('IPinfo 403: Unknown token');
	});

	it('parses custom-route flat 403 Unknown Token errors as auth errors', async () => {
		respond(errorUnknownTokenCustom, 403);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/AS15169' }),
		);

		expect(error.status).toBe(403);
		expect(error.title).toBe('Unknown Token');
		expect(error.isAuthError).toBe(true);
		expect(error.isPlanError).toBe(false);
	});

	it('classifies 403 and 401 plan restrictions as plan errors rather than auth errors', async () => {
		respond(errorPlanForbidden, 403);

		const error403 = await failure(
			makeIpinfoRequest(API_KEY, {
				host: 'api',
				method: 'GET',
				path: '/lookup/8.8.8.8',
			}),
		);

		expect(error403.status).toBe(403);
		expect(error403.isAuthError).toBe(false);
		expect(error403.isPlanError).toBe(true);

		respond({ ...errorPlanUnauthorized, token: API_KEY }, 401);

		const error401 = await failure(
			makeIpinfoRequest(API_KEY, {
				host: 'legacy',
				method: 'GET',
				path: '/AS15169',
			}),
		);

		expect(error401.status).toBe(401);
		expect(error401.isAuthError).toBe(false);
		expect(error401.isPlanError).toBe(true);
		expect(error401.message).not.toContain(API_KEY);
		expect(util.inspect(error401, { depth: 10 })).not.toContain(API_KEY);
	});

	it('classifies 400 Invalid API token as an auth error', async () => {
		respond({ error: 'Invalid API token', token: API_KEY }, 400);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/me' }),
		);

		expect(error.status).toBe(400);
		expect(error.isAuthError).toBe(true);
	});

	it('parses 404 Wrong ip errors', async () => {
		respond(errorWrongIp, 404);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/bad-ip' }),
		);

		expect(error.status).toBe(404);
		expect(error.title).toBe('Wrong ip');
		expect(error.message).toContain('Please provide a valid IP address');
	});

	it('classifies monthly quota 429 as quota exceeded without transport retries', async () => {
		respond(errorQuotaExceeded, 429);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/8.8.8.8' }),
		);

		expect(error.status).toBe(429);
		expect(error.isQuotaExceeded).toBe(true);
		expect(error.isRateLimit).toBe(false);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('classifies transient 429 as rate limit and extracts Retry-After', async () => {
		respond({ title: 'Too Many Requests', message: 'Slow down' }, 429, {
			'Retry-After': '2',
		});

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/8.8.8.8' }),
		);

		expect(error.status).toBe(429);
		expect(error.isRateLimit).toBe(true);
		expect(error.isQuotaExceeded).toBe(false);
		expect(error.retryAfter).toBe(2000);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('parses plain-text 500 responses', async () => {
		respond('Internal server error', 500);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/8.8.8.8' }),
		);

		expect(error.status).toBe(500);
		expect(error.message).toBe('IPinfo 500: Internal server error');
	});

	it('preserves cause on network errors and timeouts', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		const netError = await networkFailure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/8.8.8.8' }),
		);
		expect(netError.readOnly).toBe(true);
		expect(netError.cause).toBeInstanceOf(TypeError);

		fetchMock.mockRejectedValueOnce(
			new DOMException('The operation timed out', 'TimeoutError'),
		);

		const timeoutError = await networkFailure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/8.8.8.8' }),
		);
		expect(timeoutError.message).toContain('timed out');
		expect(timeoutError.cause).toBeInstanceOf(DOMException);
	});

	it('never leaks the API key in error.message or util.inspect(error)', async () => {
		respond(
			{
				error: `Invalid API token ${API_KEY}`,
				token: API_KEY,
			},
			400,
		);

		const error = await failure(
			makeIpinfoRequest(API_KEY, { method: 'GET', path: '/me' }),
		);

		expect(error.message).not.toContain(API_KEY);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.body).toEqual({ error: 'Invalid API token [REDACTED]' });
		expect(util.inspect(error, { depth: 10 })).not.toContain(API_KEY);
		expect(JSON.stringify(error)).not.toContain(API_KEY);
	});
});

describe('extractIpinfoErrorDetails & describeIpinfoError', () => {
	it('scrubs secret values from plain-text bodies', () => {
		expect(
			extractIpinfoErrorDetails(`Rejected token ${API_KEY}`, API_KEY),
		).toEqual({
			detail: 'Rejected token [REDACTED]',
		});
		expect(
			describeIpinfoError(undefined, undefined, `failed ${API_KEY}`, API_KEY),
		).toBe('failed [REDACTED]');
	});
});

describe('segment', () => {
	it('encodes path segments including IPv6 colons and reserved characters', () => {
		expect(segment('2001:4860:4860::8888')).toBe(
			'2001%3A4860%3A4860%3A%3A8888',
		);
		expect(segment('a/b?c#d')).toBe('a%2Fb%3Fc%23d');
		expect(segment(15169)).toBe('15169');
	});
});
