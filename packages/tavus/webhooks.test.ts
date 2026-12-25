import { createHmac } from 'node:crypto';
import { tavus } from './index';

const plugin = tavus();
const contract = plugin.webhookContract!;
const secret = 'a-long-random-secret';
const sign = (body: string, by = secret) =>
	createHmac('sha256', by).update(body).digest('hex');
const sample = (event_type: string, properties: object = {}) => ({
	properties: { face_id: 'r4b03c679d42', ...properties },
	conversation_id: 'c123456',
	webhook_url: 'https://hooks.example.org/a',
	event_type,
	message_type: event_type.split('.')[0],
	timestamp: '2025-07-11T06:48:37.564961Z',
});
const delivery = (value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'x-tavus-signature': sign(rawBody, by),
		} as Record<string, string>,
	};
};
const handle = (name: string, value: object, by = secret) => {
	const [group, action] = name.split('.');
	// The names come from a list, so the typed tree is read by name.
	return Object(plugin.webhooks)[group!][action!].handler(
		{ key: secret },
		{ ...delivery(value, by), payload: value },
	);
};

// The deliveries of the documentation, by the name the plugin gives them.
it.each([
	['system.pal_joined', 'conversation.started', {}, {}],
	[
		'system.shutdown',
		'conversation.ended',
		{ shutdown_reason: 'participant_left_timeout' },
		{ shutdownReason: 'participant_left_timeout' },
	],
	[
		'application.transcription_ready',
		'conversation.transcribed',
		{
			transcript: [
				{ role: 'user', content: 'private', participant_name: 'private' },
			],
		},
		{},
	],
	[
		'application.perception_analysis',
		'conversation.analyzed',
		{ analysis: 'private' },
		{},
	],
	[
		'application.post_call_action_executed',
		'tool.finished',
		{
			tool_id: 't1',
			tool_name: 'a',
			status: 'success',
			request: { url: 'https://private.example', body: 'private' },
		},
		{ toolId: 't1', status: 'success' },
	],
	[
		'application.recording_ready',
		'recording.ready',
		{ bucket_name: 'private', s3_key: 'private', storage_uri: 's3://private' },
		{},
	],
	[
		'application.recording_copy_failed',
		'recording.failed',
		{ error_code: 'DESTINATION_AUTH_FAILED', error_message: 'private' },
		{ errorCode: 'DESTINATION_AUTH_FAILED' },
	],
])(
	'accepts a signed %s and hands over ids only',
	async (event, name, properties, expected) => {
		const value = sample(event, properties);
		const request = delivery(value);
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe(name);
		const reply = await handle(name, value);
		expect(reply).toMatchObject({
			success: true,
			data: {
				event,
				conversationId: 'c123456',
				faceId: 'r4b03c679d42',
				timestamp: value.timestamp,
				...expected,
			},
		});
		expect(JSON.stringify(reply)).not.toContain('private');
		const { payload } = plugin.webhookSchemas![name]!;
		expect(payload!.safeParse(Object(reply).data).success).toBe(true);
	},
);

