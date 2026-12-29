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

let replies: Record<string, Response | (() => Response)> = {};
let calls: { at: string; init: RequestInit }[] = [];
const mock = jest.spyOn(globalThis, 'fetch');
// Whatever fetch was given.
const at = (url: unknown, init?: RequestInit) =>
	`${init?.method} ${decodeURIComponent(String(url)).replace(origin, '')}`;
const plain = () =>
	mock.mockImplementation(async (url, init) => {
		calls.push({ at: at(url, init), init: init ?? {} });
		const reply = replies[at(url, init)];
		if (!reply) throw new Error(`offline ${at(url, init)}`);
		return typeof reply === 'function' ? reply() : reply;
	});
beforeEach(() => {
	calls = [];
	replies = {};
	mock.mockReset();
	plain();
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
// A reply of any operation.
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
const begun = () => seen().includes(START);
const start = (
	row: object,
	args = {},
	later: object = { status: 'Running' },
) => {
	calls = [];
	replies = {
		[CASTS]: () => json([{ ...cast, ...row, ...(begun() ? later : {}) }]),
		[GROUPS]: json([{ id: other }]),
		[START]: json({ message: 'ok' }),
	};
	return send(options, 'broadcasts.start', { broadcastId: id, ...args });
};
test('starts a broadcast that is ready', async () => {
	for (const [row, args] of [
		[{}, {}],
		[{ segmentId: null }, { everyone: true }],
		[
			{
				scheduledAt: '2099-01-15 09:00',
				config: { type: 'V2', defaultTimezone: 'Europe/Paris' },
			},
			{},
		],
	]) {
		await expect(start(row!, args)).resolves.toEqual({ message: 'ok' });
		expect(seen()).toEqual([CASTS, GROUPS, START, CASTS]);
		expect(JSON.parse(String(calls[2]?.init.body))).toEqual({
			broadcastId: id,
			workspaceId,
		});
	}
});
test('waits until a started broadcast shows it, and says when it does not', async () => {
	jest.useFakeTimers();
	try {
		await expect(start({})).resolves.toEqual({ message: 'ok' });
		expect(jest.getTimerCount()).toBe(0);
		let looks = 0;
		const slow = start({});
		replies[CASTS] = () =>
			json([
				{ ...cast, status: begun() && ++looks > 3 ? 'Scheduled' : 'Draft' },
			]);
		await jest.advanceTimersByTimeAsync(20_000);
		await expect(slow).resolves.toEqual({ message: 'ok' });
		expect(looks).toBe(4);
		const never = start({}, {}, {});
		await jest.advanceTimersByTimeAsync(20_000);
		await expect(never).resolves.toEqual({
			message: expect.stringContaining('does not show it yet'),
		});
		expect(seen().filter((at) => at === START)).toHaveLength(1);
		// A number is no proof either.
		const odd = start({}, {}, {});
		replies[START] = json({ message: 1 });
		await jest.advanceTimersByTimeAsync(20_000);
		await expect(odd).resolves.toEqual({
			message: expect.stringContaining('does not show it yet'),
		});
		// One look that hangs does not hold the answer up.
		const hangs = start({});
		mock.mockImplementation(async (url, init) => {
			if (at(url, init) === CASTS && begun())
				return new Promise<Response>(() => {});
			calls.push({ at: at(url, init), init: init ?? {} });
			const reply = replies[at(url, init)]!;
			return typeof reply === 'function' ? reply() : reply;
		});
		await jest.advanceTimersByTimeAsync(10_000);
		await expect(hangs).resolves.toEqual({
			message: expect.stringContaining('does not show it yet'),
		});
		plain();
		// The start is done, so a look that fails afterwards is no failed start.
		const lost = start({});
		replies[CASTS] = () => json(begun() ? { error: 'x' } : [cast]);
		await jest.advanceTimersByTimeAsync(20_000);
		await expect(lost).resolves.toEqual({
			message: expect.stringContaining('was started'),
		});
	} finally {
		jest.useRealTimers();
	}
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
		{ scheduledAt: '2099-01-15 09:00' },
		{},
		'scheduledAt needs a defaultTimezone in config that exists, or nothing is sent.',
	],
	[
		{
			scheduledAt: '2099-01-15 09:00',
			config: { defaultTimezone: 'Europe/Pariss' },
		},
		{},
		'scheduledAt needs a defaultTimezone in config that exists, or nothing is sent.',
	],
	[
		{
			scheduledAt: '2099-01-15 09:00',
			config: { defaultTimezone: 'Europe/Paris', useIndividualTimezone: true },
		},
		{},
		'Take useIndividualTimezone out of config.',
	],
	[
		{
			scheduledAt: '2020-01-15T09:00',
			config: { defaultTimezone: 'Europe/Paris' },
		},
		{},
		'Set a later time, or null to send it now.',
	],
	[
		{ subscriptionGroupId: id },
		{},
		'there is no such group in subscriptionGroups.list.',
	],
])(
	'does not start a broadcast that reads %j with %j',
	async (row, args, words) => {
		await refused(start(row, args), words);
		expect(seen()).not.toContain(START);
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
		[GROUPS]: json([{ id: other }]),
		[at]: json({ message: 'ok' }),
	};
	await send(options, op, args);
	expect(body()).toEqual({ ...args, workspaceId });
});

