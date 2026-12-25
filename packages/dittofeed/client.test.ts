import { createCorsair } from 'corsair/core';
import { send, server } from './client';
import { dittofeed } from './index';

const origin = 'https://mail.example.org';
const workspaceId = '3c1034af-3006-4b22-b1dd-161e1bed513b';
const options = JSON.stringify({
	baseUrl: origin,
	workspaceId,
	key: 'long-key',
});
const id = '4b254b5a-ded1-40c4-a506-70f4dabe74e0';
const other = '9c220c4d-14f5-4bb8-ae7d-068ce5a815f7';
// Any reply body a test needs.
const json = (body: unknown, status = 200) => Response.json(body, { status });
const none = () => new Response(null, { status: 204 });

let replies: Record<string, Response> = {};
let calls: { at: string; init: RequestInit }[] = [];
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	calls = [];
	replies = {};
	mock.mockReset().mockImplementation(async (url, init) => {
		const at = `${init?.method} ${decodeURIComponent(String(url)).replace(origin, '')}`;
		calls.push({ at, init: init ?? {} });
		const reply = replies[at];
		if (!reply) throw new Error(`offline ${at}`);
		return reply;
	});
});
afterAll(() => {
	mock.mockRestore();
});
const W = `workspaceId=${workspaceId}`;
const get = (path: string) => `GET /api/admin${path}?${W}`;
const seen = () => calls.map(({ at }) => at);
const body = () => JSON.parse(String(calls.at(-1)?.init.body));
const header = (name: string) =>
	new Headers(calls.at(-1)?.init.headers).get(name);
const refused = (call: Promise<unknown>, words: string) =>
	expect(call).rejects.toThrow(`${words} Nothing was changed.`);

test.each([
	['mail.example.org', 'https://mail.example.org'],
	['https://mail.example.org/dashboard/journeys', 'https://mail.example.org'],
	['https://example.org/feed/api/', 'https://example.org/feed'],
	['http://localhost:3000/', 'http://localhost:3000'],
])('reads the address %s', (raw, clean) => {
	expect(server(raw)).toBe(clean);
});
test.each([
	'http://mail.example.org',
	'https://a:b@example.org',
	'https://example.org\\@evil.example',
	'ftp://example.org',
])('refuses the address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('names the workspace in the query of reads and in the body of changes', async () => {
	replies = {
		[get('/user-properties/')]: json({ userProperties: [] }),
		[`DELETE /api/admin/users/v2?${W}&userIds=a&userIds=b`]: none(),
		'DELETE /api/admin/user-properties/': none(),
	};
	await send(options, 'userProperties.list', {});
	expect(header('Authorization')).toBe('Bearer long-key');
	await send(options, 'users.delete', { userIds: ['a', 'b'] });
	await send(options, 'userProperties.delete', { id });
	expect(body()).toEqual({ id, workspaceId });
});

