// Samsara's documented error bodies (the reference's `*ErrorResponseBody`
// schemas: `{ message, requestId }`, with the spec's examples "Invalid token."
// and "Exceeded rate limit.", the 404, 400, 413 and 409 examples word for word) and what reaches the
// caller (Y10, Y30).
import { ApiError } from 'corsair/http';
import { samsaraErrorMessage } from './client';
import { createSamsaraOperation } from './endpoints';
import type { SamsaraContext } from './index';

const context = {
	key: 'samsara-test-token-3c9e17',
	options: {},
	keys: { get_region: async () => null },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as SamsaraContext;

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

describe("Samsara's documented errors", () => {
	it.each([
		[
			401,
			{ message: 'Invalid token.', requestId: '8916e1c1' },
			'Samsara 401: Invalid token.',
		],
		[
			404,
			{ message: 'Object not found.', requestId: '8916e1c1' },
			'Samsara 404: Object not found.',
		],
		[
			400,
			{ message: 'Invalid value for parameter.', requestId: '8916e1c1' },
			'Samsara 400: Invalid value for parameter.',
		],
		[
			413,
			{ message: 'Request content too large.', requestId: '8916e1c1' },
			'Samsara 413: Request content too large.',
		],
		[
			409,
			{ message: 'Shift version changed.', requestId: '8916e1c1' },
			'Samsara 409: Shift version changed.',
		],
	])('HTTP %i keeps the message', async (status, body, message) => {
		answer(status, body);
		const error = await createSamsaraOperation('vehicles.get')(context, {
			id: '112',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(status);
		expect((error as ApiError).message).toBe(message);
		expect((error as ApiError).body).toMatchObject({ requestId: '8916e1c1' });
	});

	it('keeps an OAuth token error description and code', () => {
		expect(
			samsaraErrorMessage(400, 'Bad Request', {
				error: 'invalid_grant',
				error_description: 'The provided authorization grant is invalid',
			}),
		).toBe(
			'Samsara 400: The provided authorization grant is invalid (invalid_grant)',
		);
	});
});
