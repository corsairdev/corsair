import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { nifty } from './index';

const secret = 'whsec_fixture';
const options = { key: 'nft_user_fixture', webhookSecret: secret };
const plugin = nifty(options);
const contract = plugin.webhookContract!;
const now = () => Math.floor(Date.now() / 1000);
/** Signed as the guide says: HMAC-SHA256(secret, "<t>.<raw body>"), as t=<unix seconds>,v1=<hex>. */
const signed = (body: object, by = secret, t = now()) => {
	const rawBody = JSON.stringify(body);
	const v1 = createHmac('sha256', by).update(`${t}.${rawBody}`).digest('hex');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'User-Agent': 'Nifty-Webhooks/2.0',
			'X-Webhook-Id': '8f1c4d2eXYab3Kd_',
			'X-Webhook-Event': 'task.created',
			'X-Webhook-Signature': `t=${t},v1=${v1}`,
		} as Record<string, string>,
	};
};
// The delivery in https://developers.niftypm.com/docs/webhooks
const delivery = {
	eventId: 'Qm7vR2xLp0aZ9tKd',
	type: 'task.created',
	aggregateType: 'task',
	aggregateId: 'Xi57few2aS8bQ1zL',
	teamId: 'Hf0SZf1HdkBAr2Xp',
	projectId: null,
	triggeredBy: {
		userId: 'RawEFOKjU5yw9hM',
		teamMemberId: 'Mb3kQ9wRt6vY0zAe',
		source: 'human',
	},
	timestamp: '2026-09-04T11:38:38.495Z',
	payload: {
		task: { id: 'Xi57few2aS8bQ1zL', name: 'Ship the API quickstart' },
	},
};

test('accepts a signed delivery and names it', async () => {
	const request = signed(delivery);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('task.created');
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody.replace('Ship', 'Drop') },
			secret,
		),
	).toBe(false);
});

