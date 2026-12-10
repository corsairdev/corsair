// Review-6 rules (BATCH-Y Y95, Y97, Y98) on Clio's own routes.
import { createClioOperation } from './endpoints';
import type { ClioContext } from './index';

function context(): ClioContext {
	return {
		key: 'clio-test-token-58ae21',
		options: {},
		keys: { get_region: async () => null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ClioContext;
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

function answer(status: number, body: unknown) {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json; charset=utf-8' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe('an allOf member with only `required` folds into the object (Y95)', () => {
	it('refuses {} and an unknown key, and takes the documented shape', () => {
		jest.isolateModules(() => {
			jest.doMock('./clio-manifest.json', () => {
				const actual = jest.requireActual('./clio-manifest.json');
				return {
					...actual,
					operations: [
						...actual.operations,
						{
							id: 'review.allOfRequired',
							method: 'POST',
							path: '/review.json',
							tag: 'Review',
							summary: 'Review',
							request: 'json',
							response: 'json',
							input: {
								type: 'object',
								required: ['data'],
								properties: {
									data: {
										allOf: [
											{
												type: 'object',
												properties: { name: { type: 'string' } },
											},
											{ required: ['name'] },
										],
									},
								},
							},
						},
					],
				};
			});
			const { getClioInputSchema } = require('./endpoints/openapi-schema');
			const schema = getClioInputSchema('review.allOfRequired');
			expect(schema.safeParse({ data: {} }).success).toBe(false);
			expect(
				schema.safeParse({ data: { name: 'Harbor', nmae: 'Harbor 2' } })
					.success,
			).toBe(false);
			expect(schema.safeParse({ data: { name: 'Harbor' } }).success).toBe(true);
		});
	});
});

describe("Clio's support address is kept before the scrub (Y97)", () => {
	it('keeps support@clio.com when the caller sent the word clio', async () => {
		answer(422, {
			error: {
				type: 'ValidationError',
				message: 'Name clio is reserved; contact support@clio.com',
			},
		});
		const error = await failure(
			createClioOperation('contacts.create')(context(), {
				data: { name: 'clio', type: 'Company' },
			}),
		);
		expect(error.message).toBe(
			'Clio 422: Name [REDACTED] is reserved; contact support@clio.com (ValidationError)',
		);
	});
});

describe('amounts are not caller identifiers (Y98)', () => {
	it('keeps the quantity and price an activity sent and scrubs the matter id', async () => {
		answer(422, {
			error: {
				type: 'ValidationError',
				message: 'Quantity 7200 at price 350 exceeds the budget of matter 1201',
			},
		});
		const error = await failure(
			createClioOperation('activities.create')(context(), {
				data: {
					type: 'TimeEntry',
					date: '2026-12-10',
					quantity: 7200,
					price: 350,
					matter: { id: 1201 },
				},
			} as never),
		);
		expect(error.message).toBe(
			'Clio 422: Quantity 7200 at price 350 exceeds the budget of matter [REDACTED] (ValidationError)',
		);
	});
});
