import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { novu, novuEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	// What the vendor sends, where the reply leaves a credential out.
	raw?: unknown;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture', baseUrl: 'https://api.novu.co/v1' };
const plugin = novu({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.novu.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.raw ?? t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe('ApiKey fixture');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
const first = wire.find((t) => t.id === 'subscribers.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ statusCode: 429, message: 'private', code: 'slow_down' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_base_url: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it.each([
	[
		'https://dashboard.novu.co/env/dev_env_x/workflows?tab=1#top',
		'https://api.novu.co',
	],
	['eu.dashboard.novu.co', 'https://eu.api.novu.co'],
	['https://eu.api.novu.co/v2/', 'https://eu.api.novu.co'],
	['https://notify.example.org/novu/v1', 'https://notify.example.org/novu'],
	['http://localhost:3000', 'http://localhost:3000'],
])('reads the API address from %s', async (baseUrl, origin) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ data: [], next: null, previous: null }),
	);
	await createCorsair({
		plugins: [novu({ key: 'fixture', baseUrl })],
	}).novu.api.subscribers.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(origin + '/v2/subscribers');
});
it.each([
	'http://notify.example.org',
	'https://user:pass@notify.example.org',
	'https://notify.example.org\\@evil.example',
	'ftp://x.example',
])('refuses %s before anything is sent', async (baseUrl) => {
	const mock = intercept();
	await expect(
		createCorsair({
			plugins: [novu({ key: 'fixture', baseUrl })],
		}).novu.api.subscribers.list({}),
	).rejects.toThrow('Invalid Novu API address');
	expect(mock).not.toHaveBeenCalled();
});
it('leaves nested credentials out of messages, previews, integrations and endpoints', async () => {
	const channels = [
		{ providerId: 'fcm', credentials: { deviceTokens: ['private'] } },
	];
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({
				data: [{ _id: 'm1', subscriber: { subscriberId: 's1', channels } }],
				page: 0,
				pageSize: 10,
				hasMore: false,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{
						_id: 'i1',
						providerId: 'sendgrid',
						credentials: { apiKey: 'private' },
						configurations: { inboundWebhookSigningKey: 'private' },
					},
				],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: {
					identifier: 'e1',
					endpoint: {
						url: 'private',
						headers: { Authorization: 'private' },
						routingKey: 'private',
					},
				},
			}),
		);
	for (const [id, args] of [
		['messages.list', {}],
		['integrations.list', {}],
		['channelEndpoints.get', { identifier: 'e1' }],
	] as const)
		expect(JSON.stringify(await call(id, args))).not.toContain('private');
});
it("refuses to send a workflow's data to another bridge", async () => {
	const mock = intercept();
	await expect(
		call('events.trigger', {
			body: { name: 'w', to: ['s'], bridgeUrl: 'https://example.org' },
		}),
	).rejects.toThrow('Invalid Novu');
	await expect(
		call('events.triggerMany', {
			body: {
				events: [{ name: 'w', to: ['s'], bridgeUrl: 'https://example.org' }],
			},
		}),
	).rejects.toThrow('Invalid Novu');
	await expect(
		call('contexts.create', {
			body: { type: 't', id: 'i', bridgeUrl: 'https://example.org' },
		}),
	).rejects.toThrow('Invalid Novu');
	expect(mock).not.toHaveBeenCalled();
});