const KEYS = get('/settings/write-keys');
const key = {
	writeKeyName: 'web',
	secretId: id,
	writeKeyValue: 'w-secret',
	workspaceId,
};
test('sends events with a write key and an id of their own', async () => {
	replies = { [KEYS]: json([key]), 'POST /api/public/apps/track': none() };
	await send(options, 'events.track', {
		userId: 'u1',
		event: 'Order placed',
		messageId: undefined,
	});
	expect(header('Authorization')).toBe(
		`Basic ${Buffer.from(`${id}:w-secret`).toString('base64')}`,
	);
	expect(body()).toEqual({
		userId: 'u1',
		event: 'Order placed',
		messageId: expect.stringMatching(/^[0-9a-f-]{36}$/),
	});
	replies = { [KEYS]: json([key]), 'POST /api/public/apps/batch': none() };
	await send(options, 'events.batch', {
		batch: [
			{ type: 'track', userId: 'u1', event: 'a', messageId: 'm1' },
			{ type: 'page', userId: 'u1' },
		],
	});
	const { batch } = body();
	expect(batch[0].messageId).toBe('m1');
	expect(batch[1].messageId).toHaveLength(36);
	replies = { [KEYS]: json([key]), 'POST /api/public/apps/batch': none() };
	await send(options, 'events.batch', {
		batch: [{ type: 'group', userId: 7, groupId: 8, messageId: 9 }],
	});
	expect(body().batch).toEqual([
		{ type: 'group', userId: '7', groupId: '8', messageId: '9' },
	]);
	replies = { [KEYS]: json([key]), 'POST /api/public/apps/identify': none() };
	await send(options, 'events.identify', {
		anonymousId: 0,
		messageId: 'm',
		traits: { userId: 5 },
	});
	expect(body()).toEqual({
		anonymousId: '0',
		messageId: 'm',
		traits: { userId: 5 },
	});
});
test.each([[[]], [[{ writeKeyName: 'web' }]]])(
	'sends no event when the write keys are %j',
	async (keys) => {
		replies = { [KEYS]: json(keys) };
		await refused(
			send(options, 'events.track', { userId: 'u1', event: 'a' }),
			'the workspace has no write key. Add one with writeKeys.create.',
		);
		expect(seen()).toEqual([KEYS]);
	},
);
test('never shows a write key, and deletes nothing else by its name', async () => {
	replies = { [KEYS]: json([key]) };
	await expect(send(options, 'writeKeys.list', {})).resolves.toEqual([
		{ writeKeyName: 'web', secretId: id, workspaceId },
	]);
	replies = { [KEYS]: json([key]) };
	await refused(
		send(options, 'writeKeys.delete', { writeKeyName: 'SendGrid' }),
		'there is no write key with this name.',
	);
	replies = {
		[KEYS]: json([key]),
		'DELETE /api/admin/settings/write-keys': none(),
	};
	await send(options, 'writeKeys.delete', { writeKeyName: 'web' });
	expect(body()).toEqual({ writeKeyName: 'web', workspaceId });
});

const SEGMENTS = get('/segments/');
const everyone = { entryNode: { type: 'Everyone', id: '1' }, nodes: [] };
const manual = {
	entryNode: { type: 'Manual', id: '1', version: 1 },
	nodes: [],
};
const segments = (...rows: object[]) => json({ segments: rows });
test('refuses to add a record under a name that exists', async () => {
	replies = { [SEGMENTS]: segments({ id, name: 'Pro' }) };
	await refused(
		send(options, 'segments.create', { name: 'Pro', definition: everyone }),
		'the name is in use, see segments.list.',
	);
	replies = {
		[SEGMENTS]: segments(),
		'PUT /api/admin/segments/': json({ id, name: 'Pro' }),
	};
	await send(options, 'segments.create', { name: 'Pro', definition: everyone });
	expect(body()).toEqual({
		name: 'Pro',
		definition: everyone,
		createOnly: true,
		workspaceId,
	});
	expect(calls).toHaveLength(3);
});
test.each([[{}], [[]], [{ segments: null }]])(
	'changes nothing when the records read %j',
	async (reply) => {
		replies = { [SEGMENTS]: json(reply) };
		await refused(
			send(options, 'segments.create', { name: 'Pro', definition: everyone }),
			'the segments could not be read.',
		);
		expect(calls).toHaveLength(1);
	},
);
test('changes only records that exist, and keeps their name', async () => {
	replies = { [SEGMENTS]: segments({ id: other, name: 'Pro' }) };
	await refused(
		send(options, 'segments.update', { id, definition: everyone }),
		'there is no such record in segments.list.',
	);
	replies = {
		[SEGMENTS]: segments({ id, name: 'Pro' }),
		'PUT /api/admin/segments/': json({ id }),
	};
	await send(options, 'segments.update', {
		id,
		name: undefined,
		definition: everyone,
	});
	expect(body()).toEqual({
		id,
		name: 'Pro',
		definition: everyone,
		workspaceId,
	});
});
test('leaves the segments of subscription groups alone', async () => {
	for (const op of [
		'segments.update',
		'segments.setStatus',
		'segments.delete',
	] as const) {
		replies = {
			[SEGMENTS]: segments({ id, name: 'Pro', subscriptionGroupId: other }),
		};
		await refused(
			send(options, op, { id }),
			'this segment belongs to a subscription group.',
		);
	}
});
test('puts users only in Manual segments', async () => {
	const POST = 'POST /api/admin/segments/manual-segment/update';
	for (const definition of [everyone, undefined]) {
		replies = { [SEGMENTS]: segments({ id, definition }) };
		await refused(
			send(options, 'segments.addUsers', { segmentId: id, userIds: ['a'] }),
			'the segment is not a Manual one.',
		);
	}
	for (const [op, append] of [
		['segments.addUsers', true],
		['segments.replaceUsers', false],
	] as const) {
		replies = {
			[SEGMENTS]: segments({ id, definition: manual }),
			[POST]: none(),
		};
		await send(options, op, { segmentId: id, userIds: ['a'] });
		expect(body()).toEqual({
			segmentId: id,
			userIds: ['a'],
			append,
			workspaceId,
		});
	}
});
test('uploads a file with its settings in the headers', async () => {
	const file = {
		base64: 'aWQKYQ==',
		filename: 'a.csv',
		contentType: 'text/csv',
	};
	replies = {
		[SEGMENTS]: segments({ id, definition: manual }),
		'POST /api/admin/segments/upload-csv': none(),
	};
	await send(options, 'segments.importUsers', {
		segmentId: id,
		file,
		keep: false,
	});
	expect(header('df-workspace-id')).toBe(workspaceId);
	expect(header('df-segment-id')).toBe(id);
	expect(header('df-manual-segment-append')).toBe('false');
	const form = calls.at(-1)?.init.body as FormData;
	expect([...form.keys()]).toEqual(['file']);
	replies = {
		[get('/subscription-groups/')]: json([{ id }]),
		'POST /api/admin/subscription-groups/upload-csv': none(),
	};
	await send(options, 'subscriptionGroups.importUsers', {
		subscriptionGroupId: id,
		file,
	});
	expect(header('df-subscription-group-id')).toBe(id);
});

