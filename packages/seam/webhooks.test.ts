import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { seam } from './index';

const secret = `whsec_${Buffer.from('fixture-signing-secret-0').toString('base64')}`;
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = seam(options);
const contract = plugin.webhookContract!;
const now = () => Math.floor(Date.now() / 1000);
/** As https://docs.svix.com/receiving/verifying-payloads/how-manual says: HMAC-SHA256 of id.time.body. */
const signed = (body: object, by = secret, time: number = now()) => {
	const rawBody = JSON.stringify(body);
	const digest = createHmac('sha256', Buffer.from(by.slice(6), 'base64'))
		.update(`msg_1.${time}.${rawBody}`)
		.digest('base64');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'svix-id': 'msg_1',
			'svix-timestamp': String(time),
			'svix-signature': `v1,${digest}`,
		} as Record<string, string>,
	};
};
// The example of https://www.seam.co/docs/api/events/object.
const event = {
	connected_account_id: '2e3f4a5b-6c7d-8e9f-0a1b-2c3d4e5f6a7b',
	created_at: '2025-06-15T16:54:18.000000Z',
	device_id: 'b3c4d5e6-f7a8-49bc-def1-23456789abcd',
	event_description: 'private words',
	event_id: '6d7e8f9a-1b2c-3d4e-5f6a-7b8c9d0e1f2a',
	event_type: 'device.connected',
	occurred_at: '2025-06-15T16:54:17.946329Z',
	workspace_id: '9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d',
};
const base = {
	eventId: event.event_id,
	occurredAt: event.occurred_at,
	workspaceId: event.workspace_id,
	deviceId: event.device_id,
	connectedAccountId: event.connected_account_id,
};

