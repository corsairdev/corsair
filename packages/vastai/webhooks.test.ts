import { createHmac } from 'node:crypto';
import { WebhookSubscribeError } from 'corsair/core';
import { vastai } from './index';

const plugin = vastai({ key: 'fixture' });
const contract = plugin.webhookContract!;
const secret = 'fixture-secret';
const now = () => Math.floor(Date.now() / 1000);
const delivery = (value: object, time = now(), by = secret) => {
	const rawBody = JSON.stringify(value);
	// As in the documentation: sha256= and the hex HMAC of "<time>.<raw body>".
	const signature = `sha256=${createHmac('sha256', by)
		.update(`${time}.${rawBody}`)
		.digest('hex')}`;
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'X-Vast-Event-Id': '7e9a2c4e6f9e4a24a53b77c2d8e3f0aa',
			'X-Vast-Timestamp': String(time),
			'X-Vast-Signature-256': signature,
		},
	};
};
// The delivery shown in the documentation.
const low = {
	event_id: '7e9a2c4e6f9e4a24a53b77c2d8e3f0aa',
	user_id: 123,
	notif_type: 'low_credit',
	subject: 'Warning - Your Vast.ai Credit Balance Is Getting Low',
	message: 'Your Vast.ai balance is below your configured threshold.',
	data: { balance: 4.82, threshold: 5.0 },
	data_truncated: false,
	timestamp: 1772490000.123,
};
const handle = async (value: object, path: string, by = secret) => {
	const [group, name] = path.split('.') as [string, string];
	// The tree is read by name here.
	const hook = Reflect.get(Reflect.get(plugin.webhooks!, group), name);
	return hook.handler({ key: by }, { ...delivery(value), payload: value });
};

it.each([
	['low_credit', 'credit.low'],
	['instance_created', 'instance.created'],
	['instance_started', 'instance.started'],
	['instance_stopped', 'instance.stopped'],
	['instance_offline', 'instance.offline'],
	['instance_online', 'instance.online'],
	['billing_failed', 'billing.failed'],
	['outbid', 'instance.outbid'],
	['upcoming_downtime', 'instance.downtimePlanned'],
	['machine_offline', 'machine.offline'],
	['machine_error', 'machine.error'],
	['maintenance_scheduled', 'maintenance.scheduled'],
])('accepts a signed %s', async (notif_type, path) => {
	const value = { ...low, notif_type };
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(await handle(value, path)).toEqual({
		success: true,
		data: {
			event: notif_type,
			eventId: '7e9a2c4e6f9e4a24a53b77c2d8e3f0aa',
			userId: 123,
			timestamp: 1772490000.123,
			numbers: { balance: 4.82, threshold: 5 },
			truncated: false,
		},
	});
	const other = path === 'credit.low' ? 'machine.error' : 'credit.low';
	expect(await handle(value, other)).toMatchObject({
		success: false,
		statusCode: 400,
	});
});

