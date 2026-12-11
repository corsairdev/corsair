// Checkr's documented error bodies (the reference's error responses: `{ error: "..." }`, with the
// spec's own examples) and what reaches the caller (Y10, Y51).
import { ApiError } from 'corsair/http';
import { createCheckrOperation } from './endpoints';
import type { CheckrContext } from './index';

const context = {
	key: 'checkr-test-key-91f3c2',
	options: {},
	keys: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as CheckrContext;

function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe("Checkr's error bodies", () => {
	it.each([
		[404, { error: 'Worksite not found' }, 'Checkr 404: Worksite not found'],
		[
			401,
			{ error: 'Bad authentication error' },
			'Checkr 401: Bad authentication error',
		],
		[
			400,
			{ error: ['Email is invalid', 'Zipcode is required'] },
			'Checkr 400: Email is invalid; Zipcode is required',
		],
	])('HTTP %i keeps the message', async (status, body, message) => {
		answer(status, body);
		const error = await createCheckrOperation('packages.get')(context, {
			id: 'e44aa283528e6fde7d542194',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(status);
		expect((error as ApiError).message).toBe(message);
	});
});
