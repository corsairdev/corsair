// Review-3 rules (BATCH-Y Y43, Y47, Y49, Y51) on Rippling's own routes. Error shapes from the
// troubleshooting guide (developer.rippling.com/documentation/rest-api/essentials/troubleshooting)
// and the reference's error schemas: `{ detail }`, `{ ok, error }`, a list of `{ loc, msg, type }`,
// payroll's `{ code, message }` and field errors keyed by input name.
import { ripplingErrorMessage } from './client';
import { createRipplingOperation } from './endpoints';
import {
	plainSentValues,
	ripplingOperationFor,
} from './endpoints/openapi-schema';
import type { RipplingContext } from './index';

const KEY = 'rippling-test-token-3e8b1f';
const WORKER = '6a1b2c3d4e5f60718293a4b5';
const POLICY = '67a0b1c2d3e4f5a6b7c8d9e0';
const COMMENT =
	'Family trip to Lisbon for my sister’s wedding; I will be offline the whole week.';

function context(): RipplingContext {
	return {
		key: KEY,
		options: { authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as RipplingContext;
}

// `unknown` because each answer is Rippling's documented JSON.
function answer(status: number, body: unknown) {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			}),
	);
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

afterEach(() => jest.restoreAllMocks());

describe('fetch rejects by default (Y43)', () => {
	it('throws for a fetch no test queued', async () => {
		await expect(
			fetch('https://rest.ripplingapis.com/workers/'),
		).rejects.toThrow('unmocked fetch: https://rest.ripplingapis.com/workers/');
	});

	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createRipplingOperation('workers.get')(context(), { id: WORKER }),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createRipplingOperation('workers.list')(context(), {
				// @ts-expect-error limit is a number
				limit: 'twenty',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for rippling workers.list: limit: Invalid input: expected number, received string',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('names the bound a page size breaks', async () => {
		const error = await failure(
			createRipplingOperation('workers.list')(context(), { limit: 500 }),
		);
		expect(error.message).toBe(
			'Invalid input for rippling workers.list: limit: Too big: expected number to be <=100',
		);
	});

	it('lists the values an enum field takes, never the value sent', async () => {
		const error = await failure(
			createRipplingOperation('customObjectComments.list')(context(), {
				custom_object_api_name: 'equipment_requests__c',
				record_id: WORKER,
				// @ts-expect-error newest is not an order
				order_by: 'newest',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for rippling customObjectComments.list: order_by: Invalid option: expected one of "created_at asc"|"created_at desc"',
		);
	});

	it('names the fields a nested object takes when a key is unknown', async () => {
		const error = await failure(
			createRipplingOperation('workLocations.create')(context(), {
				name: 'Brooklyn Warehouse',
				address: {
					street_address: '55 Water St',
					country: 'US',
					// @ts-expect-error the address takes postal_code, not zip
					zip: '11201',
				},
			}),
		);
		expect(error.message).toMatch(
			/address: 1 unknown field; this object takes .*postal_code/,
		);
		expect(error.message).not.toContain('11201');
	});
});

describe('the echo scrub keeps enum values the caller sent (Y49)', () => {
	it('keeps the status Rippling names while the comment sent is scrubbed', async () => {
		answer(400, {
			status: ['APPROVED needs an approver on this leave policy.'],
			comments: [
				`"${COMMENT}" is longer than the 60 characters this policy allows.`,
			],
		});
		const error = await failure(
			createRipplingOperation('leaveRequests.create')(context(), {
				worker_id: WORKER,
				leave_policy_id: POLICY,
				status: 'APPROVED',
				start_date: '2027-01-11',
				end_date: '2027-01-15',
				comments: COMMENT,
			}),
		);
		expect(error.message).toBe(
			'Rippling 400: status: APPROVED needs an approver on this leave policy.; comments: "[REDACTED]" is longer than the 60 characters this policy allows.',
		);
	});

	it('counts enum members, and an expand list joined into one value, as plain', () => {
		expect(
			plainSentValues(ripplingOperationFor('workers.list').input, {
				expand: ['manager', 'department'],
				order_by: ['created_at desc'],
				filter: "work_email eq 'lena.vogel@acme-robotics.com'",
			}).sort(),
		).toEqual([
			'created_at desc',
			'department',
			'manager',
			'manager,department',
		]);
	});
});

describe("Rippling's machine hints reach the message (Y51)", () => {
	it("keeps payroll's code next to its message", () => {
		expect(
			ripplingErrorMessage(403, 'Forbidden', {
				code: 'PERMISSION_DENIED',
				message: 'The token lacks the payroll read scope.',
			}),
		).toBe(
			'Rippling 403: The token lacks the payroll read scope. (PERMISSION_DENIED)',
		);
	});

	it('keeps the type of each validation entry, without the body prefix', () => {
		expect(
			ripplingErrorMessage(400, 'Bad Request', [
				{
					loc: ['body', 'start_date'],
					msg: 'invalid date format',
					type: 'value_error.date',
				},
				'end_date must not be before start_date',
			]),
		).toBe(
			'Rippling 400: start_date: invalid date format (value_error.date); end_date must not be before start_date',
		);
	});

	it("reads the 401 body's error when ok is false", () => {
		expect(
			ripplingErrorMessage(401, 'Unauthorized', {
				ok: false,
				error: 'Token has been revoked.',
			}),
		).toBe('Rippling 401: Token has been revoked.');
	});

	it('keeps an OAuth-style code with its description (Y30)', () => {
		expect(
			ripplingErrorMessage(401, 'Unauthorized', {
				error: 'invalid_token',
				error_description: 'The access token expired',
			}),
		).toBe('Rippling 401: The access token expired (invalid_token)');
	});

	it('falls back to the status line when the body says nothing', () => {
		expect(ripplingErrorMessage(502, 'Bad Gateway', {})).toBe(
			'Rippling 502: Bad Gateway',
		);
	});
});
