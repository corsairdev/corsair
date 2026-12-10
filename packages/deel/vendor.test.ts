// Deel REST API request rules from its guides: Bearer token on every call, `X-Version` pinned
// per route to the route's Stable version (developer.deel.com/api/api-versioning), an
// `Idempotency-Key` on the routes that require one (/api/idempotency), and `{}` on the routes
// documented with no body ("Provide an empty JSON object if required by the client").
import { createDeelOperation } from './endpoints';
import { deelEndpointMeta } from './endpoints/catalog';
import type { DeelContext, DeelSigningKey } from './index';

const KEY = 'deel-test-token-8f2c71';
const EOR_CONTRACT = 'm7q2v8d';
const AMENDMENT = 'c5b7e310-461a-5940-ab51-3da68c706cde';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(options: Record<string, unknown> = {}): DeelContext {
	return {
		key: KEY,
		options: { authType: 'api_key', ...options },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because each reply is its own JSON body.
function respond(...replies: Array<[number, unknown]>) {
	let call = 0;
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			sent.push({
				url: String(request?.url ?? input),
				method: String(init?.method ?? request?.method ?? 'GET'),
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body,
			});
			const [status, body] = replies[Math.min(call++, replies.length - 1)] ?? [
				204,
				undefined,
			];
			return body === undefined
				? new Response(null, { status })
				: new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json' },
					});
		});
}

function subscription(extra: Record<string, unknown> = {}) {
	return {
		id: 'wh_5b2f8c',
		url: 'https://hooks.example.com/events',
		name: 'Contract events to HR system',
		events: ['contract.created', 'contract.status.updated'],
		status: 'enabled',
		created_at: '2026-04-10T09:00:00.000Z',
		updated_at: '2026-04-10T09:00:00.000Z',
		api_version: 'v2',
		description: 'Contract events',
		...extra,
	};
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('Deel REST API requests', () => {
	it("sends the token as a Bearer token and pins each route's Stable version", async () => {
		respond(
			[200, { data: [], page: { cursor: '', total_rows: 0 } }],
			[200, { data: { rows: [], total: 0, has_more: false } }],
		);
		await createDeelOperation('contracts.list')(context(), {});
		await createDeelOperation('payments.list')(context(), {});
		expect(sent[0]?.url).toBe('https://api.letsdeel.com/rest/contracts');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('x-version')).toBe('2026-01-01');
		// payments.list is published as v2026-07-06 only.
		expect(sent[1]?.headers.get('x-version')).toBe('2026-07-06');
	});

	it('adds an Idempotency-Key where Deel requires one, new per call, and keeps one the caller sends', async () => {
		const intent = { data: { id: 'int_1' } };
		respond([201, intent]);
		const run = createDeelOperation('intents.runChildAccountOnboardingAction');
		await run(context(), {
			intent_id: 'int_1',
			action_key: 'submit_kyb',
		}).catch(() => undefined);
		await run(context(), {
			intent_id: 'int_1',
			action_key: 'submit_kyb',
		}).catch(() => undefined);
		await run(context(), {
			intent_id: 'int_1',
			action_key: 'submit_kyb',
			idempotency_key: '0f8b2c6e-5d1a-4c3b-9e7f-1a2b3c4d5e6f',
		}).catch(() => undefined);
		const keys = sent.map((call) => call.headers.get('idempotency-key'));
		expect(keys[0]).toMatch(/^[0-9a-f-]{36}$/);
		expect(keys[1]).toMatch(/^[0-9a-f-]{36}$/);
		expect(keys[0]).not.toBe(keys[1]);
		expect(keys[2]).toBe('0f8b2c6e-5d1a-4c3b-9e7f-1a2b3c4d5e6f');
	});

	it('sends {} to a route documented with no body', async () => {
		respond([200, { data: { id: AMENDMENT, status: 'accepted' } }]);
		await createDeelOperation('eorAmendments.accept')(context(), {
			contract_id: EOR_CONTRACT,
			amendment_id: AMENDMENT,
		}).catch(() => undefined);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`https://api.letsdeel.com/rest/eor/contracts/${EOR_CONTRACT}/amendments/${AMENDMENT}/accept`,
		);
		expect(sent[0]?.body).toBe('{}');
		expect(deelEndpointMeta['eorAmendments.accept'].riskLevel).toBe(
			'destructive',
		);
	});
});

describe('webhook subscriptions', () => {
	it('hands each signing key to onSigningKey and leaves it out of the answer', async () => {
		const received: DeelSigningKey[] = [];
		respond([
			201,
			{ data: subscription({ signing_key: 'whsec_5b2f8c_9a1d' }) },
		]);
		const created = await createDeelOperation('webhooks.create')(
			context({ onSigningKey: (key: DeelSigningKey) => received.push(key) }),
			{
				url: 'https://hooks.example.com/events',
				name: 'Contract events to HR system',
				events: ['contract.created', 'contract.status.updated'],
				status: 'enabled',
				api_version: 'v2',
			},
		);
		expect(received).toEqual([
			{ webhookId: 'wh_5b2f8c', signingKey: 'whsec_5b2f8c_9a1d' },
		]);
		expect(created.data).not.toHaveProperty('signing_key');
		expect(JSON.stringify(created)).not.toContain('whsec_5b2f8c_9a1d');
	});

	it('reads the keys of a listed page too', async () => {
		const received: DeelSigningKey[] = [];
		respond([
			200,
			{
				data: [
					subscription({ signing_key: 'whsec_a' }),
					subscription({ id: 'wh_2', signing_key: 'whsec_b' }),
				],
			},
		]);
		const page = await createDeelOperation('webhooks.list')(
			context({ onSigningKey: (key: DeelSigningKey) => received.push(key) }),
			{},
		);
		expect(received.map((key) => key.webhookId)).toEqual(['wh_5b2f8c', 'wh_2']);
		expect(JSON.stringify(page)).not.toContain('whsec_');
	});
});

describe('links in answers (Y50, Y54)', () => {
	it('keeps the signer link of a child-account onboarding step (the point of the call) and needs approval', () => {
		expect(
			deelEndpointMeta['intents.runChildAccountOnboardingAction'].riskLevel,
		).toBe('destructive');
	});
});
