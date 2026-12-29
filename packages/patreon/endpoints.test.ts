// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { call } from './client';
import { patreon, patreonEndpointSchemas } from './index';
import { lifecycle, smoke } from './smoke';

const plugin = patreon({ key: 'fixture' });
const api = createCorsair({ plugins: [plugin] }).patreon.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
// Anonymized JSON examples from https://docs.patreon.com/#apiv2-resource-endpoints
// and #manage-webhooks, with ellipses and dangling commas removed.
type Operation = keyof typeof patreonEndpointSchemas;
const fixtures = require('./responses.json') as Partial<
	Record<Operation, unknown>
>;
const campaignId = '12345';
const synthetic = {
	id: '123',
	type: 'post',
	attributes: { title: 'Update', content: null, tiers: [], published_at: null },
};
const scheduled = {
	state: 'pre_live' as const,
	scheduled_for: '2030-01-05T14:00:00Z',
	title: 'Studio',
	live_access_rule_ids: [1234],
};
const hookAttrs = {
	triggers: ['members:create' as const],
	uri: 'https://example.com/receiver',
};
const live = { id: '1235', type: 'live', attributes: { state: 'live' } };
const hook = { id: '3955', type: 'webhook', attributes: { paused: false } };
const cases: Record<
	Operation,
	{
		invoke: () => Promise<unknown>;
		path: string;
		method?: string;
		query?: Record<string, string>;
		body?: object;
		reply?: object;
		expected?: object;
	}