const GROUPS = get('/subscription-groups/');
test('checks subscription groups before it writes to anyone', async () => {
	const missing = 'there is no such group in subscriptionGroups.list.';
	const users = [{ id: 'u1' }];
	const groups = () => ({ [GROUPS]: json([{ id }]) });
	replies = groups();
	await refused(
		send(options, 'templates.send', {
			templateId: other,
			channel: 'Email',
			users,
			subscriptionGroupId: other,
		}),
		missing,
	);
	replies = groups();
	await refused(
		send(options, 'subscriptionGroups.setSubscriptions', {
			userUpdates: [{ userId: 'u1', changes: { [id]: true, [other]: true } }],
		}),
		missing,
	);
	replies = {
		'POST /api/admin/content/templates/batch-send': json({ results: [] }),
	};
	await send(options, 'templates.send', {
		templateId: other,
		channel: 'Email',
		users,
		ignoreSubscriptions: true,
	});
	expect(body()).toEqual({
		templateId: other,
		channel: 'Email',
		users,
		workspaceId,
	});
});

const CASTS = get('/broadcasts/');
const cast = {
	id,
	version: 'V2',
	status: 'Draft',
	segmentId: other,
	messageTemplateId: other,
	subscriptionGroupId: other,
	config: { type: 'V2' },
};
const START = 'POST /api/admin/broadcasts/start';
const start = (row: object, args = {}) => {
	replies = {
		[CASTS]: json([{ ...cast, ...row }]),
		[START]: json({ message: 'ok' }),
	};
	return send(options, 'broadcasts.start', { broadcastId: id, ...args });
};
test('starts a broadcast that is ready', async () => {
	await start({});
	expect(body()).toEqual({ broadcastId: id, workspaceId });
	await start({ segmentId: null }, { everyone: true });
	expect(body()).toEqual({ broadcastId: id, workspaceId });
	await start({
		scheduledAt: '2027-01-15 09:00',
		config: { type: 'V2', defaultTimezone: 'Europe/Paris' },
	});
	expect(calls).toHaveLength(6);
});
test.each([
	[{ status: 'Running' }, {}, 'the broadcast has to be Draft.'],
	[{ status: undefined }, {}, 'the broadcast has to be Draft.'],
	[{ version: 'V1' }, {}, 'this is a broadcast of the old kind.'],
	[{ id: other }, {}, 'there is no such record in broadcasts.list.'],
	[
		{ messageTemplateId: null },
		{},
		'give the broadcast a template and a subscription group first.',
	],
	[
		{ subscriptionGroupId: null },
		{},
		'give the broadcast a template and a subscription group first.',
	],
	[{ segmentId: null }, {}, 'Set everyone to true if that is meant.'],
	[
		{ segmentId: null },
		{ everyone: false },
		'Set everyone to true if that is meant.',
	],
	[
		{},
		{ everyone: true },
		'the broadcast has a segment, so leave out everyone.',
	],
	[
		{ scheduledAt: '2027-01-15 09:00' },
		{},
		'scheduledAt needs a defaultTimezone in config, or nothing is sent.',
	],
])(
	'does not start a broadcast that reads %j with %j',
	async (row, args, words) => {
		await refused(start(row, args), words);
		expect(seen()).toEqual([CASTS]);
	},
);
test.each([
	['broadcasts.pause', 'Draft', 'Running'],
	['broadcasts.resume', 'Running', 'Paused'],
	['broadcasts.cancel', 'Draft', 'Running'],
	['broadcasts.cancel', 'Cancelled', 'Scheduled'],
	['broadcasts.update', 'Running', 'Draft'],
] as const)('%s: not while %s, but while %s', async (op, wrong, right) => {
	const args =
		op === 'broadcasts.update' ? { id, name: 'b' } : { broadcastId: id };
	replies = { [CASTS]: json([{ ...cast, status: wrong }]) };
	await expect(send(options, op, args)).rejects.toThrow(
		'the broadcast has to be',
	);
	expect(calls).toHaveLength(1);
	const at =
		op === 'broadcasts.update'
			? 'PUT /api/admin/broadcasts/v2'
			: `POST /api/admin/${op.replace('.', '/')}`;
	replies = {
		[CASTS]: json([{ ...cast, status: right }]),
		[at]: json({ message: 'ok' }),
	};
	await send(options, op, args);
	expect(body()).toEqual({ ...args, workspaceId });
});