test('accepts what Seam signs, and names it', async () => {
	const good = signed(event);
	const two = {
		...good,
		headers: {
			...good.headers,
			'svix-signature': `v1,AAAA v2,x ${good.headers['svix-signature']}`,
		},
	};
	for (const request of [good, two]) {
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe('device.connected');
		expect(
			await contract.verify(
				{ ...request, rawBody: request.rawBody.replace('2025', '2026') },
				secret,
			),
		).toBe(false);
	}
	const { 'svix-id': _, ...unnamed } = good.headers;
	for (const bad of [
		signed(event, `whsec_${Buffer.from('other').toString('base64')}`),
		signed(event, secret, now() - 301),
		signed(event, secret, now() + 301),
		{ ...good, headers: {} },
		{ ...good, headers: unnamed },
		{ ...good, headers: { ...good.headers, 'svix-id': 'msg_2' } },
		{ ...good, headers: { ...good.headers, 'svix-signature': 'v1,' } },
		{ ...good, headers: { ...good.headers, 'Svix-Signature': 'v1,AAAA' } },
		{ ...good, rawBody: undefined },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(good, 'whsec_')).toBe(false);
	expect(
		contract.eventName(signed({ ...event, event_type: 'device.unknown' })),
	).toBeNull();
});

test('hands on ids and results, without codes and names', async () => {
	expect(Object.keys(plugin.webhookSchemas!)).toHaveLength(71);
	const cases: [string, string, object, object][] = [
		['device.connected', 'device.connected', {}, {}],
		[
			'access_code.issued',
			'accessCode.issued',
			{ access_code_id: 'c1', code: '4871' },
			{ accessCodeId: 'c1' },
		],
		[
			'lock.unlocked',
			'lock.unlocked',
			{ method: 'keycode', access_code_id: 'c1', customer_key: null },
			{ method: 'keycode', accessCodeId: 'c1' },
		],
		[
			'action_attempt.unlock_door.failed',
			'action.unlockFailed',
			{ action_attempt_id: 'a1', status: 'error', action_type: 'UNLOCK_DOOR' },
			{ actionAttemptId: 'a1', status: 'error' },
		],
	];
	for (const [event_type, name, extra, more] of cases) {
		const [group, verb] = name.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				seam({
					...options,
					webhookHooks: {
						[group!]: {
							[verb!]: {
								before: (ctx: object, args: { payload: object }) => {
									seen(args.payload);
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
		});
		const { headers, rawBody } = signed({ ...event, ...extra, event_type });
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'seam',
			action: name,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({ event: event_type, ...base, ...more });
		expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
			true,
		);
	}
});

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1?t=x';
	const ctx = { key: JSON.stringify({ key: 'setup' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	type Hook = {
		webhook_id: string;
		url: string;
		event_types: string[];
		secret?: string;
	};
	let hooks: Hook[];
	let sent: string[];
	/** The ids that Seam gives, one after the other. */
	let names: string[];
	/** Seam shows no secret. */
	let silent: boolean;
	beforeEach(() => {
		sent = [];
		names = ['new'];
		silent = false;
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			const verb = url.pathname.replace('/webhooks/', '');
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			const id = body.webhook_id ?? url.searchParams.get('webhook_id');
			sent.push(id ? `${verb} ${id}` : verb);
			const own = hooks.find(({ webhook_id }) => webhook_id === id);
			if (verb === 'list') return Response.json({ webhooks: hooks, ok: true });
			if (verb === 'get') return Response.json({ webhook: own, ok: true });
			if (verb === 'update') own!.event_types = body.event_types;
			if (verb === 'delete') hooks = hooks.filter((hook) => hook !== own);
			if (verb !== 'create') return Response.json({ ok: true });
			const webhook_id = names.shift()!;
			const made = { webhook_id, ...body };
			// Each webhook has a secret of its own.
			if (silent) hooks.push(made);
			else hooks.push({ ...made, secret: secretOf(webhook_id) });
			return Response.json({ webhook: made, ok: true });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const secretOf = (id: string) => `whsec_of_${id}`;
	const subscribe = () =>
		contract.subscribe!(ctx, {
			target,
			secret: 'from Hub',
			resource: '',
		} as never);

	test('makes one webhook, reads its secret and keeps it later', async () => {
		hooks = [
			{ webhook_id: 'a', url: 'https://x.example', event_types: [] },
			{ webhook_id: 'old', url: target, event_types: [] },
		];
		const expected = { vendorId: `new ${target}`, secret: secretOf('new') };
		expect(await subscribe()).toEqual(expected);
		expect(sent).toEqual([
			'list',
			'create',
			'get new',
			// Finds what a setup on another server made in the meantime.
			'list',
			'delete old',
		]);
		expect(hooks.map(({ webhook_id }) => webhook_id)).toEqual(['a', 'new']);
		expect(hooks[1]!.event_types).toHaveLength(71);
		sent = [];
		expect(await subscribe()).toEqual(expected);
		expect(sent).toEqual(['list']);
		// Somebody took an event off.
		hooks[1]!.event_types = ['lock.unlocked'];
		sent = [];
		expect(await subscribe()).toEqual(expected);
		expect(sent).toEqual(['list', 'update new']);
		expect(hooks[1]!.event_types).toHaveLength(71);
	});
	test('two setups in one process leave one webhook', async () => {
		hooks = [];
		const both = await Promise.all([subscribe(), subscribe()]);
		expect(both[0]).toEqual(both[1]);
		expect(hooks).toHaveLength(1);
		expect(sent.filter((call) => call === 'create')).toHaveLength(1);
	});
	test.each([
		['new', 'aaa'],
		['new', 'zzz'],
	])('two setups on two servers leave one webhook (%s, %s)', async (...ids) => {
		hooks = [];
		names = [...ids];
		// Each server has its own copy of the plugin, so they can't wait for each other.
		const servers: (typeof contract)[] = [];
		while (servers.length < 2)
			await jest.isolateModulesAsync(async () => {
				const copy = await import('./index');
				servers.push(copy.seam(options).webhookContract!);
			});
		// Nobody goes on before both have looked, nor before both have made one.
		const vendor = mock.getMockImplementation()!;
		const both = () => {
			let open = () => {};
			const opened = new Promise<void>((resolve) => {
				open = resolve;
			});
			let waiting = 2;
			return () => {
				if (--waiting === 0) open();
				return opened;
			};
		};
		const looked = both();
		const made = both();
		let looks = 0;
		mock.mockImplementation(async (address, init) => {
			const before = sent.length;
			const answering = vendor(address, init);
			const call = sent[before];
			const answer = await answering;
			if (call === 'list' && ++looks <= 2) await looked();
			if (call === 'create') await made();
			return answer;
		});
		const results = await Promise.all(
			servers.map((server) =>
				server.subscribe!(ctx, {
					target,
					secret: 'from Hub',
					resource: '',
				} as never),
			),
		);
		expect(sent.filter((call) => call === 'create')).toHaveLength(2);
		expect(hooks).toHaveLength(1);
		const [kept] = hooks;
		expect(results).toEqual(
			Array(2).fill({
				vendorId: `${kept!.webhook_id} ${target}`,
				secret: kept!.secret,
			}),
		);
	});
	test('takes a webhook without a secret away again', async () => {
		hooks = [];
		silent = true;
		await expect(subscribe()).rejects.toThrow('no signing secret');
		expect(hooks).toEqual([]);
	});
	test('removes only the webhook at its own address', async () => {
		hooks = [{ webhook_id: 'new', url: 'https://x.example', event_types: [] }];
		await contract.unsubscribe!(ctx, { vendorId: `new ${target}` } as never);
		expect(hooks).toHaveLength(1);
		hooks[0]!.url = target;
		await contract.unsubscribe!(ctx, { vendorId: `new ${target}` } as never);
		expect(hooks).toEqual([]);
	});
});
