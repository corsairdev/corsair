// Review-3 rules (BATCH-Y Y43, Y47, Y49, Y51) on Deel's own routes. Error shapes from the spec's
// error schemas (`{ request, errors: [{ message, code, path }] }`, `{ code, message, fix, type }`)
// and Deel's answers to no-key calls on 2026-12-09.
import { deelErrorMessage } from './client';
import { createDeelOperation } from './endpoints';
import { deelOperationFor, plainSentValues } from './endpoints/openapi-schema';
import type { DeelContext } from './index';

const KEY = 'deel-test-token-8f2c71';
const CONTRACT = 'm7q2v8d';
const LONG_DETAIL =
	'Role eliminated in the Q2 restructuring of the design team; the employee was told in a 1:1 with their manager and HR on 2 April.';

function context(): DeelContext {
	return {
		key: KEY,
		options: { authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because each answer is Deel's documented JSON.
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
		await expect(fetch('https://api.letsdeel.com/rest/people')).rejects.toThrow(
			'unmocked fetch: https://api.letsdeel.com/rest/people',
		);
	});

	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createDeelOperation('contracts.get')(context(), {
				contract_id: CONTRACT,
			}),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createDeelOperation('contracts.list')(context(), {
				// @ts-expect-error limit is a digit string
				limit: 20,
			}),
		);
		expect(error.message).toBe(
			'Invalid input for deel contracts.list: limit: Invalid input: expected string, received number',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lists the values an enum field takes, never the value sent', async () => {
		const error = await failure(
			createDeelOperation('contracts.list')(context(), {
				// @ts-expect-error newest is not an order direction
				order_direction: 'newest',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for deel contracts.list: order_direction: Invalid option: expected one of "asc"|"desc"',
		);
	});

	it('names the fields a nested object takes when a key is unknown', async () => {
		const error = await failure(
			createDeelOperation('eorOffboarding.terminate')(context(), {
				contract_id: CONTRACT,
				data: {
					reason: 'POSITION_ELIMINATION',
					reason_detail: LONG_DETAIL,
					is_employee_notified: true,
					used_time_off: {
						tracking_type: 'ON_PLATFORM',
						// @ts-expect-error used_time_off takes no balance_days
						balance_days: 4,
					},
				},
			}),
		);
		expect(error.message).toMatch(
			/data\.used_time_off: 1 unknown field; this object takes .*tracking_type/,
		);
		expect(error.message).not.toContain('balance_days');
	});
});

describe('the echo scrub keeps enum values the caller sent (Y49)', () => {
	it("keeps Deel's allowed statuses while a sent search term is still scrubbed", async () => {
		answer(400, {
			request: {
				method: 'GET',
				url: '/rest/v2/contracts',
				status: 400,
				api_req_id: 'db59cf30-6c6a-408d-b5d1-27ad5879ef45',
				docs: 'https://developer.deel.com/api',
				source: 'rest',
			},
			errors: [
				{
					message: 'statuses: in_progress cannot be combined with cancelled',
					code: 'INVALID_FILTER',
				},
				{ message: 'search: Lena Vogel matches no worker', code: 'NO_MATCH' },
			],
		});
		const error = await failure(
			createDeelOperation('contracts.list')(context(), {
				statuses: ['in_progress', 'cancelled'],
				search: 'Lena Vogel',
			}),
		);
		expect(error.message).toBe(
			'Deel 400: statuses: in_progress cannot be combined with cancelled (INVALID_FILTER); search: [REDACTED] matches no worker (NO_MATCH)',
		);
	});

	it('counts enum members and a joined status list as plain, free text not', () => {
		expect(
			plainSentValues(deelOperationFor('contracts.list').input, {
				statuses: ['in_progress', 'cancelled'],
				order_direction: 'desc',
				search: 'Lena Vogel',
			}).sort(),
		).toEqual(['cancelled', 'desc', 'in_progress', 'in_progress,cancelled']);
	});
});

describe("Deel's machine hints reach the message (Y51)", () => {
	it('keeps the entry code, else the request code', () => {
		expect(
			deelErrorMessage(401, 'Unauthorized', {
				request: { method: 'GET', url: '/rest/contracts', status: 401 },
				errors: [
					{
						message: 'Unauthorized call: Invalid token',
						code: 'INVALID_TOKEN',
					},
				],
			}),
		).toBe('Deel 401: Unauthorized call: Invalid token (INVALID_TOKEN)');
		expect(
			deelErrorMessage(400, 'Bad Request', {
				request: { status: 400, code: 'VALIDATION_ERROR' },
				errors: [{ message: 'must be a valid date', path: 'data.start_date' }],
			}),
		).toBe(
			'Deel 400: data.start_date: must be a valid date (VALIDATION_ERROR)',
		);
	});

	it('keeps the fix hint and the error_code of the webhook routes', () => {
		expect(
			deelErrorMessage(403, 'Forbidden', {
				code: 'insufficient_scope',
				message: 'The token lacks the contracts:read scope',
				fix: 'Add contracts:read to the token',
				type: 'authorization_error',
			}),
		).toBe(
			'Deel 403: The token lacks the contracts:read scope (insufficient_scope); fix: Add contracts:read to the token',
		);
		expect(
			deelErrorMessage(400, 'Bad Request', {
				errors: [{ message: 'url must use https', error_code: 'invalid_url' }],
			}),
		).toBe('Deel 400: url must use https (invalid_url)');
	});
});
