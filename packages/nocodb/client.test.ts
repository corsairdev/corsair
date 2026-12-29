import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	makeNocoDBRequest,
	NOCODB_API_BASE,
	normalizeNocoDBBaseUrl,
} from './client';
import type { NocoDBOperationOutput } from './endpoints/types';

type CapturedRequest = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let calls: CapturedRequest[] = [];

function reply(
	status: number,
	body: NocoDBOperationOutput,
	headers: Record<string, string> = {},
): void {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (resource, init) => {
		const capturedHeaders: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			capturedHeaders[key] = value;
		});
		calls.push({
			url: String(resource),
			method: init?.method ?? 'GET',
			headers: capturedHeaders,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		return new Response(status === 204 ? null : JSON.stringify(body), {
			status,
			headers:
				status === 204
					? headers
					: { 'content-type': 'application/json', ...headers },
		});
	});
}

beforeEach(() => {
	calls = [];
	jest.restoreAllMocks();
});

describe('NocoDB HTTP client', () => {
	it('uses the Cloud base and xc-token by default', async () => {
		reply(200, { list: [] });

		await makeNocoDBRequest<NocoDBOperationOutput>(
			'/api/v3/meta/workspaces',
			'nc_pat_private',
			{
				query: {
					include: ['members'],
					fields: ['Last, First', 'Project'],
					sort: { direction: 'asc', field: 'title' },
				},
			},
		);

		expect(calls).toHaveLength(1);
		expect(calls[0]?.url.startsWith(NOCODB_API_BASE)).toBe(true);
		expect(calls[0]?.headers['xc-token']).toBe('nc_pat_private');
		expect(calls[0]?.headers.authorization).toBeUndefined();
		const url = new URL(calls[0]?.url ?? NOCODB_API_BASE);
		expect(url.searchParams.get('fields')).toBe(
			JSON.stringify(['Last, First', 'Project']),
		);
		expect(url.searchParams.get('include[]')).toBe('members');
		expect(url.searchParams.get('sort')).toBe(
			'{"direction":"asc","field":"title"}',
		);
	});

	it('supports self-hosted base URLs and Bearer authentication', async () => {
		reply(200, { count: 2 });

		await makeNocoDBRequest<NocoDBOperationOutput>(
			'/api/v3/data/pbase/mtable/count',
			'nc_pat_private',
			{
				baseUrl: 'http://nocodb.internal:8080/',
				authHeader: 'bearer',
			},
		);

		expect(calls[0]?.url).toBe(
			'http://nocodb.internal:8080/api/v3/data/pbase/mtable/count',
		);
		expect(calls[0]?.headers.authorization).toBe('Bearer nc_pat_private');
		expect(calls[0]?.headers['xc-token']).toBeUndefined();
	});

	it('normalizes valid base URLs and rejects credentials, queries and fragments', () => {
		expect(normalizeNocoDBBaseUrl(undefined)).toBe(NOCODB_API_BASE);
		expect(normalizeNocoDBBaseUrl('https://nocodb.internal/noco/')).toBe(
			'https://nocodb.internal/noco',
		);
		expect(() => normalizeNocoDBBaseUrl('ftp://nocodb.internal')).toThrow(
			'http(s)',
		);
		expect(() =>
			normalizeNocoDBBaseUrl('https://user:pass@nocodb.internal'),
		).toThrow('credentials');
		expect(() =>
			normalizeNocoDBBaseUrl('https://nocodb.internal/?token=hidden'),
		).toThrow('query');
	});

	it('fails before network I/O when an API token is missing or empty', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			makeNocoDBRequest('/api/v3/meta/workspaces', undefined),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			makeNocoDBRequest('/api/v3/meta/workspaces', ''),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('keeps 429 Retry-After while stripping request and response data from errors', async () => {
		reply(429, 'ThrottlerException: Too Many Requests', { 'Retry-After': '4' });

		const error = await makeNocoDBRequest(
			'/api/v3/data/pbase/mtable/records',
			'nc_pat_private',
			{
				method: 'POST',
				body: { sensitive_customer_data: 'do-not-propagate' },
			},
		).catch(
			// `unknown` because a rejected request can contain any JavaScript value.
			(caught: unknown) => caught,
		);

		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError))
			throw new Error('Expected sanitized core ApiError');
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(4000);
		expect(error.url).toBe('/api/v3');
		expect(error.body).toBeUndefined();
		expect(error.request.body).toBeUndefined();
		expect(calls).toHaveLength(1);
		expect(
			calls.every((call) => call.url.includes('nc_pat_private') === false),
		).toBe(true);
		expect(calls.every((call) => call.body?.includes('do-not-propagate'))).toBe(
			true,
		);
	});

	it('does not wrap an already-sanitized core API error in a plugin error type', async () => {
		reply(401, { error: 'ERR_AUTHENTICATION' });

		const result = await makeNocoDBRequest(
			'/api/v3/meta/workspaces',
			'nc_pat_private',
		).catch(
			// `unknown` because a rejected request can contain any JavaScript value.
			(error: unknown) => error,
		);

		expect(result).toBeInstanceOf(ApiError);
		if (!(result instanceof ApiError))
			throw new Error('Expected a sanitized NocoDB ApiError');
		expect(result.message).toBe('NocoDB API request failed (401)');
		expect(result.body).toEqual({ error: 'ERR_AUTHENTICATION' });
		expect(result.request.body).toBeUndefined();
	});
});
