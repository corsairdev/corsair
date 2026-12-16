import { BoxAPIError, makeBoxRequest } from './client';
import { errorHandlers } from './error-handlers';

const originalFetch = global.fetch;

afterEach(() => {
	global.fetch = originalFetch;
});

function respond(status: number, headers: Record<string, string> = {}) {
	// unknown: a test double that implements only what makeBoxRequest calls.
	global.fetch = (async () =>
		new Response(JSON.stringify({ type: 'error', code: 'x' }), {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		})) as unknown as typeof fetch;
}

describe('makeBoxRequest errors', () => {
	it('keeps the 401 status, so a managed token can be refreshed', async () => {
		respond(401);
		// unknown: a rejected promise's reason has no static type.
		const error = await makeBoxRequest('users/me', 'expired-token').catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(BoxAPIError);
		expect((error as BoxAPIError).status).toBe(401);
	});

	it('does not carry the request body (a shared-link password) on the error', async () => {
		respond(400);
		// unknown (below): a rejected promise's reason has no static type.
		const error = await makeBoxRequest('files/1', 'token', {
			method: 'PUT',
			body: { shared_link: { access: 'open', password: 'hunter2-secret' } },
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(BoxAPIError);
		expect((error as BoxAPIError).status).toBe(400);
		expect(JSON.stringify(error)).not.toContain('hunter2-secret');
		expect('request' in (error as object)).toBe(false);
	});

	it('still wraps a non-HTTP failure in BoxAPIError', async () => {
		// unknown: a test double that implements only what makeBoxRequest calls.
		global.fetch = (async () => {
			throw new TypeError('network down');
		}) as unknown as typeof fetch;
		// unknown: a rejected promise's reason has no static type.
		const error = await makeBoxRequest('users/me', 'token').catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(BoxAPIError);
		expect((error as BoxAPIError).status).toBeUndefined();
	});
});

describe('Box 429 handler', () => {
	it('matches a 429 and adds no second retry loop', async () => {
		const error = new BoxAPIError('rate limited', undefined, 429, 2000);
		// never: the handler reads only the error here.
		const ctx = {} as never;
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error, ctx)).toBe(true);
		const result = await errorHandlers.RATE_LIMIT_ERROR.handler(error, ctx);
		expect(result.maxRetries).toBe(0);
		expect(result.headersRetryAfterMs).toBe(2000);
	});

	it('still retries a rate-limited upload, which plain fetch has not retried', async () => {
		const error = new BoxAPIError(
			'Generic Error: status: 429; status text: Too Many Requests; body: ""',
		);
		// never: the handler reads only the error here.
		const ctx = {} as never;
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error, ctx)).toBe(true);
		const result = await errorHandlers.RATE_LIMIT_ERROR.handler(error, ctx);
		expect(result.maxRetries).toBe(5);
	});
});
