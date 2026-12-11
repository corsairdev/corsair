// Review-3 rules (BATCH-Y Y43, Y47, Y49, Y90, Y91) on Checkr's own routes.
import { createCheckrOperation } from './endpoints';
import type { CheckrContext } from './index';

function context(): CheckrContext {
	return {
		key: 'checkr-test-key-91f3c2',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CheckrContext;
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
	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createCheckrOperation('account.get')(context(), {}),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createCheckrOperation('candidates.list')(context(), {
				// @ts-expect-error per_page is a number
				per_page: 'many',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for checkr candidates.list: per_page: Invalid input: expected number, received string',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('empty strings never reach the scrub (Y91)', () => {
	it("keeps Checkr's message with '' under a normal and a personal field", async () => {
		answer(400, { error: 'First name is required' });
		const error = await failure(
			createCheckrOperation('candidates.create')(context(), {
				email: 'john.smith@gmail.com',
				// first_name's pattern refuses '' before the call; middle_name takes it.
				middle_name: '',
				ssn: '',
			}),
		);
		expect(error.message).toBe('Checkr 400: First name is required');
	});

	it('scrubs the SSN the call sent from the reason (Y100)', async () => {
		answer(400, { error: 'SSN 111-11-2001 does not match the name' });
		const error = await failure(
			createCheckrOperation('candidates.create')(context(), {
				email: 'john.smith@gmail.com',
				ssn: '111-11-2001',
			}),
		);
		expect(error.message).toBe(
			'Checkr 400: SSN [REDACTED] does not match the name',
		);
	});
});

describe('a landed write is never thrown (Y90)', () => {
	it('returns an undocumented answer of a 2xx write as it came', async () => {
		answer(201, '<html>ok</html>', 'text/html');
		const result = await createCheckrOperation('geos.create')(context(), {
			name: 'Harbor Yard',
			state: 'CA',
		});
		expect(result).toBeDefined();
	});

	it('still throws for a read whose answer is not the documented shape', async () => {
		answer(200, '<html>ok</html>', 'text/html');
		await expect(
			createCheckrOperation('packages.list')(context(), {}),
		).rejects.toThrow();
	});
});