const WIDE = ['Scheduled', 'Running', 'Paused', 'SomethingNew'];
test('deletes no segment a waiting broadcast would do without', async () => {
	const DELETE = `DELETE /api/admin/segments/v2?${W}&id=${id}`;
	const ready = (row: object) => {
		calls = [];
		replies = {
			[SEGMENTS]: segments({ id, name: 'Pro' }),
			[CASTS]: json([{ ...cast, segmentId: id, ...row }]),
			[DELETE]: none(),
		};
		return send(options, 'segments.delete', { id });
	};
	for (const status of WIDE) {
		await expect(ready({ status })).rejects.toThrow(
			/still uses it and would go to everyone without it\. Cancel it first\. Nothing was changed/,
		);
		expect(seen()).toEqual([SEGMENTS, CASTS]);
	}
	for (const row of [
		{ status: 'Draft' },
		{ status: 'Cancelled' },
		{ status: 'Running', segmentId: other },
	]) {
		await ready(row);
		expect(seen()).toEqual([SEGMENTS, CASTS, DELETE]);
	}
});
test('checks large conditions at once', async () => {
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
	const and = (one: string, children: string[]) => ({
		type: 'And' as const,
		id: one,
		children,
	});
	const leaf = (one: string) => ({
		type: 'Trait' as const,
		id: one,
		path: 'plan',
		operator: { type: 'Exists' as const },
	});
	const rows = Array.from({ length: 60 }, (_, i) => i);
	// Each row shares the next one, so there are 2 ** 60 ways down.
	const shared = {
		entryNode: and('1', ['a0', 'b0']),
		nodes: rows.flatMap((i) =>
			['a', 'b'].map((side) =>
				i < 59 ? and(side + i, [`a${i + 1}`, `b${i + 1}`]) : leaf(side + i),
			),
		),
	};
	const deep = {
		entryNode: and('1', ['n0']),
		nodes: Array.from({ length: 6000 }, (_, i) =>
			i < 5999 ? and(`n${i}`, [`n${i + 1}`]) : leaf(`n${i}`),
		),
	};
	for (const definition of [shared, deep]) {
		replies = { [SEGMENTS]: json({ segments: [] }) };
		// Past the check, the first call is the look for the name.
		await api.segments.create({ name: 'a', definition }).catch(() => undefined);
		expect(seen()).toContain(SEGMENTS);
		calls = [];
	}
});
test('asks before a paused broadcast goes on to everyone', async () => {
	const RESUME = 'POST /api/admin/broadcasts/resume';
	const resume = (row: object, args = {}) => {
		calls = [];
		replies = {
			[CASTS]: json([{ ...cast, status: 'Paused', ...row }]),
			[GROUPS]: json([{ id: other }]),
			[RESUME]: json({ message: 'ok' }),
		};
		return send(options, 'broadcasts.resume', { broadcastId: id, ...args });
	};
	await refused(
		resume({ segmentId: null }),
		'Set everyone to true if that is meant.',
	);
	await refused(
		resume({ subscriptionGroupId: id }),
		'there is no such group in subscriptionGroups.list.',
	);
	expect(seen()).not.toContain(RESUME);
	await resume({ segmentId: null }, { everyone: true });
	expect(body()).toEqual({ broadcastId: id, workspaceId });
});

