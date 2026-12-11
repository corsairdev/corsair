// Review-6 findings applied to Samsara: whole-word secret keys and the letter/digit guard (Y78, Y106),
// numeric strings in answers (Y13), request formats (Y103) and empty 2xx answers (Y105).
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

function answer(
	status: number,
	body: unknown,
	contentType = 'application/json',
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(
					body === undefined
						? null
						: typeof body === 'string'
							? body
							: JSON.stringify(body),
					{ status, headers: { 'content-type': contentType } },
				),
		);
}

afterEach(() => jest.restoreAllMocks());

describe('the scrub keeps part numbers and punctuation readable (Y78, Y106)', () => {
	it('keeps a short part number and a dashes-only description', async () => {
		answer(400, {
			message: 'Part 7A with description --- already exists',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('maintenance.createPart')(context(), {
				partNumber: '7A',
				description: '---',
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: Part 7A with description --- already exists',
		);
	});
});

describe('answers take numbers as decimal strings (Y13)', () => {
	it('parses a latitude Samsara sends as a string', async () => {
		answer(200, {
			data: {
				id: '22408',
				name: 'Samsara HQ',
				latitude: '37.7749',
				longitude: -122.4194,
			},
		});
		await expect(
			createSamsaraOperation('addresses.get')(context(), { id: '22408' }),
		).resolves.toMatchObject({ data: { latitude: '37.7749' } });
	});
});

describe('request strings keep the spec format (Y103)', () => {
	it('refuses a start time that is not a date-time, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createSamsaraOperation('assets.listDepreciationTransactions')(context(), {
				startTime: 'yesterday',
			} as never),
		);
		expect(error.message).toContain(
			'startTime: Invalid input: expected an ISO 8601 date-time (2026-12-10T09:30:00Z)',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('an empty 2xx answer is success (Y105)', () => {
	it('on a read', async () => {
		answer(200, '');
		await expect(
			createSamsaraOperation('addresses.list')(context(), {}),
		).resolves.toEqual({
			success: true,
		});
	});

	it('on a write', async () => {
		answer(200, '', 'text/plain');
		await expect(
			createSamsaraOperation('vehicles.update')(context(), {
				id: '112',
				notes: 'Reefer serviced',
			}),
		).resolves.toEqual({ success: true });
	});
});

describe('an ongoing trip is read (review 7)', () => {
	it("parses endMs 9223372036854775807, Samsara's value for a trip still in progress", async () => {
		answer(
			200,
			'{"trips":[{"startMs":1462881998034,"endMs":9223372036854775807,"startLocation":"Ramen Tatsunoya, Honolulu","distanceMeters":2500}]}',
		);
		const result = await createSamsaraOperation('trips.getFleet')(context(), {
			vehicleId: 112,
			startMs: 1462881998034,
			endMs: 1462885598034,
		} as never);
		expect(JSON.stringify(result)).toContain('"distanceMeters":2500');
	});
});

describe('a punctuation-only password stays out of errors (CodeRabbit #40)', () => {
	it('scrubs a password with no letter or digit', async () => {
		answer(400, {
			message: 'Password !!!!!!!! is too weak',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('drivers.create')(context(), {
				name: 'Susan Jones',
				username: 'susanjones',
				password: '!!!!!!!!',
			}),
		);
		expect(error.message).toBe('Samsara 400: Password [REDACTED] is too weak');
	});
});
