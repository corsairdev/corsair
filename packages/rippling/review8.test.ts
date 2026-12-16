// The CodeRabbit findings on deel #3305 that hold for Rippling too, applied through the shared kit:
// - the echo scrub (kit review18): a record number the call sent (`worker_number`) is scrubbed like an id,
//   and an address the call sent is `[email]` even on rippling.com, while Rippling's support address stays;
// - a landed write's answer passes the masks first (Y110): JSON sent as text is parsed and masked, so a
//   custom setting's `secret_value` never comes back;
// - descriptions say what is true (Y25): none promises approval, and each one that rates its own call sits
//   on a destructive operation.
// Build-only: the error bodies are Rippling's documented shapes (field errors keyed by input name, and a
// list of messages).
import { createRipplingOperation } from './endpoints';
import { ripplingEndpointMeta } from './endpoints/catalog';
import type { RipplingContext } from './index';

const context = {
	key: 'rippling-test-token-r8b5e1',
	options: { authType: 'api_key' },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as RipplingContext;

// `unknown` because each case answers its own body.
function answer(
	status: number,
	body: unknown,
	contentType = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(typeof body === 'string' ? body : JSON.stringify(body), {
				status,
				headers: { 'content-type': contentType },
			}),
	);
}

function run(id: string, input: unknown) {
	return createRipplingOperation(
		id as Parameters<typeof createRipplingOperation>[0],
	)(context, input as never);
}

async function failure(promise: Promise<unknown>): Promise<Error> {
	const error = await promise.then(
		() => undefined,
		(caught: unknown) => caught,
	);
	if (!(error instanceof Error)) throw new Error('expected the call to fail');
	return error;
}

afterEach(() => jest.restoreAllMocks());

describe('the echo scrub (review18)', () => {
	it('scrubs a worker number like an id', async () => {
		answer(400, {
			worker_number: ['Worker number 4821 already has an enabled badge.'],
		});
		const error = await failure(
			run('kioskBadges.create', {
				badge_id: '004417',
				worker_id: '10f5ebe6acb4467b71602be4',
				worker_number: 4821,
			}),
		);
		expect(error.message).toBe(
			'Rippling 400: worker_number: Worker number [REDACTED] already has an enabled badge.',
		);
	});

	it("scrubs an address the call sent on Rippling's own domain and keeps Rippling's support address", async () => {
		answer(400, [
			'A user with email priya.raman@rippling.com already exists; write to support@rippling.com to merge them.',
		]);
		const error = await failure(
			run('draftHires.create', {
				draft_hires: [
					{
						personal_info: {
							name: { first: 'Priya', last: 'Raman' },
							invite_email: 'priya.raman@rippling.com',
						},
						employment_info: {
							employment_type_id: 'be20602b0de4c8d5171692a3',
							title: 'Senior Backend Engineer',
							start_date: '2027-01-04',
						},
						work_location_info: {
							location_id: '1aed7dfde8e7669f91fc1d8f',
							country_code: 'US',
						},
					},
				],
			}),
		);
		expect(error.message).toBe(
			'Rippling 400: A user with email [email] already exists; write to support@rippling.com to merge them.',
		);
	});
});

describe('a landed write answered with text passes the masks first (Y110)', () => {
	it('parses JSON sent as text and drops the secret value', async () => {
		answer(
			200,
			JSON.stringify({
				id: '6a1b2c3d4e5f60718293a4c6',
				display_name: 'Badge system token',
				api_name: 'badge_system_token',
				secret_value: 'bst_live_5c1e9a7f',
			}),
			'text/plain',
		);
		const result = await run('customSettings.create', {
			display_name: 'Badge system token',
			api_name: 'badge_system_token',
			secret_value: 'bst_live_5c1e9a7f',
		});
		expect(result).toMatchObject({
			landed: true,
			answer: {
				id: '6a1b2c3d4e5f60718293a4c6',
				api_name: 'badge_system_token',
			},
		});
		expect(JSON.stringify(result)).not.toContain('bst_live_5c1e9a7f');
	});

	it('leaves out text that is not JSON', async () => {
		answer(200, 'secret_value=bst_live_5c1e9a7f', 'text/plain');
		const result = await run('customSettings.create', {
			display_name: 'Badge system token',
			api_name: 'badge_system_token',
			secret_value: 'bst_live_5c1e9a7f',
		});
		expect(result).toMatchObject({ landed: true, answer: null });
		expect(JSON.stringify(result)).not.toContain('bst_live_5c1e9a7f');
	});
});

describe('descriptions say what is true (Y25)', () => {
	const entries = Object.entries(
		ripplingEndpointMeta as Record<
			string,
			{ riskLevel: string; description?: string }
		>,
	);

	it('no description promises approval', () => {
		for (const [id, meta] of entries) {
			expect([id, meta.description]).not.toEqual([
				id,
				expect.stringMatching(
					/waits? for approval|needs? approval|requires? approval|asks? for approval/i,
				),
			]);
		}
	});

	it('a description that rates its own call belongs to a destructive operation', () => {
		const rated = entries.filter(([, meta]) =>
			/the call is rated destructive/.test(meta.description ?? ''),
		);
		expect(rated.length).toBe(37);
		for (const [id, meta] of rated) {
			expect([id, meta.riskLevel]).toEqual([id, 'destructive']);
		}
	});
});
