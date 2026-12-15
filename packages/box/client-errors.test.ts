import { ApiError } from 'corsair/http';
import { BoxAPIError, makeBoxRequest } from './client';

const originalFetch = global.fetch;

afterEach(() => {
	global.fetch = originalFetch;
});

describe('makeBoxRequest errors', () => {
	it('keeps the ApiError and its 401 status, so a managed token can be refreshed', async () => {
		global.fetch = (async () =>
			new Response(JSON.stringify({ type: 'error', code: 'unauthorized' }), {
				status: 401,
				headers: { 'Content-Type': 'application/json' },
			})) as unknown as typeof fetch;

		const error = await makeBoxRequest('users/me', 'expired-token').catch(
			(e: unknown) => e,
		);

		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect(error).not.toBeInstanceOf(BoxAPIError);
	});

	it('still wraps a non-HTTP failure in BoxAPIError', async () => {
		global.fetch = (async () => {
			throw new TypeError('network down');
		}) as unknown as typeof fetch;

		const error = await makeBoxRequest('users/me', 'token').catch(
			(e: unknown) => e,
		);

		expect(error).toBeInstanceOf(BoxAPIError);
	});
});