const request = {
	url: 'https://hooks.example.org/T1/s3cret?k=1',
	method: 'POST',
	headers: { 'X-Key': 's3cret' },
	data: { a: 1 },
};
const hidden = {
	...request,
	url: 'https://hooks.example.org/[set]',
	headers: { 'X-Key': '[set]' },
};
const hook = { type: 'Webhook', to: 'u1', request, response: { status: 200 } };
test('hides what a webhook was called with', async () => {
	replies = {
		[get('/deliveries/')]: json({
			items: [{ status: 'DFInternalMessageSent', variant: hook }],
		}),
	};
	await expect(send(options, 'deliveries.list', {})).resolves.toEqual({
		items: [
			{
				status: 'DFInternalMessageSent',
				variant: { ...hook, request: hidden },
			},
		],
	});
	replies = {
		'POST /api/admin/content/templates/test': json({
			type: 'Ok',
			value: { type: 'MessageSent', variant: hook },
		}),
	};
	expect(
		JSON.stringify(
			await send(options, 'templates.sendTest', {
				templateId: id,
				channel: 'Webhook',
				userProperties: {},
			}),
		),
	).not.toContain('s3cret');
	const events = [
		{
			event: 'DFInternalMessageSent',
			traits: JSON.stringify({ variant: hook }),
		},
		{ event: 'DFInternalMessageSent', traits: '{"request": s3cret' },
		{ event: 'Mine', traits: '{"request":"kept"}' },
	];
	replies = { [get('/events/')]: json({ events, count: 3 }) };
	await expect(send(options, 'events.list', {})).resolves.toEqual({
		count: 3,
		events: [
			{
				event: 'DFInternalMessageSent',
				traits: JSON.stringify({ variant: { ...hook, request: hidden } }),
			},
			{ event: 'DFInternalMessageSent', traits: null },
			events[2],
		],
	});
	replies = { [get('/events/')]: json({ events: {}, count: 3 }) };
	await expect(send(options, 'events.list', {})).rejects.toThrow(
		'the answer has no list of events',
	);
});
test('keeps webhooks out of the file of messages', async () => {
	const file = () =>
		new Response('a,b', { headers: { 'Content-Type': 'text/csv' } });
	replies = {
		[`GET /api/admin/deliveries/download?${W}&channels=Email&channels=MobilePush&channels=Sms`]:
			file(),
	};
	await expect(send(options, 'deliveries.export', {})).resolves.toBeDefined();
	replies = {
		[`GET /api/admin/deliveries/download?${W}&channels=Sms`]: file(),
	};
	await expect(
		send(options, 'deliveries.export', { channels: ['Sms'] }),
	).resolves.toBeDefined();
});