it('publishes one named workflow, and never reads an empty list as everything', async () => {
	const mock = intercept();
	const target = { targetEnvironmentId: 'e1' };
	for (const resources of [[], [{ resourceType: 'REGULAR', resourceId: 'x' }]])
		await expect(
			call('environments.publish', {
				...target,
				body: { dryRun: false, resources },
			}),
		).rejects.toThrow('Invalid Novu');
	for (const filter of [
		{ data: '' },
		{ data: '{}' },
		{ data: '{"orderId":[]}' },
		{ data: '{"orderId":{}}' },
		{ data: '{"a":"1","orderId":{"or":[]}}' },
		{ data: '[1]' },
		{ contextKeys: [] },
		{ tags: [] },
	])
		for (const id of [
			'inbox.removeAll',
			'inbox.archiveAll',
			'inbox.markAllRead',
		] as const)
			await expect(
				call(id, { subscriberId: 's1', body: filter }),
			).rejects.toThrow('Invalid Novu');
	for (const body of [{}, { name: 'News' }])
		await expect(
			call('topics.subscribe', { topicKey: 't', body }),
		).rejects.toThrow('Give');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		Response.json(wire.find((t) => t.id === 'environments.publish')!.response),
	);
	const body = {
		dryRun: false,
		resources: [{ resourceType: 'workflow', resourceId: 'order-shipped' }],
	};
	await call('environments.publish', { ...target, body });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(body);
});
it('changes every kind of destination that can be created', async () => {
	const mock = intercept();
	const sample = wire.find((t) => t.id === 'channelEndpoints.update')!;
	mock.mockImplementation(async () =>
		Response.json(sample.raw ?? sample.response),
	);
	const kinds = [
		{ channelId: 'C1' },
		{ userId: 'U1' },
		{ url: 'https://example.org/hook' },
		{ phoneNumber: '+15550100' },
		{ teamId: 't1', channelId: 'c1' },
		{ chatId: '456' },
		{ roomId: 'r1' },
		{ personEmail: 'sam@example.org' },
		{ routingKey: 'a'.repeat(32), region: 'us' },
		{ apiKey: '9f8b7c6d-5e4f-4a2b-9c0d-9e8f7a6b5c4d', region: 'eu' },
		{
			url: 'https://example.org/tool',
			method: 'PUT',
			headers: { 'X-Team': 'a' },
		},
	];
	for (const endpoint of kinds)
		await call('channelEndpoints.update', {
			identifier: 'e1',
			body: { endpoint },
		});
	expect(
		mock.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).endpoint),
	).toEqual(kinds);
	await expect(
		call('channelEndpoints.update', {
			identifier: 'e1',
			body: { endpoint: { chat: '456' } },
		}),
	).rejects.toThrow('Invalid Novu');
});
it('asks whether a replaced workflow stays on', async () => {
	const mock = intercept();
	const sample = wire.find((t) => t.id === 'workflows.replace')!;
	const { active: _, ...body } = sample.args.body as { active: boolean };
	await expect(
		call('workflows.replace', { ...sample.args, body }),
	).rejects.toThrow('active');
	expect(mock).not.toHaveBeenCalled();
});
it('reads request logs and platform replies the way the server sends them', async () => {
	const mock = intercept();
	const log = wire.find((t) => t.id === 'requestLogs.list')!.response as {
		data: object[];
	};
	mock.mockResolvedValueOnce(
		Response.json({
			...log,
			data: [{ ...log.data[0], transactionId: 'tx-1' }],
		}),
	);
	expect(await call('requestLogs.list', {})).toMatchObject({
		data: [{ transactionId: 'tx-1' }],
	});
	const sample = wire.find((t) => t.id === 'agents.callPlatform')!;
	for (const body of [['a'], 'ok', null, { ok: true }]) {
		mock.mockResolvedValueOnce(
			Response.json({
				data: { ...(sample.response as { data: object }).data, body },
			}),
		);
		expect(await call('agents.callPlatform', sample.args)).toMatchObject({
			data: { body },
		});
	}
});
it('returns null for a topic subscription that is not there', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await call('topics.getSubscription', { topicKey: 't', identifier: 'i' }),
	).toBeNull();
});
it('keeps device tokens out of the step log, and the reason in it', async () => {
	const mock = intercept();
	const run = wire.find((t) => t.id === 'activity.get')!.response as {
		data: { jobs: object[] };
	};
	mock.mockResolvedValueOnce(
		Response.json({
			data: {
				...run.data,
				jobs: [
					{
						...run.data.jobs[0],
						executionDetails: [
							{
								raw: JSON.stringify({
									deviceToken: 'secret"token',
									providerError: 'Unregistered',
								}),
							},
						],
					},
				],
			},
		}),
	);
	const said = JSON.stringify(
		await call('activity.get', { notificationId: 'n1' }),
	);
	expect(said).not.toMatch(/secret/);
	expect(said).toContain('Unregistered');
});
it('takes provider overrides such as fcm', async () => {
	const mock = intercept();
	const sample = wire.find((t) => t.id === 'events.trigger')!;
	mock.mockResolvedValueOnce(Response.json(sample.response));
	const overrides = { fcm: { data: { key: 'value' } } };
	await call('events.trigger', {
		body: { ...(sample.args.body as object), overrides },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).overrides).toEqual(
		overrides,
	);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'subscribers.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: 'Unauthorized',
				statusCode: 401,
				path: '/v2/subscribers',
				message: 'API Key not found',
			},
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			!schemas[t.id].output.safeParse([[]]).success &&
			![
				'subscribers.removeCredentials',
				'inbox.markSeen',
				'inbox.markAllRead',
				'inbox.archiveAll',
				'inbox.archiveRead',
				'inbox.remove',
				'inbox.removeAll',
				'messages.removeByTransaction',
				'workflows.remove',
				'layouts.remove',
				'translations.remove',
				'translations.removeGroup',
				'environments.remove',
				'variables.remove',
				'contexts.remove',
				'connections.remove',
				'channelEndpoints.remove',
				'domains.remove',
				'domainRoutes.remove',
				'agents.remove',
				'agents.removeIntegration',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: an empty one or a record is a finished change. 0, false or a sentence is not.
	for (const t of writes.filter((t) =>
		[
			'subscribers.removeCredentials',
			'inbox.markSeen',
			'inbox.markAllRead',
			'inbox.archiveAll',
			'inbox.archiveRead',
			'inbox.remove',
			'inbox.removeAll',
			'messages.removeByTransaction',
			'workflows.remove',
			'layouts.remove',
			'translations.remove',
			'translations.removeGroup',
			'environments.remove',
			'variables.remove',
			'contexts.remove',
			'connections.remove',
			'channelEndpoints.remove',
			'domains.remove',
			'domainRoutes.remove',
			'agents.remove',
			'agents.removeIntegration',
		].includes(t.id),
	)) {
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
		for (const body of ['0', 'false', '"Failed"'])
			await expect(reply(t, body)).rejects.toThrow(
				'Check the outcome before retrying',
			);
	}
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'subscribers.removeCredentials')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			if (!name || !(name in t.args)) continue;
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(20);
	expect(mock).not.toHaveBeenCalled();
});
it("never names the customer's own keys in an error", async () => {
	// The fixtures mix records and lists, so each is walked as a tree.
	const spoil = (node: unknown, at: string[] = []): object[][] =>
		node && typeof node === 'object'
			? [
					[{ at }],
					...Object.entries(node).flatMap(([key, item]) =>
						spoil(item, [...at, key]),
					),
				]
			: [];
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [spot] of spoil(t.args)) {
			const args = structuredClone(t.args);
			const { at } = spot as { at: string[] };
			let node: object = args;
			for (const key of at) node = Reflect.get(node, key);
			// No JSON value, so an open field refuses it as well.
			Reflect.set(node, 'alice@example.org', Symbol('bad'));
			checked++;
			const said = await call(t.id, args).then(
				() => '',
				(err: Error) => err.message,
			);
			expect(said).not.toContain('alice');
		}
	expect(checked).toBeGreaterThan(wire.length);
	mock.mockRestore();
});