const JOURNEYS = get('/journeys/');
const letter = (subscriptionGroupId?: string) => ({
	entryNode: {},
	nodes: [
		{ id: 'wait', type: 'DelayNode' },
		{ id: 'thanks', type: 'MessageNode', subscriptionGroupId },
	],
});
const journeys = (...rows: object[]) => json({ journeys: rows });
test('deletes no subscription group a live journey or a waiting broadcast needs', async () => {
	const DELETE = 'DELETE /api/admin/subscription-groups/';
	const ready = (journey: object, row: object = {}) => {
		calls = [];
		replies = {
			[GROUPS]: json([{ id }]),
			[CASTS]: json([{ ...cast, ...row }]),
			[JOURNEYS]: journeys({
				id: other,
				status: 'NotStarted',
				definition: letter(id),
				...journey,
			}),
			[DELETE]: none(),
		};
		return send(options, 'subscriptionGroups.delete', { id });
	};
	for (const status of ['Running', 'Paused'])
		await expect(ready({ status })).rejects.toThrow(
			'would write to people who unsubscribed without it',
		);
	await expect(ready({ status: 'Running', definition: null })).rejects.toThrow(
		'the steps of the journey could not be read',
	);
	for (const status of WIDE)
		await expect(
			ready({}, { status, subscriptionGroupId: id }),
		).rejects.toThrow('would go to people who unsubscribed without it');
	expect(seen()).not.toContain(DELETE);
	await ready({});
	await ready({ status: 'Running', definition: letter(other) });
	await ready({
		status: 'Broadcast',
		definition: letter(id),
		createdAt: Date.now() - 2 * 3_600_000,
	});
	expect(seen()).toContain(DELETE);
	for (const createdAt of [Date.now(), undefined])
		await expect(
			ready({ status: 'Broadcast', definition: letter(id), createdAt }),
		).rejects.toThrow('may still be going out');
	expect(seen()).not.toContain(DELETE);
});
test('starts a journey that writes past the subscriptions only when that is said', async () => {
	const PUT = 'PUT /api/admin/journeys/';
	const change = (
		row: object,
		args: object,
		op: 'journeys.setStatus' | 'journeys.update' = 'journeys.setStatus',
	) => {
		calls = [];
		replies = {
			[JOURNEYS]: journeys({ id, status: 'NotStarted', ...row }),
			[GROUPS]: json([{ id: other }]),
			[PUT]: json({ id }),
		};
		return send(options, op, { id, ...args });
	};
	const on = { status: 'Running' };
	await expect(change({ definition: letter() }, on)).rejects.toThrow(
		'the steps thanks have no subscriptionGroupId, so they also write to people who unsubscribed',
	);
	await expect(
		change({ definition: letter() }, { ...on, ignoreSubscriptions: false }),
	).rejects.toThrow('Nothing was changed');
	await expect(change({ definition: letter(id) }, on)).rejects.toThrow(
		'there is no such group',
	);
	await expect(change({}, on)).rejects.toThrow('could not be read');
	await expect(
		change(
			{ ...on, definition: letter(other) },
			{ definition: letter() },
			'journeys.update',
		),
	).rejects.toThrow('have no subscriptionGroupId');
	expect(seen()).not.toContain(PUT);
	await change({ definition: letter() }, { ...on, ignoreSubscriptions: true });
	expect(body()).toEqual({ id, status: 'Running', workspaceId });
	await change({ definition: letter(other) }, on);
	expect(body()).toEqual({ id, status: 'Running', workspaceId });
	await change({ ...on, definition: letter() }, { status: 'Paused' });
	await change(
		{ ...on, definition: letter() },
		{ name: 'b' },
		'journeys.update',
	);
	await change(
		{ definition: letter() },
		{ definition: letter() },
		'journeys.update',
	);
	expect(seen()).toEqual([JOURNEYS, PUT]);
});
test('counts nobody for a subscription group that does not exist', async () => {
	for (const [op, path, reply] of [
		['users.list', '/users/', { users: [] }],
		['users.count', '/users/count', { userCount: 0 }],
	] as const) {
		const POST = `POST /api/admin${path}`;
		replies = { [GROUPS]: json([{ id }]), [POST]: json(reply) };
		await refused(
			send(options, op, { subscriptionGroupFilter: [id, other] }),
			'there is no such group in subscriptionGroups.list.',
		);
		expect(seen()).not.toContain(POST);
		replies = { [GROUPS]: json([{ id }]), [POST]: json(reply) };
		await expect(
			send(options, op, { subscriptionGroupFilter: [id] }),
		).resolves.toEqual(reply);
	}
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
	const trait = (one: string) => ({
		type: 'Trait' as const,
		id: one,
		path: one,
		operator: { type: 'Exists' as const },
	});
	const both = (children: string[], ...nodes: string[]) => ({
		entryNode: { type: 'And' as const, id: '1', children },
		nodes: nodes.map(trait),
	});
	const group = (one: string, children: string[]) => ({
		type: 'And' as const,
		id: one,
		children,
	});
	const loop = {
		entryNode: group('1', ['a']),
		nodes: [group('a', ['b']), group('b', ['a'])],
	};
	const apart = {
		entryNode: group('1', ['c']),
		nodes: [trait('c'), group('a', ['b']), group('b', ['a'])],
	};
	const mail = {
		type: 'Email' as const,
		from: 'a@example.org',
		subject: 'a',
		body: 'a',
	};
	const now = {
		broadcastName: 'a',
		subscriptionGroupId: id,
		messageTemplateDefinition: mail,
		segmentDefinition: both(['a', 'b'], 'a', 'b'),
	};
	const all = { entryNode: { type: 'Everyone' as const, id: '1' }, nodes: [] };
	const config = { type: 'V2' as const, message: { type: 'Email' as const } };
	const cast = (more: object) => () =>
		api.broadcasts.create({
			name: 'a',
			subscriptionGroupId: id,
			config: { ...config, ...more },
		});
	const wrong = [
		...[
			both(['a', 'typo'], 'a'),
			both([]),
			both(['a'], 'a', 'b'),
			both(['a', 'a'], 'a', 'a'),
			both(['1'], '1'),
			loop,
			apart,
		].flatMap((definition) => [
			() => api.segments.create({ name: 'a', definition }),
			() => api.segments.update({ id, definition }),
			() => api.broadcasts.execute({ ...now, segmentDefinition: definition }),
		]),
		() =>
			api.broadcasts.execute({
				...now,
				messageTemplateDefinition: { type: 'Sms', body: 'a' },
			} as never),
		() => api.broadcasts.execute({ ...now, segmentDefinition: all }),
		() => api.broadcasts.execute({ ...now, everyone: true }),
		cast({ rateLimit: 0 }),
		cast({ defaultTimezone: 'Europe/Pariss' }),
		cast({ useIndividualTimezone: true }),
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
	// The same calls with nothing wrong get past the input.
	for (const call of [
		() => api.broadcasts.execute(now),
		() =>
			api.broadcasts.execute({
				...now,
				segmentDefinition: all,
				everyone: true,
			}),
		cast({ rateLimit: 0.5, defaultTimezone: 'Europe/Paris' }),
	])
		await expect(call()).rejects.toThrow('no answer from the server');
});

// What each of these sends once it has looked, and that its reply passes the output schema.
const list = (path: string, rows: object[], name?: string) => ({
	[get(path)]: () => json(name ? { [name]: rows } : rows),
});
const plan = { type: 'Trait', path: 'plan' };
const trait = {
	entryNode: {
		type: 'Trait',
		id: '1',
		path: 'plan',
		operator: { type: 'Equals', value: 'pro' },
	},
	nodes: [],
};
const steps = {
	entryNode: { type: 'EventEntryNode', event: 'Order placed', child: 'thanks' },
	exitNode: { type: 'ExitNode' },
	nodes: [
		{
			id: 'thanks',
			type: 'MessageNode',
			name: 'Thanks',
			variant: { type: 'Email', templateId: other },
			subscriptionGroupId: other,
			child: 'ExitNode',
		},
	],
};
const letter1 = {
	type: 'Email',
	from: 'team@example.org',
	subject: 'Hi',
	body: 'Hi',
};
const times = { updatedAt: 1, createdAt: 1 };
const property = { id, workspaceId, name: 'plan', definition: plan, ...times };
const pro = { id, workspaceId, name: 'Pro', definition: trait, ...times };
const thanks = {
	id,
	workspaceId,
	name: 'Thanks',
	status: 'NotStarted',
	definition: steps,
	...times,
};
const welcome = {
	id,
	workspaceId,
	name: 'Welcome',
	type: 'Email',
	definition: letter1,
	updatedAt: 1,
};
const news = {
	id: other,
	workspaceId,
	name: 'News',
	type: 'OptOut',
	channel: 'Email',
	...times,
};
const v2 = { type: 'V2', message: { type: 'Email' } };
const sale = {
	id,
	workspaceId,
	name: 'Sale',
	status: 'Draft',
	version: 'V2',
	config: v2,
	segmentId: id,
	messageTemplateId: id,
	subscriptionGroupId: other,
	...times,
};
const props = (...rows: object[]) =>
	list('/user-properties/', rows, 'userProperties');
const parts = (...rows: object[]) => list('/segments/', rows, 'segments');
const trips = (...rows: object[]) => list('/journeys/', rows, 'journeys');
const texts = (...rows: object[]) =>
	list('/content/templates', rows, 'templates');
const teams = list('/subscription-groups/', [news]);
const casts = (...rows: object[]) => list('/broadcasts/', rows);
const letterOf = {
	broadcastName: 'Now',
	subscriptionGroupId: other,
	segmentDefinition: trait,
	messageTemplateDefinition: letter1,
};
// Arguments and replies differ per operation. No reply means 204.
const REQUESTS: [
	string,
	object,
	Record<string, () => Response>,
	string,
	object | null,
	object?,
][] = [
	[
		'userProperties.create',
		{ name: 'plan', definition: plan },
		props(),
		'PUT /api/admin/user-properties/',
		{ name: 'plan', definition: plan },
		property,
	],
	[
		'userProperties.update',
		{ id, name: 'tier' },
		props(property),
		'PUT /api/admin/user-properties/',
		{ id, name: 'tier', definition: plan },
		property,
	],
	[
		'userProperties.setStatus',
		{ id, status: 'Paused' },
		props(property),
		'PATCH /api/admin/user-properties/status',
		{ id, status: 'Paused' },
		property,
	],
	[
		'segments.setStatus',
		{ id, status: 'Paused' },
		parts(pro),
		'PATCH /api/admin/segments/status',
		{ id, status: 'Paused' },
		pro,
	],
	[
		'segments.clear',
		{ segmentId: id },
		parts({ ...pro, definition: manual }),
		'POST /api/admin/segments/manual-segment/clear',
		{ segmentId: id },
	],
	[
		'journeys.create',
		{ name: 'Thanks', definition: steps },
		{ ...trips(), ...teams },
		'PUT /api/admin/journeys/',
		{ name: 'Thanks', definition: steps, status: 'NotStarted' },
		thanks,
	],
	[
		'journeys.delete',
		{ id },
		trips(thanks),
		`DELETE /api/admin/journeys/v2?${W}&id=${id}`,
		null,
	],
	[
		'templates.create',
		{ name: 'Welcome', definition: letter1 },
		texts(),
		'PUT /api/admin/content/templates',
		{ name: 'Welcome', definition: letter1 },
		welcome,
	],
	[
		'templates.update',
		{ id, definition: letter1 },
		texts(welcome),
		'PUT /api/admin/content/templates',
		{ id, name: 'Welcome', definition: letter1 },
		welcome,
	],
	[
		'templates.delete',
		{ id, type: 'Email' },
		texts(welcome),
		`DELETE /api/admin/content/templates/v2?${W}&id=${id}&type=Email`,
		null,
	],
	[
		'subscriptionGroups.create',
		{ name: 'New', type: 'OptOut', channel: 'Email' },
		teams,
		'PUT /api/admin/subscription-groups/',
		{ name: 'New', type: 'OptOut', channel: 'Email' },
		news,
	],
	[
		'subscriptionGroups.update',
		{ id: other, name: 'New' },
		teams,
		'PUT /api/admin/subscription-groups/',
		{ id: other, name: 'New', type: 'OptOut', channel: 'Email' },
		news,
	],
	[
		'subscriptionGroups.setSubscriptions',
		{ userUpdates: [{ userId: 'u1', changes: { [other]: false } }] },
		teams,
		'PUT /api/admin/subscription-groups/assignments',
		{ userUpdates: [{ userId: 'u1', changes: { [other]: false } }] },
	],
	[
		'broadcasts.create',
		{
			name: 'Sale',
			segmentId: id,
			messageTemplateId: id,
			subscriptionGroupId: other,
			config: v2,
		},
		casts(),
		'PUT /api/admin/broadcasts/v2',
		{
			name: 'Sale',
			segmentId: id,
			messageTemplateId: id,
			subscriptionGroupId: other,
			config: v2,
		},
		sale,
	],
	[
		'broadcasts.recomputeSegment',
		{ broadcastId: id },
		casts(sale),
		'PUT /api/admin/broadcasts/recompute-segment',
		{ broadcastId: id },
	],
	[
		'broadcasts.execute',
		letterOf,
		{ ...casts(), ...teams },
		'POST /api/admin/broadcasts/execute',
		letterOf,
		{ broadcastName: 'Now', broadcastId: id },
	],
	[
		'computedProperties.recompute',
		{},
		{},
		'POST /api/admin/computed-properties/trigger-recompute',
		{},
	],
	[
		'writeKeys.create',
		{ writeKeyName: 'corsair' },
		{},
		'PUT /api/admin/settings/write-keys',
		{ writeKeyName: 'corsair' },
	],
];
// The table names operations as text, so the typed tree is read by name.
const byName = () =>
	createCorsair({
		plugins: [
			dittofeed({
				baseUrl: origin,
				workspaceId,
				key: 'long-key',
				permissions: { mode: 'open' },
			}),
		],
	}).dittofeed.api as unknown as Record<
		string,
		Record<string, (args: object) => Promise<unknown>>
	>;
test.each(REQUESTS)('%s sends its request', async (...row) => {
	const [name, args, looks, request, wanted, reply] = row;
	const [group, verb] = name.split('.') as [string, string];
	replies = { ...looks, [request]: () => (reply ? json(reply) : none()) };
	await expect(byName()[group]![verb]!(args)).resolves.toEqual(reply ?? null);
	expect(
		seen()
			.slice(0, -1)
			.filter((one) => !one.startsWith('GET ')),
	).toEqual([]);
	expect(seen().at(-1)).toBe(request);
	if (wanted) expect(body()).toEqual({ ...wanted, workspaceId });
	else expect(calls.at(-1)?.init.body).toBeUndefined();
	expect(header('Authorization')).toBe('Bearer long-key');
});
test('sends a group event and gets the file of segments', async () => {
	replies = { [KEYS]: json([key]), 'POST /api/public/apps/group': none() };
	await expect(
		byName().events!.group!({ userId: 'u1', groupId: 'acme', messageId: 'm' }),
	).resolves.toBeNull();
	expect(body()).toEqual({ userId: 'u1', groupId: 'acme', messageId: 'm' });
	replies = {
		[get('/segments/download')]: () =>
			new Response('id,name', { headers: { 'Content-Type': 'text/csv' } }),
	};
	await expect(byName().segments!.export!({})).resolves.toMatchObject({
		byteLength: 7,
		text: 'id,name',
	});
});
