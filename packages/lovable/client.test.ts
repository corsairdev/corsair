import { inspect } from 'node:util';
import { ApiError } from 'corsair/http';
import {
	LOVABLE_API_BASE,
	LOVABLE_API_VERSION,
	LovableAPIError,
	LovableNetworkError,
	makeLovableRequest,
	segment,
} from './client';
import { API_KEY, errorBody } from './test-fixtures';

function jsonResponse(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function lastCall() {
	const call = fetchMock.mock.calls.at(-1);
	if (!call) throw new Error('fetch was not called');
	const [url, init] = call as [string, RequestInit];
	return { url: String(url), init, headers: new Headers(init.headers) };
}

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('Lovable HTTP client', () => {
	it('sends the key and pinned version, and not a bearer token', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ ok: true }));
		await makeLovableRequest(API_KEY, { method: 'GET', path: '/v1/token' });
		const { url, headers, init } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/token`);
		expect(headers.get('lovable-api-key')).toBe(API_KEY);
		expect(headers.get('lovable-version')).toBe(LOVABLE_API_VERSION);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('authorization')).toBeNull();
		expect(headers.get('content-type')).toBeNull();
		expect(init.body).toBeUndefined();
	});

	it('repeats array query params and keeps false', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ data: [] }));
		await makeLovableRequest(API_KEY, {
			method: 'GET',
			path: '/v1/projects',
			query: {
				workspace_id: ['workspace_a', 'workspace_b'],
				is_published: false,
				limit: 2,
			},
		});
		const { url } = lastCall();
		expect(url).toBe(
			`${LOVABLE_API_BASE}/v1/projects?workspace_id=workspace_a&workspace_id=workspace_b&is_published=false&limit=2`,
		);
	});

	it('encodes path segments and sends a JSON body', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ id: 'prj/a b' }));
		await makeLovableRequest(API_KEY, {
			method: 'PATCH',
			path: '/v1/projects/prj%2Fa%20b',
			body: { name: 'Acme' },
		});
		const { url, headers, init } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/projects/prj%2Fa%20b`);
		expect(headers.get('content-type')).toBe('application/json');
		expect(init.body).toBe(JSON.stringify({ name: 'Acme' }));
	});

	it('classifies a 402 as a plan error and keeps field errors off the key', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse(
				errorBody(402, 'payment_required', {
					detail: `upgrade, key ${API_KEY}`,
					props: { required_plan: 'business' },
					errors: [{ location: 'body.name', message: `bad ${API_KEY}` }],
				}),
				402,
			),
		);
		const error = await makeLovableRequest(API_KEY, {
			method: 'GET',
			path: '/v1/workspaces',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(LovableAPIError);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			name: 'ApiError',
			status: 402,
			code: 'payment_required',
			method: 'GET',
			requestId: '4bf92f3577b34da6a3ce929d0e0e4736',
			isPlanError: true,
			isAuthError: false,
			fieldErrors: [{ location: 'body.name', message: 'bad [redacted]' }],
		});
		const lovableError = error as LovableAPIError;
		expect(lovableError.message).not.toContain(API_KEY);
		expect(lovableError.message).toContain('required_plan=business');
		expect(inspect(lovableError)).not.toContain(API_KEY);
		expect(JSON.stringify(lovableError.body)).not.toContain(API_KEY);
		expect(lovableError.body).toMatchObject({ type: 'payment_required' });
		expect(lovableError.url).toBe(`${LOVABLE_API_BASE}/v1/workspaces`);
		expect(lovableError.cause).toBeUndefined();
	});

	it('treats 401 as auth and 403 as not auth', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse(errorBody(401, 'unauthorized'), 401),
		);
		const unauthorized = await makeLovableRequest(API_KEY, {
			method: 'GET',
			path: '/v1/token',
		}).catch((caught: unknown) => caught);
		expect(unauthorized).toMatchObject({
			status: 401,
			code: 'unauthorized',
			isAuthError: true,
			isPlanError: false,
		});

		fetchMock.mockResolvedValueOnce(
			jsonResponse(errorBody(403, 'insufficient_scope'), 403),
		);
		const forbidden = await makeLovableRequest(API_KEY, {
			method: 'GET',
			path: '/v1/token',
		}).catch((caught: unknown) => caught);
		expect(forbidden).toMatchObject({
			status: 403,
			code: 'insufficient_scope',
			isAuthError: false,
			isPlanError: false,
		});
	});

	it('keeps the cause of a transport error and drops the key from its message', async () => {
		fetchMock.mockRejectedValueOnce(new Error(`down ${API_KEY}`));
		const error = await makeLovableRequest(API_KEY, {
			method: 'GET',
			path: '/v1/workspaces',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(LovableNetworkError);
		expect(error).not.toBeInstanceOf(ApiError);
		const lovableError = error as LovableNetworkError;
		expect(lovableError.method).toBe('GET');
		expect(lovableError.message).not.toContain(API_KEY);
		expect(lovableError.cause).toBeInstanceOf(Error);
		expect(inspect(lovableError)).not.toContain(API_KEY);
	});

	it('keeps the request body and query off the error', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse(errorBody(400, 'invalid_request'), 400),
		);
		const error = (await makeLovableRequest(API_KEY, {
			method: 'GET',
			path: '/v1/workspaces/ws_1/members',
			query: { query: 'jane.cooper@acme.com' },
		}).catch((caught: unknown) => caught)) as LovableAPIError;
		expect(error.request).toEqual({
			method: 'GET',
			url: `${LOVABLE_API_BASE}/v1/workspaces/ws_1/members`,
		});
		expect(inspect(error)).not.toContain('jane.cooper');
	});

	it('fails a 2xx that is not JSON and still accepts an empty 204', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response('<html>gateway</html>', {
				status: 200,
				headers: { 'content-type': 'text/html' },
			}),
		);
		await expect(
			makeLovableRequest(API_KEY, {
				method: 'DELETE',
				path: '/v1/projects/prj_1',
			}),
		).rejects.toThrow(/valid JSON/);

		fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			makeLovableRequest(API_KEY, {
				method: 'DELETE',
				path: '/v1/projects/prj_1',
			}),
		).resolves.toBeUndefined();
	});

	it('refuses dot segments that a URL parser would collapse', () => {
		expect(() => segment('..')).toThrow();
		expect(() => segment('.')).toThrow();
		expect(segment('prj/a b')).toBe('prj%2Fa%20b');
		expect(segment('...')).toBe('...');
	});
});