test('refuses another secret, an old time, a missing or doubled header', async () => {
	const good = signed(delivery);
	for (const bad of [
		signed(delivery, 'whsec_other'),
		signed(delivery, secret, now() - 301),
		signed(delivery, secret, now() + 301),
		{ ...good, headers: {} },
		{ ...good, rawBody: undefined },
		{
			...good,
			headers: { ...good.headers, 'x-webhook-signature': 't=1,v1=00' },
		},
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(signed(delivery, ' '), ' ')).toBe(false);
	// A test delivery and other events have no name here.
	for (const type of ['task.test', 'chat.created'])
		expect(contract.eventName(signed({ ...delivery, type }))).toBeNull();
});

const names = Object.keys(plugin.webhookSchemas!);
test('hands on ids of every kind of event, without what people wrote', async () => {
	expect(names).toHaveLength(51);
	const cases: [string, string, object, object][] = [
		['task.created', 'task.created', delivery.payload, {}],
		[
			'message.created',
			'message.created',
			{
				message: {
					id: 'a',
					text: 'private words',
					chatId: 'c1',
					taskId: null,
					projectId: 'p1',
				},
			},
			{ chatId: 'c1', projectId: 'p1' },
		],
		[
			'task.assignees.added',
			'task.assigned',
			{ parentId: 'Xi57few2aS8bQ1zL', relatedId: 'm1', relation: 'assignees' },
			{ relatedId: 'm1' },
		],
		[
			'document.force_deleted',
			'document.purged',
			{ document: { id: 'd1', name: 'private words' } },
			{},
		],
	];
	for (const [type, name, payload, more] of cases) {
		const [group, verb] = name.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				nifty({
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
		const { headers, rawBody } = signed({ ...delivery, type, payload });
		const result = await processWebhook(corsair, headers, rawBody);
		expect(result).toMatchObject({
			plugin: 'nifty',
			action: name,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({
			event: type,
			eventId: 'Qm7vR2xLp0aZ9tKd',
			id: 'Xi57few2aS8bQ1zL',
			teamId: 'Hf0SZf1HdkBAr2Xp',
			timestamp: '2026-09-04T11:38:38.495Z',
			source: 'human',
			memberId: 'Mb3kQ9wRt6vY0zAe',
			...more,
		});
		expect(JSON.stringify(got)).not.toContain('private');
		expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
			true,
		);
	}
});

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const ctx = { key: JSON.stringify({ key: 'nft_user_fixture' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	type Hook = { id: string; url: string; events: string[]; active: boolean };
	let hooks: Hook[];
	let sent: string[];
	/** The ids that Nifty gives, one after the other. */
	let names: string[];
	beforeEach(() => {
		sent = [];
		names = ['new', 'newer'];
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			const id = url.pathname.split('/webhooks/')[1];
			sent.push(`${init?.method} ${id ?? ''}`.trim());
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			if (init?.method === 'GET') {
				expect(url.searchParams.get('url[eq]')).toBe(target);
				const at = Number(url.searchParams.get('cursor') ?? 0);
				return Response.json({
					data: hooks.slice(at, at + 1),
					nextCursor: at + 1 < hooks.length ? String(at + 1) : null,
				});
			}
			if (init?.method === 'DELETE') {
				hooks = hooks.filter((hook) => hook.id !== id);
				return new Response(null, { status: 204 });
			}
			if (init?.method === 'PATCH') {
				const hook = hooks.find((one) => one.id === id)!;
				Object.assign(hook, body);
				return Response.json({ createdAt: 'x', ...hook });
			}
			const made = { id: names.shift()!, active: true, ...body };
			hooks.push(made);
			return Response.json(
				{ createdAt: 'x', ...made, secret: `whsec_${made.id}` },
				{ status: 201 },
			);
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = (current?: { vendorId: string }) =>
		contract.subscribe!(ctx, {
			target,
			secret,
			resource: '',
			current,
		} as never);

	test('makes one webhook, then removes what a failed try left there', async () => {
		hooks = [{ id: 'old', url: target, events: ['task.*'], active: true }];
		expect(await subscribe()).toEqual({
			vendorId: `new ${target}`,
			secret: 'whsec_new',
		});
		// The second look finds what a setup on another server made in the meantime.
		expect(sent).toEqual(['GET', 'POST', 'GET', 'GET', 'DELETE old']);
		expect(hooks[0]!.events).toHaveLength(51);
		// Hub runs setup again: the webhook that works stays, and so does its secret.
		sent = [];
		expect(await subscribe({ vendorId: `new ${target}` })).toEqual({
			vendorId: `new ${target}`,
		});
		expect(sent).toEqual(['GET']);
	});
	test('two setups in one process leave one webhook, that of the later one', async () => {
		hooks = [];
		const [, second] = await Promise.all([subscribe(), subscribe()]);
		expect(hooks.map(({ id }) => id)).toEqual(['newer']);
		expect(second).toEqual({
			vendorId: `newer ${target}`,
			secret: 'whsec_newer',
		});
	});
	test.each([
		['aaa', 'zzz'],
		['zzz', 'aaa'],
	])('of two setups on two servers one gives way (%s, %s)', async (...ids) => {
		hooks = [];
		names = [...ids];
		// Each server has its own copy of the plugin, so they can't wait for each other.
		const servers: (typeof contract)[] = [];
		while (servers.length < 2)
			await jest.isolateModulesAsync(async () => {
				const copy = await import('./index');
				servers.push(copy.nifty(options).webhookContract!);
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
			const answer = await vendor(address, init);
			if (init?.method === 'GET' && ++looks <= 2) await looked();
			if (init?.method === 'POST') await made();
			return answer;
		});
		const results = await Promise.allSettled(
			servers.map((server) =>
				server.subscribe!(ctx, { target, secret, resource: '' } as never),
			),
		);
		expect(sent.filter((call) => call === 'POST')).toHaveLength(2);
		expect(hooks.map(({ id }) => id)).toEqual(['aaa']);
		// The one that worked holds the secret of the webhook that is there.
		expect(results.find(({ status }) => status === 'fulfilled')).toMatchObject({
			value: { vendorId: `aaa ${target}`, secret: 'whsec_aaa' },
		});
		expect(results.find(({ status }) => status === 'rejected')).toMatchObject({
			reason: { message: expect.stringContaining('Try again') },
		});
	});
	test('switches its own webhook on again and corrects its events', async () => {
		hooks = [{ id: 'new', url: target, events: ['task.*'], active: false }];
		await subscribe({ vendorId: `new ${target}` });
		expect(sent).toEqual(['GET', 'PATCH new']);
		expect(hooks[0]).toMatchObject({ active: true });
		expect(hooks[0]!.events).toHaveLength(51);
	});
	test('removes only the webhook at its own address', async () => {
		hooks = [
			{ id: 'b', url: `${target}?t=2`, events: [], active: true },
			{ id: 'new', url: target, events: [], active: true },
		];
		await contract.unsubscribe!(ctx, { vendorId: `other ${target}` } as never);
		expect(sent).toEqual(['GET', 'GET']);
		await contract.unsubscribe!(ctx, { vendorId: `new ${target}` } as never);
		expect(hooks.map(({ id }) => id)).toEqual(['b']);
	});
	test('says which permission is missing', async () => {
		mock.mockReset().mockResolvedValueOnce(new Response('{}', { status: 403 }));
		await expect(subscribe()).rejects.toMatchObject({ code: 'missing_scope' });
	});
});
