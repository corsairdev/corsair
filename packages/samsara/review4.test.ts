// Review-6 rules (BATCH-Y Y95, Y97, Y98, Y100) on Samsara's own routes.
import { createSamsaraOperation } from './endpoints';
import type { SamsaraContext } from './index';

function context(): SamsaraContext {
	return {
		key: 'samsara-test-token-3c9e17',
		options: {},
		keys: { get_region: async () => null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SamsaraContext;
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
				headers: { 'content-type': 'application/json' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe('an allOf member with only `required` folds into the object (Y95)', () => {
	it('refuses {} and an unknown key, and takes the documented shape', () => {
		jest.isolateModules(() => {
			jest.doMock('./samsara-manifest.json', () => {
				const actual = jest.requireActual('./samsara-manifest.json');
				return {
					...actual,
					operations: [
						...actual.operations,
						{
							id: 'review.allOfRequired',
							method: 'POST',
							path: '/review',
							tag: 'Review',
							summary: 'Review',
							request: 'json',
							response: 'json',
							input: {
								type: 'object',
								required: ['address'],
								properties: {
									address: {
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
			const { getSamsaraInputSchema } = require('./endpoints/openapi-schema');
			const schema = getSamsaraInputSchema('review.allOfRequired');
			expect(schema.safeParse({ address: {} }).success).toBe(false);
			expect(
				schema.safeParse({ address: { name: 'Yard', nmae: 'Yard 2' } }).success,
			).toBe(false);
			expect(schema.safeParse({ address: { name: 'Yard' } }).success).toBe(
				true,
			);
		});
	});
});

describe("Samsara's support address is kept before the scrub (Y97)", () => {
	it('keeps support@samsara.com when the caller sent the word samsara', async () => {
		answer(400, {
			message: 'Name samsara is reserved; contact support@samsara.com',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('addresses.create')(context(), {
				formattedAddress: '350 Rhode Island St, San Francisco, CA',
				geofence: { circle: { radiusMeters: 25 } },
				name: 'samsara',
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: Name [REDACTED] is reserved; contact support@samsara.com',
		);
	});
});

describe('coordinates and readings are not caller identifiers (Y98)', () => {
	it('keeps the coordinates an address sent', async () => {
		answer(400, {
			message: 'Point 37.7749, -122.4194 is outside the geofence',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('addresses.create')(context(), {
				formattedAddress: '350 Rhode Island St, San Francisco, CA',
				geofence: { circle: { radiusMeters: 25 } },
				name: 'Samsara HQ',
				latitude: 37.7749,
				longitude: -122.4194,
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: Point 37.7749, -122.4194 is outside the geofence',
		);
	});

	it('keeps an odometer reading and scrubs the sent VIN', async () => {
		answer(400, {
			message:
				'Odometer 120000 is lower than the last reading for 1FUJGLDR12LM12345',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('vehicles.update')(context(), {
				id: '112',
				odometerMeters: 120000,
				vin: '1FUJGLDR12LM12345',
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: Odometer 120000 is lower than the last reading for [REDACTED]',
		);
	});
});

describe('personal identifiers are scrubbed at any length (Y100)', () => {
	it("scrubs a short licence number and its issuing state from Samsara's reason", async () => {
		answer(400, {
			message: 'License A1 (CA) is already in use',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('drivers.create')(context(), {
				name: 'Susan Jones',
				username: 'susanjones',
				password: 'correct-horse-battery',
				licenseNumber: 'A1',
				licenseState: 'CA',
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: License [REDACTED] ([REDACTED]) is already in use',
		);
	});
});
