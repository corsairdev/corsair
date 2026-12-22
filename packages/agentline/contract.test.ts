import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { agentlineEndpointMeta } from './endpoints/catalog';
import {
	AgentlineManifestSchema,
	agentlineManifest,
} from './endpoints/manifest';
import type { AgentlineContext, AgentlineOperationId } from './index';
import {
	AGENTLINE_OPERATION_IDS,
	agentline,
	createAgentlineOperation,
	getAgentlineOutputSchema,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-agentline-auth';
const ctx = {
	key,
	endpoints: {},
	db: {},
	$getAccountId: async () => 'mock-account',
	tenantId: 'default',
	options: {
		webhookAccountId: 'reception',
		webhookAgents: { agt_abc123: { secret: 'mock-agentline-signing' } },
	},
} as unknown as AgentlineContext;

it('covers every route and requires approval to spend, send, or consume events', () => {
	expect(AgentlineManifestSchema.safeParse(agentlineManifest).success).toBe(
		true,
	);
	expect(fixtures.map((fixture) => fixture.id)).toEqual([
		...AGENTLINE_OPERATION_IDS,
	]);
	for (const id of [
		'calls.create',
		'numbers.provision',
		'messages.send',
		'events.poll',
		'numbers.release',
	] as const)
		expect(agentlineEndpointMeta[id].riskLevel).toBe('destructive');
});

it.each(fixtures)(
	'$id sends the documented wire request',
	async ({ id, method, url, body, args, response }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response));
		const result = await createAgentlineOperation(id as AgentlineOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(init?.method).toBe(method);
		const target = new URL(String(actual));
		expect(target.toString()).toBe(url);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if (body) {
			expect(new Headers(init?.headers).get('Content-Type')).toBe(
				'application/json',
			);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else expect(init?.body).toBeUndefined();
		expect(getAgentlineOutputSchema(id).safeParse(response).success).toBe(true);
		expect(result).toBeDefined();
	},
);

it('places an authorized outbound call with the documented request body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ call_id: 'call_abc123', status: 'queued' }),
		);
	const args = { agent_id: 'agt_abc123', to_number: '+12125550134' };
	await expect(
		createAgentlineOperation('calls.create')(ctx, args),
	).resolves.toMatchObject({ call_id: 'call_abc123', status: 'queued' });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.agentline.cloud/v1/calls');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual(args);
});

it('serializes the requested offset in the calls list', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch
		.mockResolvedValueOnce(Response.json({ calls: [{ id: 'call_abc123' }] }))
		.mockResolvedValueOnce(Response.json({ calls: [] }));
	const list = createAgentlineOperation('calls.list');
	await expect(
		list(ctx, { agent_id: 'agt_abc123', limit: 1, offset: 0 }),
	).resolves.toMatchObject({ calls: [{ id: 'call_abc123' }] });
	await expect(
		list(ctx, { agent_id: 'agt_abc123', limit: 1, offset: 1 }),
	).resolves.toMatchObject({ calls: [] });
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.agentline.cloud/v1/calls?agent_id=agt_abc123&limit=1&offset=0',
		'https://api.agentline.cloud/v1/calls?agent_id=agt_abc123&limit=1&offset=1',
	]);
});

it('releases a number by POST without a body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ released: true }));
	await expect(
		createAgentlineOperation('numbers.release')(ctx, {
			number_id: 'num_abc123',
		}),
	).resolves.toMatchObject({ released: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.agentline.cloud/v1/numbers/num_abc123/release',
		expect.objectContaining({ method: 'POST', body: undefined }),
	);
});

it('uses a separately configured signing secret and removes it from webhook setup output', async () => {
	const document = { agent_id: 'agt_abc123', secret: 'mock-agentline-signing' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(document));
	const url = 'https://yourapp.com/agentline-webhook?account=reception';
	await expect(
		createAgentlineOperation('webhooks.set')(ctx, {
			agent_id: 'agt_abc123',
			url,
		}),
	).resolves.toMatchObject({ agent_id: 'agt_abc123' });
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		agent_id: 'agt_abc123',
		url,
		secret: 'mock-agentline-signing',
		signature_header: 'X-Webhook-Signature',
	});
});

