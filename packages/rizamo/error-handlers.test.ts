import { ApiError } from 'corsair/http';
import { makeRizamoRequest } from './client';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { API_KEY, errorOf, fakeRizamo } from './test-helpers';

const realFetch = global.fetch;
afterEach(() => {
	global.fetch = realFetch;
});

const problem = (code: string, message: string) => ({
	error: { code, message },
	requestId: 'req_01m4c2',
});

/** What the plugin's handlers do with an error, in the order Corsair tries them. */
async function outcomeOf(error: Error) {
	const entry = Object.entries(errorHandlers).find(([, { match }]) =>
		match(error),
	);
	if (!entry) throw new Error('No handler matched');
	const [name, { handler }] = entry;
	return { name, ...(await handler()) };
}

const read = { method: 'GET', url: 'posts' } as const;
const write = { method: 'POST', url: 'posts', body: { text: 'Hi' } } as const;

describe('Rizamo errors', () => {
	it.each([
		[401, 'unauthorized', 'AUTH_ERROR'],
		[403, 'forbidden', 'PERMISSION_ERROR'],
		[404, 'not_found', 'NOT_FOUND_ERROR'],
		[400, 'invalid_request', 'VALIDATION_ERROR'],
		[409, 'queue_full', 'VALIDATION_ERROR'],
		[422, 'idempotency_key_reused', 'VALIDATION_ERROR'],
	])('%i %s is not tried again', async (status, code, handler) => {
		fakeRizamo(problem(code, 'Something to change.'), status);
		const error = await errorOf(makeRizamoRequest(API_KEY, read));

		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(status);
		expect((error as ApiError).body).toEqual(
			problem(code, 'Something to change.'),
		);
		expect(await outcomeOf(error)).toEqual({ name: handler, maxRetries: 0 });
	});

	it('leaves a 429 to core, which waits as long as Rizamo asks', async () => {
		const calls = fakeRizamo(problem('rate_limited', 'Try later.'), 429, {
			'retry-after': '0',
		});
		const error = await errorOf(makeRizamoRequest(API_KEY, write));

		// The first try and core's three, then no more from the plugin.
		expect(calls).toHaveLength(4);
		expect(await outcomeOf(error)).toEqual({
			name: 'RATE_LIMIT_ERROR',
			maxRetries: 0,
		});
	});

	it('never puts the API key in an error', async () => {
		fakeRizamo(problem('unauthorized', `The key ${API_KEY} expired.`), 401);
		const error = await errorOf(makeRizamoRequest(API_KEY, read));
		expect(error.message).not.toContain(API_KEY);
	});
});

describe('trying again after a server error or a lost answer', () => {
	const lost = () => {
		global.fetch = jest.fn().mockRejectedValue(new TypeError('fetch failed'));
	};
	const broken = () => {
		fakeRizamo(problem('internal', 'Our side failed.'), 500);
	};

	it.each([
		['a read', read],
		['a check that changes nothing', { ...write, readOnly: true }],
		['a write with an Idempotency-Key', { ...write, idempotencyKey: 'k1' }],
	])('happens for %s', async (_what, request) => {
		broken();
		expect(
			await outcomeOf(await errorOf(makeRizamoRequest(API_KEY, request))),
		).toMatchObject({ name: 'SERVER_ERROR', maxRetries: 2 });
		lost();
		expect(
			await outcomeOf(await errorOf(makeRizamoRequest(API_KEY, request))),
		).toMatchObject({ name: 'NETWORK_ERROR', maxRetries: 2 });
	});

	it.each([
		['a new post', write],
		['a new post with an empty key', { ...write, idempotencyKey: '' }],
		['a change to a post', { method: 'PATCH', url: 'posts/p1', body: {} }],
		['taking a post down', { method: 'DELETE', url: 'posts/p1' }],
	] as const)('does not happen for %s', async (_what, request) => {
		broken();
		expect(
			await outcomeOf(await errorOf(makeRizamoRequest(API_KEY, request))),
		).toEqual({ name: 'DEFAULT', maxRetries: 0 });
		lost();
		expect(
			await outcomeOf(await errorOf(makeRizamoRequest(API_KEY, request))),
		).toEqual({ name: 'DEFAULT', maxRetries: 0 });
	});
});

describe("a caller's own handlers", () => {
	const handler = async () => ({ maxRetries: 9 });

	it('come first, and a DEFAULT stays last', () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			DEFAULT: { match: () => true, handler },
			MINE: { match: () => false, handler },
			AUTH_ERROR: { match: () => false, handler },
		});
		const names = Object.keys(merged);
		expect(names.slice(0, 2)).toEqual(['MINE', 'AUTH_ERROR']);
		expect(names.at(-1)).toBe('DEFAULT');
		expect(new Set(names).size).toBe(names.length);
		expect(merged.AUTH_ERROR?.handler).toBe(handler);
		expect(merged.DEFAULT?.handler).toBe(handler);
	});

	it('leave the plugin as it is when there are none', () => {
		expect(mergeErrorHandlers(errorHandlers, undefined)).toBe(errorHandlers);
	});
});
