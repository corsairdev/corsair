import { createCleverReachOperation } from '../index';

// webhooks.register keeps CleverReach's tokens on the tenant (REVIEW-X7 X71):
// the answer's shape is the docs' (developers.cleverreach.com/docs/guides/webhooks/setup).
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const key = 'fixture-access-token';
const callToken = 'c4ll7ok3n-acme-8f2d61';
const secret = 'corsair-plugin-test-encryption-secret';
const url = 'https://example.com/webhooks/cleverreach?tenantId=acme';

type Call = { url: string; method?: string; body?: string };
function record(answer: unknown) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		calls.push({
			url: String(input),
			method: init?.method,
			body: init?.body === undefined ? undefined : String(init.body),
		});
		return new Response(JSON.stringify(answer), {
			headers: { 'content-type': 'application/json' },
		});
	});
	return calls;
}

function tenant(
	stored: string | null,
	{
		failGet = false,
		failSet = false,
		tenantId = 'acme',
		webhookSecret = '',
	} = {},
) {
	let value = stored;
	const writes: string[] = [];
	const ctx = {
		key,
		tenantId,
		options: webhookSecret ? { webhookSecret } : {},
		keys: {
			get_api_key: async () => key,
			get_webhook_signature: async () => {
				if (failGet) throw new Error('read failed');
				return value;
			},
			set_webhook_signature: async (next: string) => {
				if (failSet) throw new Error('store failed');
				writes.push(next);
				value = next;
			},
		},
	};
	return { ctx, writes, current: () => value };
}

// `unknown` because each operation takes and returns its own shapes.
const run = (id: string, ctx: unknown, input: unknown) =>
	(
		createCleverReachOperation(id as 'webhooks.register') as unknown as (
			ctx: unknown,
			input: unknown,
		) => Promise<unknown>
	)(ctx, input);

const sentVerify = (call: Call | undefined) =>
	(JSON.parse(call?.body ?? '{}') as { verify?: string }).verify;

describe('CleverReach webhooks.register', () => {
	it('makes a verify token, stores it before the call and keeps the returned tokens', async () => {
		const calls = record({ success: true, call_token: callToken, secret });
		const { ctx, writes, current } = tenant(null);
		const result = await run('webhooks.register', ctx, {
			url,
			event: 'receiver',
			condition: '1939',
		});

		const verify = sentVerify(calls[0]);
		expect(verify).toMatch(/^[0-9a-f]{32}$/);
		// Stored before the request, when CleverReach's check arrives.
		expect(writes[0]).toBe(`verify=${verify}`);
		expect(current()).toBe(
			`verify=${verify} call=${callToken} secret=${secret}`,
		);
		expect(result).toEqual({ success: true, tokens_stored: true });
		expect(JSON.stringify(result)).not.toContain(callToken);
		expect(JSON.stringify(result)).not.toContain(secret);
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			url,
			event: 'receiver',
			condition: '1939',
			verify,
		});
	});

	it('reuses the stored verify token and adds a second registration once', async () => {
		const calls = record({ success: true, call_token: 'second-call', secret });
		const stored = `verify=acme-verify-token-0001 call=${callToken} secret=${secret}`;
		const { ctx, current } = tenant(stored);
		await run('webhooks.register', ctx, { url, event: 'group' });
		expect(sentVerify(calls[0])).toBe('acme-verify-token-0001');
		expect(current()).toBe(`${stored} call=second-call`);
	});

	it("uses the default tenant's webhookSecret option first, as the key builder does", async () => {
		const calls = record({ success: true, call_token: callToken, secret });
		const { ctx, writes } = tenant('verify=stored-verify-token', {
			tenantId: 'default',
			webhookSecret: 'verify=option-verify-token',
		});
		await run('webhooks.register', ctx, { url, event: 'receiver' });
		expect(sentVerify(calls[0])).toBe('option-verify-token');
		expect(writes).toEqual([
			`verify=stored-verify-token call=${callToken} secret=${secret}`,
		]);
	});

	it('registers nothing when no verify token can be stored', async () => {
		const calls = record({ success: true, call_token: callToken, secret });
		const { ctx } = tenant(null, { failSet: true });
		await expect(
			run('webhooks.register', ctx, { url, event: 'receiver' }),
		).rejects.toThrow("couldn't store a verify token");
		expect(calls).toHaveLength(0);
	});

	it("keeps the stored tokens and registers nothing when they can't be read", async () => {
		const calls = record({ success: true, call_token: callToken, secret });
		const { ctx, writes } = tenant('call=earlier-call secret=earlier-secret', {
			failGet: true,
		});
		await expect(
			run('webhooks.register', ctx, { url, event: 'receiver' }),
		).rejects.toThrow("couldn't read this tenant's stored webhook secret");
		expect(writes).toHaveLength(0);
		expect(calls).toHaveLength(0);
	});

	it('says so when the returned tokens could not be stored, still without returning them', async () => {
		record({ success: true, call_token: callToken, secret });
		const { ctx } = tenant('verify=acme-verify-token-0001', { failSet: true });
		const result = await run('webhooks.register', ctx, {
			url,
			event: 'receiver',
		});
		expect(result).toEqual({ success: true, tokens_stored: false });
	});

	it("ignores a verify token the caller sends: the endpoint couldn't answer with it", async () => {
		const calls = record({ success: true, call_token: callToken, secret });
		const { ctx, current } = tenant(null);
		await run('webhooks.register', ctx, {
			url,
			event: 'receiver',
			verify: 'caller-chosen-token',
		});
		const verify = sentVerify(calls[0]);
		expect(verify).toMatch(/^[0-9a-f]{32}$/);
		expect(current()).toContain(`verify=${verify} `);
	});

	it('drops any token from a listing of registrations', async () => {
		record([
			{ url, event: 'receiver', condition: '1939', call_token: callToken },
			{
				url,
				event: 'group',
				nested: { secret, verify: 'acme-verify-token-0001' },
			},
		]);
		const { ctx } = tenant(null);
		const result = await run('webhooks.list', ctx, {});
		expect(JSON.stringify(result)).not.toContain(callToken);
		expect(JSON.stringify(result)).not.toContain(secret);
		expect(JSON.stringify(result)).not.toContain('acme-verify-token-0001');
		expect(result).toEqual([
			{ url, event: 'receiver', condition: '1939' },
			{ url, event: 'group', nested: {} },
		]);
	});
});

describe('CleverReach path values', () => {
	it.each([
		['a missing flow id', { step: 'form' }],
		['a null flow id', { id: null, step: 'form' }],
		['an object as the flow id', { id: { id: 'x' }, step: 'form' }],
	])('refuses %s before any request', async (_label, input) => {
		const calls = record({});
		const { ctx } = tenant(null);
		await expect(run('flows.getSettings', ctx, input)).rejects.toThrow(
			'Invalid input for cleverreach flows.getSettings',
		);
		expect(calls).toHaveLength(0);
	});
});