> = {
	'identity.get': {
		invoke: () =>
			api.identity.get({
				include: ['memberships', 'memberships.currently_entitled_tiers'],
				fields: { user: ['full_name'], tier: ['amount_cents'] },
			}),
		path: 'identity',
		query: {
			include: 'memberships,memberships.currently_entitled_tiers',
			'fields[user]': 'full_name',
			'fields[tier]': 'amount_cents',
		},
	},
	'campaigns.list': {
		invoke: () => api.campaigns.list({ count: 3, fields: {} }),
		path: 'campaigns',
		query: { 'page[count]': '3' },
	},
	'campaigns.get': {
		invoke: () => api.campaigns.get({ campaignId }),
		path: 'campaigns/12345',
		query: { 'fields[campaign]': 'name,creation_name,url,patron_count' },
	},
	'members.list': {
		invoke: () =>
			api.members.list({
				campaignId,
				cursor: 'next+/=?',
				count: 20,
				include: ['address', 'currently_entitled_tiers'],
			}),
		path: 'campaigns/12345/members',
		query: {
			'fields[member]':
				'full_name,patron_status,currently_entitled_amount_cents',
			'page[count]': '20',
			'page[cursor]': 'next+/=?',
			include: 'address,currently_entitled_tiers',
		},
	},
	'members.get': {
		invoke: () => api.members.get({ memberId: '123-456-789', fields: {} }),
		path: 'members/123-456-789',
	},
	'posts.list': {
		invoke: () => api.posts.list({ campaignId, fields: {}, cursor: 'cursor' }),
		path: 'campaigns/12345/posts',
		query: { 'page[cursor]': 'cursor' },
		reply: { data: [synthetic] },
	},
	'posts.get': {
		invoke: () => api.posts.get({ postId: '123' }),
		path: 'posts/123',
		query: { 'fields[post]': 'title,url,published_at,is_public' },
		reply: { data: synthetic },
	},
	'lives.get': {
		invoke: () => api.lives.get({ liveId: '1235', fields: {} }),
		path: 'lives/1235',
		expected: {
			data: {
				id: '1235',
				type: 'live',
				attributes: { state: 'pre_live', title: '', description: '' },
			},
		},
	},
	'lives.create': {
		invoke: () => api.lives.create(scheduled),
		path: 'lives',
		method: 'POST',
		body: { data: { type: 'live', attributes: scheduled } },
		reply: { data: live },
	},
	'lives.update': {
		invoke: () => api.lives.update({ liveId: '1235', state: 'live' }),
		path: 'lives/1235',
		method: 'PATCH',
		body: { data: live },
		reply: { data: live },
	},
	'webhooks.list': {
		invoke: () => api.webhooks.list({}),
		path: 'webhooks',
		query: {
			'fields[webhook]':
				'triggers,paused,num_consecutive_times_failed,last_attempted_at',
		},
		expected: {
			data: [
				{
					id: '2793',
					type: 'webhook',
					attributes: {
						last_attempted_at: '2018-04-01T20:09:18+00:00',
						num_consecutive_times_failed: 0,
						paused: false,
						triggers: ['members:create', 'members:delete', 'members:update'],
					},
				},
			],
		},
	},
	'webhooks.create': {
		invoke: () => api.webhooks.create({ campaignId, ...hookAttrs }),
		path: 'webhooks',
		method: 'POST',
		body: {
			data: {
				type: 'webhook',
				attributes: hookAttrs,
				relationships: {
					campaign: { data: { type: 'campaign', id: campaignId } },
				},
			},
		},
		expected: {
			data: {
				id: '3955',
				type: 'webhook',
				attributes: {
					last_attempted_at: null,
					paused: false,
					num_consecutive_times_failed: 0,
					secret: 'creation-only',
					triggers: ['members:create', 'members:update', 'members:delete'],
				},
			},
		},
	},
	'webhooks.update': {
		invoke: () => api.webhooks.update({ webhookId: '3955', paused: false }),
		path: 'webhooks/3955',
		method: 'PATCH',
		body: { data: hook },
		reply: {
			data: {
				...hook,
				attributes: {
					paused: false,
					uri: 'https://example.com/private',
					secret: 'private',
				},
			},
		},
		expected: { data: hook },
	},
	'webhooks.delete': {
		invoke: () => api.webhooks.delete({ webhookId: '3955' }),
		path: 'webhooks/3955',
		method: 'DELETE',
		expected: { status: 204 },
	},
};
for (const name of Object.keys(cases) as Operation[]) {
	const testCase = cases[name];
	it(name + ' validates its example, request, risk and response', async () => {
		const {
			invoke,
			path,
			method = 'GET',
			query = {},
			body,
			expected,
		} = testCase;
		const reply = testCase.reply ?? fixtures[name];
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				method === 'DELETE'
					? new Response(null, { status: 204 })
					: Response.json(reply),
			);
		expect(
			patreonEndpointSchemas[name].input.safeParse(docs.apiExamples[name]?.args)
				.success,
		).toBe(true);
		await expect(invoke()).resolves.toEqual(expected ?? reply);
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://www.patreon.com/api/oauth2/v2/' + path,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer fixture',
		);
		expect(new Headers(init?.headers).get('User-Agent')).toMatch(/Corsair/);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(
			method === 'GET' ? 'read' : 'destructive',
		);
	});
	it(name + ' rejects malformed success data', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ errors: [{ detail: 'private' }] }),
			);
		await expect(testCase.invoke()).rejects.toThrow('Invalid Patreon response');
	});
}
it('never returns related OAuth credentials, webhook secrets or stream keys', async () => {
	const attrs = {
		client_secret: 'private',
		uri: 'private',
		secret: 'private',
		stream_key: 'private',
		rtmp_url: 'private',
	};
	const result = patreonEndpointSchemas['webhooks.list'].output.parse({
		data: [hook],
		included: ['oauth-client', 'oauth-token', 'webhook', 'live'].map(
			(type) => ({ type, id: '1', attributes: attrs }),
		),
	});
	expect(JSON.stringify(result)).not.toContain('private');
});
it('accepts masked names, missing optional fields and null cursors', () => {
	const result = {
		data: [
			{
				type: 'member',
				id: 'abc',
				attributes: { full_name: null, pledge_cadence: '1', email: null },
			},
		],
		meta: { pagination: { cursors: { next: null } } },
	};
	expect(patreonEndpointSchemas['members.list'].output.parse(result)).toEqual(
		result,
	);
});
it('validates path IDs, receiver URLs and empty updates before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const attempt of [
		() => api.posts.get({ postId: '../identity' }),
		() => api.lives.create({ state: 'pre_live', title: 'Show' }),
		() =>
			api.webhooks.create({
				...hookAttrs,
				campaignId,
				uri: 'http://example.com',
			}),
		() => api.webhooks.create({ ...hookAttrs, campaignId, uri: 'not a URL' }),
		() => api.webhooks.update({ webhookId: '435' }),
		() => api.webhooks.list({ fields: { webhook: ['secret'] } }),
	])
		await expect(attempt()).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('checks all read-only smoke paths in temporary storage', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const reply of [
		fixtures['identity.get'],
		fixtures['campaigns.list'],
		fixtures['campaigns.get'],
		fixtures['members.list'],
		{ data: [synthetic] },
		fixtures['members.get'],
		{ data: synthetic },
		fixtures['webhooks.list'],
	])
		wire.mockResolvedValueOnce(Response.json(reply));
	await expect(smoke('saved')).resolves.toBe('user');
	expect(wire).toHaveBeenCalledTimes(8);
	for (const [, init] of wire.mock.calls) {
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer saved',
		);
	}
});
it.each([
	['12', 12000],
	[null, 9000],
] as const)(
	'preserves the retry interval for header %s',
	async (header, retryAfter) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ errors: [{ retry_after_seconds: 9, detail: 'private' }] },
					{ status: 429, headers: header ? { 'Retry-After': header } : {} },
				),
			);
		const error = await call('private', 'identity').catch(
			(error: unknown) => error,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 429, retryAfter });
		expect(JSON.stringify(error)).not.toContain('private');
	},
);
it('does not replay an ambiguous write or follow a redirect', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ details: 'private' }, { status: 503 }),
		)
		.mockResolvedValueOnce(
			new Response(null, {
				status: 307,
				headers: { location: 'https://example.org' },
			}),
		);
	await expect(api.lives.create(scheduled)).rejects.toMatchObject({
		status: 503,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	await expect(api.identity.get({})).rejects.toMatchObject({ status: 307 });
	expect(wire).toHaveBeenCalledTimes(2);
});