test('writes nested filters the way the server reads them', async () => {
	const path = `GET /api/admin/deliveries/count?${W}&triggeringProperties[0][key]=total&triggeringProperties[0][value]=1`;
	replies = { [path]: json({ count: 1 }) };
	await expect(
		send(options, 'deliveries.count', {
			triggeringProperties: [{ key: 'total', value: 1 }],
		}),
	).resolves.toEqual({ count: 1 });
	const chart = `GET /api/admin/analysis/summary?${W}&filters[channel]=Email&filters[templateIds][0]=${id}&startDate=a&endDate=b`;
	replies = { [chart]: json({ summary: {} }) };
	await send(options, 'analysis.getSummary', {
		startDate: 'a',
		endDate: 'b',
		filters: { channel: 'Email', templateIds: [id] },
	});
	expect(seen()).toEqual([path, chart]);
});

test.each([
	[json({ message: 'API key not valid' }, 401), 'the API key was not accepted'],
	[
		json({}, 401),
		'the API key was not accepted, or it belongs to another workspace',
	],
	[
		json({ message: 'Workflow execution failed: private' }, 500),
		'USE_GLOBAL_COMPUTED_PROPERTIES=true',
	],
	[new Response('private', { status: 502 }), 'the server had a fault'],
])('explains a refusal: %#', async (reply, words) => {
	replies = { [get('/journeys/')]: reply };
	const error = await send(options, 'journeys.list', {}).catch(
		(e: Error) => e.message,
	);
	expect(error).toContain(words);
	expect(error).not.toMatch(/long-key|private/);
});

test('refuses unclear input before any call', async () => {
	const { api } = createCorsair({
		plugins: [
			dittofeed({
				baseUrl: origin,
				workspaceId,
				key: 'long-key',
				permissions: { mode: 'open' },
			}),
		],
	}).dittofeed;
	const users = [{ id: 'u1' }];
	const wrong = [
		() => api.events.track({ event: 'a' }),
		() => api.events.track({ userId: 'u1', anonymousId: 'v1', event: 'a' }),
		() => api.events.track({ userId: 'u1', event: 'DFSubscriptionChange' }),
		() => api.events.batch({ batch: [] }),
		() =>
			api.events.batch({
				batch: [{ type: 'track', userId: 'u1', event: 'DFSubscriptionChange' }],
			}),
		() => api.users.delete({ userIds: [] }),
		() => api.segments.update({ id }),
		() => api.segments.addUsers({ segmentId: id, userIds: [] }),
		() => api.templates.send({ templateId: id, channel: 'Email', users }),
		() =>
			api.templates.send({
				templateId: id,
				channel: 'Email',
				users,
				ignoreSubscriptions: false,
			}),
		() =>
			api.templates.send({
				templateId: id,
				channel: 'Email',
				users,
				subscriptionGroupId: other,
				ignoreSubscriptions: true,
			}),
		() => api.broadcasts.create({ name: 'a' } as never),
		() =>
			api.broadcasts.create({
				name: 'a',
				subscriptionGroupId: id,
				scheduledAt: 'tomorrow',
			}),
	];
	for (const call of wrong) await expect(call()).rejects.toThrow();
	expect(seen()).toEqual([]);
});