it('refuses a changed body, another secret, an old time and a missing or doubled signature', async () => {
	const good = delivery(low);
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: { ...good.headers, 'x-vast-signature-256': 'sha256=a' },
			},
			secret,
		],
		[
			{
				...good,
				headers: { ...good.headers, 'X-Vast-Timestamp': String(now() + 1) },
			},
			secret,
		],
		[delivery(low, now() - 301), secret],
		[delivery(low, now() + 302), secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	expect(await contract.verify(delivery(low, now() - 290), secret)).toBe(true);
	expect(await handle(low, 'credit.low', 'another')).toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('keeps an event without details, and names no event it does not know', async () => {
	const bare = { ...low, data: null, data_truncated: true, user_id: 'x' };
	expect(await handle(bare, 'credit.low')).toMatchObject({
		success: true,
		data: { event: 'low_credit', numbers: null, truncated: true },
	});
	const test = delivery({ ...low, notif_type: 'webhook_test', data: null });
	expect(await contract.verify(test, secret)).toBe(true);
	expect(contract.eventName(test)).toBeNull();
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	expect(matches(delivery(low).headers, low)).toBe(true);
	expect(matches({}, low)).toBe(false);
});

it('runs a before hook only on a signed delivery, without the text', async () => {
	const seen: object[] = [];
	const guarded = vastai({
		webhookHooks: {
			credit: {
				low: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.credit!.low!.before!;
	const args = { ...delivery(low), payload: low };
	await before({ key: secret } as never, args as never);
	await before({ key: 'another' } as never, args as never);
	expect(seen).toHaveLength(1);
	expect(JSON.stringify(seen)).not.toMatch(/Warning|configured/);
});

it('does not turn a delivery away because a before hook was slow', async () => {
	const start = Date.now();
	const clock = jest.spyOn(Date, 'now').mockReturnValue(start);
	const slow = vastai({
		webhookHooks: {
			credit: {
				low: {
					before: (ctx, args) => {
						clock.mockReturnValue(start + 400_000);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const ctx = { key: secret } as never;
	const args = { ...delivery(low), payload: low } as never;
	const next = await slow.webhookHooks!.credit!.low!.before!(ctx, args);
	const { handler } = slow.webhooks!.credit.low;
	await expect(handler(ctx, next.args as never)).resolves.toMatchObject({
		success: true,
	});
	// Without the hook the same delivery is too old by now.
	await expect(handler(ctx, args)).resolves.toMatchObject({ statusCode: 401 });
	clock.mockRestore();
});

describe('setup', () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const target = 'https://hooks.example.org/a';
	const keys = ['client:low_credit', 'host:machine_offline'];
	type Hook = {
		id: number;
		name?: string;
		webhook_url: string;
		event_types: string[];
	};
	let there: Hook[];
	let calls: string[];
	let refuse: number | undefined;
	let gone: boolean;
	beforeEach(() => {
		there = [];
		calls = [];
		refuse = undefined;
		gone = false;
		mock.mockImplementation(async (input, init) => {
			const path = new URL(String(input)).pathname.replace('/api/v0', '');
			const method = init?.method ?? 'GET';
			if (method !== 'GET') calls.push(`${method} ${path}`);
			if (refuse)
				return Response.json(
					{ success: false, error: 'x' },
					{ status: refuse },
				);
			if (path === '/notification-types/')
				return Response.json({
					success: true,
					notification_types: [...keys, 'client:payment_receipt'].map(
						(key) => ({
							key,
							slug: key.split(':')[1],
						}),
					),
				});
			const id = Number(path.split('/')[2]);
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			if (method === 'GET')
				return Response.json({ success: true, webhooks: there });
			if (method === 'DELETE' && gone)
				return Response.json({ error: 'not_found' }, { status: 404 });
			if (method === 'DELETE') there = there.filter((one) => one.id !== id);
			if (method === 'PUT')
				there = there.map((one) => (one.id === id ? { ...one, ...body } : one));
			if (method === 'POST') {
				const webhook = { id: 42, ...body };
				there.push(webhook);
				return Response.json({
					success: true,
					webhook: { ...webhook, webhook_secret: 'whs' },
				});
			}
			return Response.json({ success: true });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const ctx = { key: JSON.stringify({ key: 'fixture' }) } as never;
	const subscribe = (current?: { vendorId: string }, secret = 'a') =>
		contract.subscribe!(ctx, { target, secret, resource: '', current });
	const NAME = /^Corsair [0-9a-f]{24}$/;
	const other = { id: 7, webhook_url: 'https://b.example', event_types: keys };

	it('makes one webhook for the events this account has', async () => {
		there = [other];
		expect(await subscribe()).toEqual({
			vendorId: `42 ${target}`,
			secret: 'whs',
		});
		expect(there).toEqual([
			other,
			{
				id: 42,
				name: expect.stringMatching(NAME),
				webhook_url: target,
				event_types: keys,
			},
		]);
	});

	it('keeps its own webhook and puts the events back', async () => {
		there = [{ id: 42, webhook_url: target, event_types: keys }];
		expect(await subscribe({ vendorId: `42 ${target}` })).toEqual({
			vendorId: `42 ${target}`,
		});
		expect(calls).toEqual([]);
		there[0]!.event_types = ['client:outbid'];
		await subscribe({ vendorId: `42 ${target}` });
		expect(calls).toEqual(['PUT /webhooks/42/']);
		expect(there[0]!.event_types).toEqual(keys);
	});

	it('replaces one left by a failed try', async () => {
		await subscribe();
		const { name } = there[0]!;
		// The answer never came, and the account has other events by now.
		const left = {
			id: 9,
			name,
			webhook_url: target,
			event_types: ['client:outbid'],
		};
		there = [other, left];
		calls = [];
		await subscribe();
		expect(calls).toEqual(['DELETE /webhooks/9/', 'POST /webhooks/']);
	});

	it('leaves the webhook of another setup at this address', async () => {
		await subscribe(undefined, 'b');
		calls = [];
		await expect(subscribe()).rejects.toThrow('webhook 42 at this address');
		expect(calls).toEqual([]);
	});

	it.each([
		{ name: 'Billing', event_types: keys },
		{ name: 'Corsair', event_types: keys },
		{ name: 'Corsair 1', event_types: keys },
		{ event_types: keys },
	])(
		'leaves a webhook at this address that it did not make: %j',
		async (one) => {
			there = [{ id: 9, webhook_url: target, ...one }];
			await expect(subscribe()).rejects.toThrow('webhook 9 at this address');
			expect(calls).toEqual([]);
		},
	);

	it('says when there is no room, no permission or a wrong key', async () => {
		there = [1, 2, 3, 4].map((id) => ({ ...other, id }));
		await expect(subscribe()).rejects.toMatchObject({ code: 'limit' });
		expect(calls).toEqual([]);
		refuse = 403;
		await expect(subscribe()).rejects.toBeInstanceOf(WebhookSubscribeError);
	});

	it('removes only the webhook with its own address', async () => {
		const remove = (vendorId: string) =>
			contract.unsubscribe!(ctx, { vendorId, resource: '' });
		there = [other, { id: 42, webhook_url: target, event_types: keys }];
		// The same ID in another account, or one that is gone.
		await remove(`7 ${target}`);
		await remove(`8 ${target}`);
		expect(calls).toEqual([]);
		await remove(`42 ${target}`);
		expect(there).toEqual([other]);
		// Someone else removes it between the list and the delete.
		there = [{ id: 42, webhook_url: target, event_types: keys }];
		gone = true;
		await expect(remove(`42 ${target}`)).resolves.toBeUndefined();
		refuse = 500;
		await expect(remove(`42 ${target}`)).rejects.toThrow('500');
	});
});
