// Review-3 rules (BATCH-Y Y43, Y47, Y49, Y81, Y90, Y91) on Clio's own routes.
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

function answer(
	status: number,
	body: unknown,
	contentType = 'application/json; charset=utf-8',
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
		await expect(
			fetch('https://app.clio.com/api/v4/users/who_am_i.json'),
		).rejects.toThrow(
			'unmocked fetch: https://app.clio.com/api/v4/users/who_am_i.json',
		);
	});

	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createClioOperation('users.whoAmI')(context(), {}),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createClioOperation('matters.list')(context(), {
				// @ts-expect-error limit is a number
				limit: 'fifty',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for clio matters.list: limit: Invalid input: expected number, received string',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lists the values an enum field takes, never the value sent', async () => {
		const error = await failure(
			createClioOperation('matters.list')(context(), {
				// @ts-expect-error archived is not a matter status
				status: 'archived',
			}),
		);
		expect(error.message).toContain(
			'status: Invalid option: expected one of "open"|"closed"|"pending"',
		);
		expect(error.message).not.toContain('archived');
	});
});

describe('the echo scrub keeps enum values the caller sent (Y49, Y81)', () => {
	it("keeps Clio's allowed value while a sent search text is scrubbed", async () => {
		answer(400, {
			error: {
				type: 'BadRequest',
				message: 'status pending cannot be combined with query Harbor Yard',
			},
		});
		const error = await failure(
			createClioOperation('matters.list')(context(), {
				status: 'pending',
				query: 'Harbor Yard',
			}),
		);
		expect(error.message).toBe(
			'Clio 400: status pending cannot be combined with query [REDACTED] (BadRequest)',
		);
	});
});

describe('empty strings never reach the scrub (Y91)', () => {
	it("keeps the vendor's message with '' under a normal field", async () => {
		answer(422, {
			error: { type: 'ValidationError', message: "Name can't be blank" },
		});
		const error = await failure(
			createClioOperation('contacts.create')(context(), {
				data: { name: '', type: 'Person' },
			}),
		);
		expect(error.message).toBe(
			"Clio 422: Name can't be blank (ValidationError)",
		);
	});

	it("keeps the vendor's message with '' under a secret-named field (`email`)", async () => {
		answer(422, {
			error: { type: 'ValidationError', message: 'Email address is invalid' },
		});
		const error = await failure(
			createClioOperation('contacts.create')(context(), {
				data: {
					name: 'Susan Jones',
					type: 'Person',
					email_addresses: [{ address: '', name: 'Work' }],
				},
			} as never),
		);
		expect(error.message).toBe(
			'Clio 422: Email address is invalid (ValidationError)',
		);
	});
});

describe('a landed write is never thrown (Y90)', () => {
	it('returns an undocumented answer of a 2xx write as it came', async () => {
		answer(201, '<html>ok</html>', 'text/html');
		const result = await createClioOperation('contacts.create')(context(), {
			data: { name: 'Harbor Law LLP', type: 'Company' },
		});
		expect(result).toBeDefined();
	});

	it('still throws for a read whose answer is not the documented shape', async () => {
		answer(200, '<html>ok</html>', 'text/html');
		await expect(
			createClioOperation('matters.list')(context(), {}),
		).rejects.toThrow();
	});
});
