import { ApiError } from 'corsair/http';
import { callApi, callExec } from './client';
import { errorHandlers } from './error-handlers';
import { fakeAgent37, ok, refused } from './tests/fake-agent37';

const KEY = 'sk_live_test_0123456789';
const LIST = 'GET https://api.agent37.com/v1/instances';
const CREATE = 'POST https://api.agent37.com/v1/instances';
const EXEC = 'POST https://sandbox.agent37.app/v1/instances/ab12cd34ef/exec';

afterEach(() => {
	jest.restoreAllMocks();
});

// unknown: any call's promise. Only the error it ends with is looked at.
async function failure(run: Promise<unknown>): Promise<ApiError> {
	const error = await run.then(
		() => undefined,
		(e) => e,
	);
	expect(error).toBeInstanceOf(ApiError);
	return error;
}

const everythingIn = (error: ApiError) =>
	JSON.stringify([error.message, error.stack, { ...error }]);

describe('client', () => {
	it('sends the key as a Bearer token to the API and as a header to exec', async () => {
		const calls = fakeAgent37({
			[LIST]: ok({ data: [] }),
			[EXEC]: ok({}),
		});
		await callApi(` ${KEY}\n`, { method: 'GET', path: '/v1/instances' });
		await callExec(KEY, 'ab12cd34ef', { command: 'true' });
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(calls[0]?.headers.get('x-agent37-key')).toBeNull();
		expect(calls[1]?.headers.get('x-agent37-key')).toBe(KEY);
		expect(calls[1]?.headers.get('authorization')).toBeNull();
	});

	it('refuses a key that cannot be a header, without showing it', async () => {
		const calls = fakeAgent37({});
		const error = await failure(
			callApi('sk_live_a\nb', { method: 'GET', path: '/v1/instances' }),
		);
		expect(error.status).toBe(401);
		expect(everythingIn(error)).not.toContain('sk_live_a');
		expect(calls).toHaveLength(0);
	});

	it('repeats a read after a 429 and waits as Retry-After says', async () => {
		const calls = fakeAgent37({
			[LIST]: [
				{
					status: 429,
					body: { error: { code: 'rate_limited', message: 'slow down' } },
					headers: { 'Retry-After': '1' },
				},
				ok({ data: [] }),
			],
		});
		await callApi(KEY, { method: 'GET', path: '/v1/instances' });
		expect(calls).toHaveLength(2);
	});

	it.each([429, 500, 503])('sends a write once after a %i', async (status) => {
		const calls = fakeAgent37({
			[CREATE]: {
				status,
				body: { error: { code: 'some_code', message: 'no' } },
				headers: { 'Retry-After': '7' },
			},
		});
		const error = await failure(
			callApi(KEY, { method: 'POST', path: '/v1/instances', body: {} }),
		);
		expect(calls).toHaveLength(1);
		expect(error).toMatchObject({ status, body: { code: 'some_code' } });
		if (status === 429) expect(error.retryAfter).toBe(7000);
	});

	it('says that a write without an answer may have been carried out', async () => {
		fakeAgent37({ [CREATE]: new TypeError(`fetch failed Bearer ${KEY}`) });
		const error = await failure(
			callApi(KEY, { method: 'POST', path: '/v1/instances', body: {} }),
		);
		expect(error).toMatchObject({
			status: 502,
			body: { code: 'connection_failed' },
		});
		expect(error.message).toContain('may still have been carried out');
		expect(everythingIn(error)).not.toContain(KEY);
	});

	it('says that a command runs on after a timeout', async () => {
		fakeAgent37({
			[EXEC]: Object.assign(new Error('late'), { name: 'TimeoutError' }),
		});
		const error = await failure(
			callExec(KEY, 'ab12cd34ef', { command: 'sleep 99' }),
		);
		expect(error).toMatchObject({ status: 504, body: { code: 'timeout' } });
		expect(error.message).toContain('may still be running');
	});

	it.each([
		[400, 'invalid_request', 'has to be started first'],
		[409, 'try_again', 'Try again in a few seconds'],
		[404, 'not_found', 'no such sandbox'],
		[413, 'invalid_request', '1 MB'],
	])('explains exec error %i %s', async (status, code, text) => {
		fakeAgent37({ [EXEC]: { status, body: { error: code } } });
		const error = await failure(
			callExec(KEY, 'ab12cd34ef', { command: 'true' }),
		);
		expect(error).toMatchObject({ status, body: { code } });
		expect(error.message).toContain(text);
	});

	it('keeps the key, the command and env values out of errors', async () => {
		const echo = `bad key ${KEY} command hunter2-secret`;
		fakeAgent37({
			[EXEC]: refused(418, 'teapot', echo),
			[CREATE]: refused(400, 'invalid_request', echo),
		});
		const errors = [
			await failure(callExec(KEY, 'ab12cd34ef', { command: 'hunter2-secret' })),
			await failure(
				callApi(KEY, {
					method: 'POST',
					path: '/v1/instances',
					body: { env: { A: 'hunter2-secret' } },
					privateBody: 'the sandbox was not created',
				}),
			),
		];
		for (const error of errors) {
			expect(everythingIn(error)).not.toContain('hunter2-secret');
			expect(everythingIn(error)).not.toContain(KEY);
		}
	});
});

describe('error handlers', () => {
	const apiError = (status: number) =>
		new ApiError(
			{ method: 'GET', url: '' },
			{ url: '', ok: false, status, statusText: '', body: {} },
			'x',
			{ retryAfter: 5000 },
		);
	const pick = (error: Error, operation: string) =>
		Object.entries(errorHandlers).find(([, h]) =>
			h.match(error, { operation }),
		)?.[0];

	it.each([
		[429, 'sandboxes.list', 'RATE_LIMIT_ERROR'],
		[401, 'sandboxes.list', 'AUTH_ERROR'],
		[403, 'sandboxes.create', 'AUTH_ERROR'],
		[503, 'sandboxes.get', 'READ_FAILED'],
		[503, 'sandboxes.create', 'DEFAULT'],
		[502, 'sandboxes.exec', 'DEFAULT'],
		[504, 'files.read', 'DEFAULT'],
		[404, 'sandboxes.get', 'DEFAULT'],
	])('handles a %i of %s with %s', (status, operation, handler) => {
		expect(pick(apiError(status), operation)).toBe(handler);
	});

	it('passes Retry-After on and does not retry a 429 again', async () => {
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler(apiError(429))).toEqual(
			{ maxRetries: 0, headersRetryAfterMs: 5000 },
		);
	});
});
