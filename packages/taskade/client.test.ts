import util from 'node:util';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	assertSendableToken,
	makeTaskadeRequest,
	TaskadeNetworkError,
	TaskadeTokenFormatError,
} from './client';
import { errorHandlers } from './error-handlers';

const TOKEN = 'tskdp_secret_value_456';

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchMock.mockRestore();
});

function jsonResponse(
	// unknown: any JSON body.
	body: unknown,
	status: number,
	headers: Record<string, string> = {},
) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}

type HandlerName = keyof typeof errorHandlers;

function classify(error: Error): HandlerName {
	const name = (Object.keys(errorHandlers) as HandlerName[]).find((key) =>
		errorHandlers[key].match(error),
	);
	if (!name) throw new Error('DEFAULT always matches');
	return name;
}

async function caught(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw new Error('Rejected with a non-Error value');
	}
	throw new Error('Expected a rejection');
}

describe('token checks', () => {
	it.each([
		['a line break', `${TOKEN}\n`],
		['a carriage return', `${TOKEN}\r\nX-Injected: 1`],
		['a space', `Bearer ${TOKEN}`],
		['a tab', `${TOKEN}\t`],
		['a non-ASCII character', `${TOKEN}é`],
		['a NUL byte', `${TOKEN}\u0000`],
	])('refuses a token with %s before any request', async (_label, token) => {
		const error = await caught(
			makeTaskadeRequest(token, { path: '/listSpaces', readOnly: true }),
		);

		expect(error).toBeInstanceOf(TaskadeTokenFormatError);
		expect(error.message).not.toContain(TOKEN);
		expect(util.inspect(error, { depth: 10 })).not.toContain(TOKEN);
		expect(classify(error)).toBe('AUTH_ERROR');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('asks for a token when it is empty', () => {
		expect(() => assertSendableToken('')).toThrow(AuthMissingError);
	});

	it('accepts a personal access token', () => {
		expect(() => assertSendableToken(TOKEN)).not.toThrow();
	});
});

describe('HTTP errors', () => {
	it('keeps the status of core ApiError', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse(
				{ ok: false, code: 'UNAUTHORIZED', message: 'Invalid token' },
				401,
			),
		);

		const error = await caught(
			makeTaskadeRequest(TOKEN, { path: '/listSpaces', readOnly: true }),
		);

		expect(error).toBeInstanceOf(ApiError);
		expect(error instanceof ApiError && error.status).toBe(401);
		expect(error.message).not.toContain(TOKEN);
		expect(classify(error)).toBe('AUTH_ERROR');
	});

	it('drops the request body, which can hold a prompt, and keeps the route', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse(
				{ ok: false, code: 'NOT_FOUND', message: 'Agent not found' },
				404,
				{ 'Retry-After': '5' },
			),
		);

		const error = await caught(
			makeTaskadeRequest(TOKEN, {
				path: '/promptAgent',
				body: { spaceId: 's', agentId: 'a', prompt: 'private customer text' },
				readOnly: false,
			}),
		);

		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) return;
		expect(error.status).toBe(404);
		expect(error.request.method).toBe('POST');
		expect(error.request.url).toBe('/promptAgent');
		expect(error.request.body).toBeUndefined();
		expect(util.inspect(error, { depth: 10 })).not.toContain(
			'private customer text',
		);
		expect(classify(error)).toBe('NOT_FOUND_ERROR');
	});

	it('honors Retry-After on a 429 and then succeeds', async () => {
		fetchMock
			.mockResolvedValueOnce(
				jsonResponse(
					{ ok: false, code: 'TOO_MANY_REQUESTS', message: 'Slow down' },
					429,
					{ 'Retry-After': '1' },
				),
			)
			.mockResolvedValueOnce(jsonResponse({ ok: true, items: [] }, 200));

		const started = Date.now();
		const result = await makeTaskadeRequest(TOKEN, {
			path: '/listSpaces',
			readOnly: true,
		});

		expect(result).toEqual({ ok: true, items: [] });
		expect(fetchMock).toHaveBeenCalledTimes(2);
		expect(Date.now() - started).toBeGreaterThanOrEqual(900);
	});

	it('classifies a 429 that outlasts the retries as a rate limit, with no extra retry', async () => {
		const error = new ApiError(
			{ method: 'POST', url: '/listTasks' },
			{
				url: '/listTasks',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Too Many Requests',
			{ retryAfter: 60_000 },
		);

		expect(classify(error)).toBe('RATE_LIMIT_ERROR');
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('retries a 5xx only for a read', () => {
		const make = (url: string) =>
			new ApiError(
				{ method: 'POST', url },
				{ url, ok: false, status: 503, statusText: '', body: {} },
				'Service Unavailable',
			);

		expect(classify(make('/listTasks'))).toBe('SERVER_ERROR');
		expect(classify(make('/createTask'))).toBe('DEFAULT');
	});

	it('maps 402, 404 and 400 to their handlers', () => {
		const make = (status: number) =>
			new ApiError(
				{ method: 'POST', url: '/webhooks' },
				{ url: '/webhooks', ok: false, status, statusText: '', body: {} },
				'error',
			);

		expect(classify(make(402))).toBe('PLAN_ERROR');
		expect(classify(make(404))).toBe('NOT_FOUND_ERROR');
		expect(classify(make(400))).toBe('VALIDATION_ERROR');
	});
});

describe('network errors', () => {
	it('does not copy the transport message, which can quote the header', async () => {
		fetchMock.mockRejectedValueOnce(
			new TypeError(
				`Headers.append: "Bearer ${TOKEN}" is an invalid header value.`,
			),
		);

		const error = await caught(
			makeTaskadeRequest(TOKEN, { path: '/listTasks', readOnly: true }),
		);

		expect(error).toBeInstanceOf(TaskadeNetworkError);
		expect(error.message).toBe(
			'Taskade request failed before a response arrived (TypeError)',
		);
		expect(util.inspect(error, { depth: 10 })).not.toContain(TOKEN);
		expect(classify(error)).toBe('NETWORK_ERROR');
	});

	it('does not retry a write after a network error', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		const error = await caught(
			makeTaskadeRequest(TOKEN, { path: '/createTask', readOnly: false }),
		);

		expect(error).toBeInstanceOf(TaskadeNetworkError);
		expect(classify(error)).toBe('DEFAULT');
	});
});
