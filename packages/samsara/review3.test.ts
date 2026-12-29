// Review-3 rules (BATCH-Y Y43, Y47, Y49, Y81, Y90, Y91) on Samsara's own routes.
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
	return jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(typeof body === 'string' ? body : JSON.stringify(body), {
				status,
				headers: { 'content-type': contentType },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe('fetch rejects by default (Y43)', () => {
	it('throws for a fetch no test queued', async () => {
		await expect(fetch('https://api.samsara.com/me')).rejects.toThrow(
			'unmocked fetch: https://api.samsara.com/me',
		);
	});

	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createSamsaraOperation('organizationInfo.get')(context(), {}),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createSamsaraOperation('addresses.list')(context(), {
				// @ts-expect-error limit is a number
				limit: 'fifty',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for samsara addresses.list: limit: Invalid input: expected number, received string',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lists the values an enum field takes, never the value sent', async () => {
		const error = await failure(
			createSamsaraOperation('webhooks.create')(context(), {
				name: 'Dispatch board',
				url: 'https://hooks.harbor-freight.test/samsara',
				// @ts-expect-error 2019-01-01 is not a webhook version
				version: '2019-01-01',
			}),
		);
		expect(error.message).toContain(
			'version: Invalid option: expected one of "2018-01-01"',
		);
		expect(error.message).not.toContain('2019-01-01');
	});
});

describe('the echo scrub keeps enum values the caller sent (Y49, Y81)', () => {
	it("keeps Samsara's allowed value while the sent name is scrubbed", async () => {
		answer(400, {
			message: 'Address type yard is not allowed for Harbor Yard West',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('addresses.create')(context(), {
				formattedAddress: '1 Harbor Way, Oakland, CA',
				geofence: { circle: { radiusMeters: 50 } },
				name: 'Harbor Yard West',
				addressTypes: ['yard'],
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: Address type yard is not allowed for [REDACTED]',
		);
	});

	it('keeps an enum query value and a small limit', async () => {
		answer(400, {
			message: 'limit 5 is invalid with types=driver',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('vehicles.list')(context(), { limit: 5 } as never),
		);
		expect(error.message).toBe(
			'Samsara 400: limit 5 is invalid with types=driver',
		);
	});
});

describe('empty strings never reach the scrub (Y91)', () => {
	it("keeps the vendor's message with '' under a normal field", async () => {
		answer(400, { message: 'notes must not be empty', requestId: '8916e1c1' });
		const error = await failure(
			createSamsaraOperation('addresses.create')(context(), {
				formattedAddress: '1 Harbor Way, Oakland, CA',
				geofence: { circle: { radiusMeters: 50 } },
				name: 'Harbor Yard West',
				notes: '',
			}),
		);
		expect(error.message).toBe('Samsara 400: notes must not be empty');
	});

	it("keeps the vendor's message with '' under a secret-named field (`password`)", async () => {
		answer(400, {
			message: 'password must be at least 8 characters',
			requestId: '8916e1c1',
		});
		const error = await failure(
			createSamsaraOperation('drivers.create')(context(), {
				name: 'Susan Jones',
				username: 'susanjones',
				password: '',
			}),
		);
		expect(error.message).toBe(
			'Samsara 400: password must be at least 8 characters',
		);
	});
});

describe('a landed write is never thrown (Y90)', () => {
	it('returns an undocumented answer of a 2xx write as it came', async () => {
		answer(200, '<html>ok</html>', 'text/html');
		const result = await createSamsaraOperation('addresses.create')(context(), {
			formattedAddress: '1 Harbor Way, Oakland, CA',
			geofence: { circle: { radiusMeters: 50 } },
			name: 'Harbor Yard West',
		});
		expect(result).toBeDefined();
	});

	it('still throws for a read whose answer is not the documented shape', async () => {
		answer(200, '<html>ok</html>', 'text/html');
		await expect(
			createSamsaraOperation('addresses.list')(context(), {}),
		).rejects.toThrow();
	});
});