it('uses a fresh stored OAuth token without rotating it in live reads', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { type: 'user', id: '7' } }))
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(await smoke('fresh', true)).toBe('user');
	expect(wire).toHaveBeenCalledTimes(2);
	for (const [, init] of wire.mock.calls)
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer fresh',
		);
});

it('will not create a test subscription for a published campaign', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixtures['campaigns.list']));
	await expect(
		lifecycle('saved', false, 'https://example.com/receiver'),
	).rejects.toThrow('unpublished');
	expect(wire).toHaveBeenCalledTimes(1);
	expect(wire.mock.calls[0]?.[1]?.method).toBe('GET');
});

it.each([
	'success',
	'retained secret',
	'changed secret',
	'lost response',
	'list outage',
])('cleans up only the unique test path after %s', async (scenario) => {
	const unrelated = {
		id: '43',
		type: 'webhook',
		attributes: {
			uri: 'https://example.com/receiver',
			triggers: ['members:create'],
			paused: false,
			secret: 'unrelated',
		},
	};
	const records = [unrelated];
	const deleted: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		if (url.pathname.endsWith('/campaigns'))
			return Response.json({
				data: [
					{ id: '1', type: 'campaign', attributes: { published_at: null } },
				],
			});
		if (init?.method === 'GET') {
			if (scenario === 'list outage' && records.length > 1)
				throw new Error('List unavailable');
			if (scenario === 'retained secret' || scenario === 'changed secret')
				return Response.json({
					data: records.map((record) => ({
						...record,
						attributes: {
							...record.attributes,
							secret: scenario === 'changed secret' ? 'changed' : undefined,
						},
					})),
				});
			return Response.json({ data: records });
		}
		if (init?.method === 'POST') {
			const { data } = JSON.parse(String(init.body));
			const created = {
				id: '44',
				type: 'webhook',
				attributes: {
					...data.attributes,
					paused: false,
					secret: 'saved-test-value',
				},
			};
			records.push(created);
			if (scenario === 'lost response') throw new Error('Response lost');
			return Response.json({ data: created });
		}
		if (init?.method === 'DELETE') {
			const id = url.pathname.split('/').at(-1)!;
			deleted.push(id);
			records.splice(
				records.findIndex((record) => record.id === id),
				1,
			);
			return new Response(null, { status: 204 });
		}
		throw new Error('Unexpected test request');
	});
	const run = lifecycle('saved', true, 'https://example.com/receiver');
	if (scenario === 'changed secret')
		await expect(run).rejects.toThrow('changed the test subscription');
	else if (scenario !== 'success' && scenario !== 'retained secret')
		await expect(run).rejects.toThrow('valid response');
	else await expect(run).resolves.toBeUndefined();
	expect(deleted).toEqual(['44']);
	expect(records).toEqual([unrelated]);
});

it.each(['?', '#', '?key=value', '#section'])(
	'rejects a smoke URL with a delimiter %s before contacting Patreon',
	async (suffix) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(
			lifecycle('saved', false, 'https://example.com/receiver' + suffix),
		).rejects.toThrow(/without a query or fragment/);
		expect(wire).not.toHaveBeenCalled();
	},
);
