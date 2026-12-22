// Clio's error bodies: the reference's `Error` schema, `{ error: { type, message } }` (ErrorDetail), on
// every 4xx of every route, and what reaches the caller (Y10, Y30, Y51). The messages are examples of
// the shape; the reference documents the schema, not message texts.
import { ApiError } from 'corsair/http';
import { clioErrorMessage } from './client';
import { createClioOperation } from './endpoints';
import type { ClioContext } from './index';

const context = {
	key: 'clio-test-token-58ae21',
	options: {},
	keys: { get_region: async () => null },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as ClioContext;

function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json; charset=utf-8' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe("Clio's error bodies", () => {
	it.each([
		[
			404,
			{
				error: {
					type: 'RecordNotFound',
					message: 'Contact could not be found',
				},
			},
			'Clio 404: Contact could not be found (RecordNotFound)',
		],
		[
			403,
			{
				error: {
					type: 'Forbidden',
					message: 'You do not have permission to view this record',
				},
			},
			'Clio 403: You do not have permission to view this record (Forbidden)',
		],
		[
			401,
			{
				error: { type: 'Unauthorized', message: 'The access token is invalid' },
			},
			'Clio 401: The access token is invalid (Unauthorized)',
		],
		[
			412,
			{
				error: {
					type: 'PreconditionFailed',
					message: 'The record has changed since it was read',
				},
			},
			'Clio 412: The record has changed since it was read (PreconditionFailed)',
		],
	])(
		'HTTP %i keeps the message and the type',
		async (status, body, message) => {
			answer(status, body);
			const error = await createClioOperation('contacts.get')(context, {
				id: 42,
			}).catch((caught: unknown) => caught);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(status);
			expect((error as ApiError).message).toBe(message);
		},
	);

	it('keeps an OAuth token error description and code', () => {
		expect(
			clioErrorMessage(400, 'Bad Request', {
				error: 'invalid_grant',
				error_description: 'The provided authorization grant is invalid',
			}),
		).toBe(
			'Clio 400: The provided authorization grant is invalid (invalid_grant)',
		);
	});
});