it('refuses a changed body, another secret, and a missing, doubled or odd signature', async () => {
	const value = sample('system.shutdown');
	const good = delivery(value);
	const signature = good.headers['x-tavus-signature']!;
	const withHeaders = (headers: Record<string, string>) => ({
		...good,
		headers,
	});
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[withHeaders({}), secret],
		[
			withHeaders({
				'x-tavus-signature': signature,
				'X-Tavus-Signature': signature,
			}),
			secret,
		],
		[withHeaders({ 'x-tavus-signature': signature.slice(2) }), secret],
		[withHeaders({ 'x-tavus-signature': `sha256=${signature}` }), secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(
		handle('conversation.ended', value, 'another'),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('keeps an event with an odd field and leaves alone what is not one of its events', async () => {
	await expect(
		handle('conversation.ended', {
			...sample('system.shutdown'),
			timestamp: 5,
			properties: 'x',
		}),
	).resolves.toMatchObject({
		success: true,
		data: { conversationId: 'c123456' },
	});
	for (const other of [
		// The same as system.pal_joined, sent once more for older programs.
		sample('system.replica_joined'),
		{ ...sample('system.shutdown'), conversation_id: undefined },
		{ face_id: 'r4b03c679d42', status: 'ready' },
	])
		expect(contract.eventName(delivery(other))).toBeNull();
});

const ctx = { key: JSON.stringify({ key: 'fixture' }) };
const target = 'https://hooks.example.org/a';
const pal = 'p22f53b7b4b9';
describe('setup', () => {
	// Each test looks at its own body.
	let calls: { method?: string; url: string; body: unknown }[];
	let replies: Response[];
	beforeEach(() => {
		calls = [];
		replies = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			calls.push({
				method: init?.method,
				url: String(url),
				body:
					typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
			});
			return replies.shift() ?? Response.json({ pal_id: pal });
		});
	});
	afterEach(() => jest.restoreAllMocks());
	const has = (callback_url: string | null) =>
		Response.json({ pal_id: pal, callback_url });
	const saved = {
		method: 'PATCH',
		url: `https://tavusapi.com/v2/pals/${pal}`,
		body: [
			{ op: 'add', path: '/callback_url', value: target },
			{ op: 'add', path: '/callback_secret', value: secret },
		],
	};

	it.each([
		['no address', null],
		['an empty address', ''],
		['this address already', target],
	])('saves address and secret on a PAL with %s', async (_name, before) => {
		replies = [has(before)];
		await expect(
			contract.subscribe!(ctx, { target, secret, resource: pal }),
		).resolves.toEqual({ vendorId: `${pal} ${target}` });
		expect(calls[1]).toEqual({
			...saved,
			body: [
				{ op: 'test', path: '/callback_url', value: before },
				...saved.body,
			],
		});
	});

	it('has nothing to compare on a PAL that never had an address', async () => {
		replies = [Response.json({ pal_id: pal })];
		await contract.subscribe!(ctx, { target, secret, resource: pal });
		expect(calls[1]).toEqual(saved);
	});

	it('looks again after that, and gives way when another address is there', async () => {
		const subscribe = () =>
			contract.subscribe!(ctx, { target, secret, resource: pal });
		const none = () => Response.json({ pal_id: pal });
		replies = [none(), none(), has(target)];
		await expect(subscribe()).resolves.toEqual({
			vendorId: `${pal} ${target}`,
		});
		replies = [none(), none(), has('https://other.example.org')];
		await expect(subscribe()).rejects.toMatchObject({ code: 'limit' });
	});

	it('gives way when somebody puts in an address in between', async () => {
		const subscribe = () =>
			contract.subscribe!(ctx, { target, secret, resource: pal });
		replies = [
			has(null),
			new Response('{}', { status: 400 }),
			has('https://other.example.org'),
		];
		await expect(subscribe()).rejects.toMatchObject({ code: 'limit' });
		replies = [has(null), new Response('{}', { status: 400 }), has(null)];
		await expect(subscribe()).rejects.toMatchObject({ status: 400 });
	});

	it('keeps the reason of Tavus when it cannot look again', async () => {
		replies = [
			has(null),
			new Response('{}', { status: 429, headers: { 'retry-after': '7' } }),
			new Response('{}', { status: 500 }),
		];
		await expect(
			contract.subscribe!(ctx, { target, secret, resource: pal }),
		).rejects.toMatchObject({ status: 429, retryAfter: 7000 });
	});

	it('takes "not changed" for an answer', async () => {
		replies = [has(target), new Response(null, { status: 304 })];
		await expect(
			contract.subscribe!(ctx, { target, secret, resource: pal }),
		).resolves.toBeTruthy();
	});

	it('never takes the place of another address', async () => {
		replies = [has('https://other.example.org')];
		await expect(
			contract.subscribe!(ctx, { target, secret, resource: pal }),
		).rejects.toMatchObject({ code: 'limit' });
		await expect(
			contract.subscribe!(ctx, { target, secret, resource: '' }),
		).rejects.toMatchObject({ code: 'not_supported' });
		expect(calls).toHaveLength(1);
	});

	it('takes back only its own address', async () => {
		const subscription = { vendorId: `${pal} ${target}`, resource: pal };
		replies = [has(target), has(null), has('https://other.example.org')];
		await contract.unsubscribe!(ctx, subscription);
		expect(calls[1]?.body).toEqual([
			{ op: 'test', path: '/callback_url', value: target },
			{ op: 'add', path: '/callback_url', value: null },
			{ op: 'add', path: '/callback_secret', value: null },
		]);
		await contract.unsubscribe!(ctx, subscription);
		expect(calls).toHaveLength(3);
	});

	it('is done when the PAL is gone, and says so when Tavus fails', async () => {
		const subscription = { vendorId: `${pal} ${target}`, resource: pal };
		replies = [
			Response.json({ message: 'Invalid pal_id' }, { status: 400 }),
			Response.json({}, { status: 404 }),
			Response.json({ message: 'Invalid access token' }, { status: 401 }),
		];
		await contract.unsubscribe!(ctx, subscription);
		await contract.unsubscribe!(ctx, subscription);
		await expect(
			contract.unsubscribe!(ctx, subscription),
		).rejects.toMatchObject({ status: 401 });
	});
});