it('omits the API key from error messages and preserves a numeric balance', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ detail: 'Credential --.. is invalid' }, { status: 401 }),
		);
	const balance = createAgentlineOperation('billing.getBalance');
	await expect(balance({ ...ctx, key: '--..' }, {})).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('Credential [REDACTED] is invalid'),
	});
	fetch.mockResolvedValueOnce(Response.json({ balance: 100 }));
	await expect(balance({ ...ctx, key: '100' }, {})).resolves.toEqual({
		balance: 100,
	});
});

it('rejects an empty read but reports acceptance for a consuming poll', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null))
		.mockResolvedValueOnce(new Response(null));
	await expect(
		createAgentlineOperation('billing.getBalance')(ctx, {}),
	).rejects.toThrow('returned an empty response body');
	await expect(
		createAgentlineOperation('events.poll')(ctx, {}),
	).resolves.toEqual({ ok: true, status: 200 });
});

it('ignores empty echo values, redacts short credentials, and bounds long diagnostics', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['title', ''],
		['title', ' '],
		['password', '--..'],
		['apiKey', '4850'],
	]) {
		collectEcho(value, {}, name ?? '', echoes);
	}
	expect(scrubText('Invalid credentials --.. and 4850', echoes)).toBe(
		'Invalid credentials [REDACTED] and [REDACTED]',
	);
	const start = performance.now();
	expect(scrubText('A'.repeat(80_000), echoes)).toBe('[REDACTED]');
	expect(performance.now() - start).toBeLessThan(1_000);
});

it('prefers the connection key and falls back on the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'agentline', 'default');
		const corsair = createCorsair({
			plugins: [agentline({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ credits_remaining: 5 }))
			.mockResolvedValueOnce(Response.json({ credits_remaining: 2 }));
		await corsair.agentline.api.billing.getBalance({});
		await corsair.agentline.keys.issue_new_dek();
		await corsair.agentline.keys.set_api_key('stored-mock-agentline');
		await corsair.agentline.api.billing.getBalance({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-mock-agentline']);
	} finally {
		db.cleanup();
	}
});

it('rejects a nonnumeric balance and omits a null agent filter', async () => {
	const invalid = Response.json({ balance: 'unavailable' });
	const ok = Response.json({ events: [] });
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(invalid)
		.mockResolvedValueOnce(ok);
	await expect(
		createAgentlineOperation('billing.getBalance')(ctx, {}),
	).rejects.toThrow('documented schema');
	await expect(
		createAgentlineOperation('events.poll')(ctx, { agent_id: null }),
	).resolves.toBeDefined();
	expect(
		new URL(String(fetch.mock.calls[1]?.[0])).searchParams.has('agent_id'),
	).toBe(false);
});

it('masks percent-encoded credential spaces', () => {
	const echoes: Echo[] = [];
	collectEcho('alpha beta', {}, 'password', echoes);
	expect(scrubText('Invalid key alpha%20beta', echoes)).toBe(
		'Invalid key [REDACTED]',
	);
});

it('rejects HTML for a JSON read with no narrower provider schema', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockResolvedValueOnce(
		new Response('<!doctype html><title>Error</title>'),
	);
	fetch.mockResolvedValueOnce(Response.json([{ id: 'agt_example' }]));
	const list = createAgentlineOperation('agents.list');
	await expect(list(ctx, {})).rejects.toThrow('documented schema');
	await expect(list(ctx, {})).resolves.toEqual([{ id: 'agt_example' }]);
});

it('masks credential and contact echoes in an unexpected accepted write body', async () => {
	const detail = `${key} person@example.com`;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(detail));
	const result = await createAgentlineOperation('agents.delete')(ctx, {
		agent_id: 'agt_example',
	});
	expect(result).toEqual({
		ok: true,
		status: 200,
		body: '[REDACTED] [REDACTED]',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
