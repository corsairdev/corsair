import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair, processWebhook } from 'corsair';
import { kiwify } from './index';

const secret = 'a-long-random-token';
const options = {
	clientId: 'webhook-id',
	clientSecret: 'private',
	accountId: 'a1',
	webhookSecret: secret,
};
const plugin = kiwify(options);
const contract = plugin.webhookContract!;
/** As the page about receiving webhooks says: hex HMAC-SHA1 of the raw body, in ?signature=. */
const signed = (body: object, by = secret) => {
	const rawBody = JSON.stringify(body);
	const signature = createHmac('sha1', by).update(rawBody).digest('hex');
	return {
		rawBody,
		query: { signature } as Record<string, string | string[]>,
		url: `https://hooks.example.org/a?signature=${signature}`,
		headers: { 'content-type': 'application/json' },
	};
};
// `unknown`, because each event has a body of its own and only its name is read here.
type Sent = { webhook_event_type: string } & Record<string, unknown>;
// Every example of the event pages.
const examples: Record<string, Sent> = JSON.parse(
	readFileSync(join(__dirname, 'webhooks/examples.json'), 'utf8'),
);
const order = '9b1c2d3e-0000-4000-8000-000000000002';
const subscriptionId = '5f6e7d8c-0000-4000-8000-000000000001';
const cases: [string, Sent, object][] = [
	[
		'subscription.renewed',
		examples.subscription_renewed!,
		{
			orderId: order,
			orderStatus: 'paid',
			subscriptionId,
			subscriptionStatus: 'active',
			hasAccess: true,
			accessUntil: '2027-10-20T03:00:00.000Z',
		},
	],
	[
		'subscription.late',
		examples.subscription_late!,
		{
			orderId: '9b1c2d3e-0000-4000-8000-000000000003',
			orderStatus: 'refused',
			subscriptionId,
			subscriptionStatus: 'waiting_payment',
			hasAccess: false,
			accessUntil: '2026-10-20T03:00:00.000Z',
		},
	],
	[
		'subscription.canceled',
		examples.subscription_canceled!,
		{
			orderId: order,
			orderStatus: 'paid',
			subscriptionId,
			subscriptionStatus: 'canceled',
			hasAccess: true,
			accessUntil: '2027-10-20T03:00:00.000Z',
		},
	],
	[
		'subscription.trialStarted',
		examples.subscription_trial_started!,
		{
			orderStatus: 'trial',
			subscriptionId,
			subscriptionStatus: 'trial',
			hasAccess: true,
			accessUntil: '2026-11-18T03:00:00.000Z',
		},
	],
	[
		'subscription.trialCanceled',
		examples.subscription_trial_canceled!,
		{
			orderStatus: 'canceled',
			subscriptionId,
			subscriptionStatus: 'canceled',
			hasAccess: false,
			accessUntil: '2026-11-12T19:40:00.000Z',
		},
	],
	[
		'subscription.planChanged',
		examples.subscription_plan_changed!,
		{
			orderId: '9a8b7c6d-0000-4000-8000-000000000002',
			orderStatus: 'paid',
			subscriptionId,
			subscriptionStatus: 'active',
			hasAccess: true,
			accessUntil: '2026-12-10T03:00:00.000Z',
			planChangeId: '3c4d5e6f-0000-4000-8000-000000000003',
			planChangeStatus: 'applied',
		},
	],
	// The table of the page gives the names and states of these. It prints no body for them.
	...(
		[
			['order.approved', 'order_approved', 'paid'],
			['order.rejected', 'order_rejected', 'refused'],
			['order.refunded', 'order_refunded', 'refunded'],
			['order.chargeback', 'chargeback', 'chargedback'],
			['order.boletoCreated', 'billet_created', 'waiting_payment'],
			['order.pixCreated', 'pix_created', 'waiting_payment'],
		] as const
	).map(
		([action, webhook_event_type, order_status]): [string, Sent, object] => [
			action,
			{
				order_id: order,
				order_status,
				webhook_event_type,
				Customer: { full_name: 'Ana Lopez', email: 'ana@example.com' },
			},
			{ orderId: order, orderStatus: order_status },
		],
	),
];

test('accepts the test vector of Kiwify', async () => {
	const rawBody =
		'{"order_id":"9b1c2d3e-0000-4000-8000-000000000001","order_status":"paid","webhook_event_type":"order_approved"}';
	const request = {
		rawBody,
		query: { signature: 'bf18f352a4f981b91dfa3f6d8742a81080ab8c86' },
		url: '',
		headers: {},
	};
	expect(await contract.verify(request, 'kiwify-token-de-teste')).toBe(true);
	expect(contract.eventName(request)).toBe('order.approved');
});

test('refuses everything else', async () => {
	const event = examples.subscription_renewed!;
	const good = signed(event);
	const signature = String(good.query.signature);
	expect(await contract.verify(good, secret)).toBe(true);
	for (const bad of [
		signed(event, 'another-token'),
		// Without a token Kiwify signs with an empty key, which proves nothing.
		signed(event, ''),
		{ ...good, rawBody: good.rawBody.replace('paid', 'late') },
		{ ...good, rawBody: undefined },
		{ ...good, query: {} },
		{ ...good, query: { signature: signature.slice(2) } },
		{ ...good, query: { signature: [signature, signature] } },
		{ ...good, query: {}, headers: { signature } },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	for (const empty of ['', ' '])
		expect(await contract.verify(signed(event, empty), empty)).toBe(false);
	// An abandoned cart has no webhook_event_type.
	expect(
		contract.eventName(
			signed({ status: 'abandoned', email: 'ana@example.com' }),
		),
	).toBeNull();
	expect(
		contract.eventName(signed({ ...event, webhook_event_type: 'other' })),
	).toBeNull();
});

test('has every event of the reference but the abandoned cart', () => {
	expect(new Set(cases.map(([action]) => action)).size).toBe(12);
	expect(Object.keys(plugin.webhookSchemas!).sort()).toEqual(
		cases.map(([action]) => action).sort(),
	);
});

test.each(cases)(
	'%s hands on ids and access without personal data',
	async (action, event, more) => {
		const [group, verb] = action.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				kiwify({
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
		const { headers, rawBody, query } = signed(event);
		expect(contract.eventName(signed(event))).toBe(action);
		expect(
			await processWebhook(corsair, headers, rawBody, query),
		).toMatchObject({
			plugin: 'kiwify',
			action,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({ event: event.webhook_event_type, ...more });
		expect(JSON.stringify(got)).not.toMatch(/@|Ana|Loja|2151|4990/);
		expect(
			plugin.webhookSchemas![action]!.payload!.safeParse(got).success,
		).toBe(true);
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: null,
		});
	},
);

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const mock = jest.spyOn(globalThis, 'fetch');
	let hooks: { id: string; url: string; token?: string; triggers?: string[] }[];
	let sent: string[];
	let refuse: [number, object] | undefined;
	let stays = false;
	let size = 50;
	let next = 0;
	const ctx = () =>
		({
			key: JSON.stringify({
				clientId: `setup-${next++}`,
				clientSecret: 's',
				accountId: 'a',
			}),
		}) as never;
	beforeEach(() => {
		sent = [];
		refuse = undefined;
		stays = false;
		size = 50;
		hooks = [{ id: 'other', url: 'https://x.example' }];
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			if (url.pathname.endsWith('/oauth/token'))
				return Response.json({ access_token: 'granted', expires_in: '86400' });
			if (refuse) return Response.json(refuse[1], { status: refuse[0] });
			const id = url.pathname.split('/')[3];
			sent.push([init?.method, id].filter(Boolean).join(' '));
			const from = (Number(url.searchParams.get('page_number')) - 1) * size;
			if (init?.method === 'GET')
				return Response.json({
					pagination: { count: hooks.length },
					data: hooks.slice(from, from + size),
				});
			if (init?.method === 'DELETE') {
				if (stays) return Response.json({ message: 'Webhook in use' });
				hooks = hooks.filter((row) => row.id !== id);
				return new Response(null, { status: 204 });
			}
			const body = JSON.parse(String(init?.body));
			const row = { id: id ?? 'new', ...body };
			hooks = [...hooks.filter((one) => one.id !== row.id), row];
			return Response.json(row);
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = () =>
		contract.subscribe!(ctx(), { target, secret, resource: '' } as never);

	test('makes one webhook with the secret of the connection', async () => {
		expect(await subscribe()).toEqual({ vendorId: `new ${target}` });
		expect(sent).toEqual(['GET', 'GET', 'POST']);
		expect(hooks[1]).toMatchObject({
			url: target,
			token: secret,
			products: 'all',
		});
		expect(hooks[1]!.triggers).toHaveLength(12);
		expect(hooks[1]!.triggers).not.toContain('carrinho_abandonado');
	});

	test.each([50, 25])(
		'uses its earlier webhook again and removes copies, with %d on a page',
		async (most) => {
			size = most;
			hooks = [
				...Array.from({ length: 60 }, (_, n) => ({
					id: `o${n}`,
					url: 'https://x.example',
				})),
				{ id: 'old', url: target },
				{ id: 'copy', url: target },
			];
			expect(await subscribe()).toEqual({ vendorId: `old ${target}` });
			expect(sent.slice(-2)).toEqual(['PUT old', 'DELETE copy']);
			expect(sent).toHaveLength(Math.ceil(62 / most) + 3);
			expect(hooks.filter(({ url }) => url === target)).toMatchObject([
				{ id: 'old', token: secret },
			]);
			expect(hooks).toHaveLength(61);
		},
	);

	test('says when the key lacks the permission', async () => {
		for (const answer of [
			[403, { error: 'forbidden', message: 'Missing permission: webhooks' }],
			[401, { error: 'auth_error', message: 'Insufficient scope' }],
			[400, { error: 'insufficient_scope' }],
		] as [number, object][]) {
			refuse = answer;
			await expect(subscribe()).rejects.toMatchObject({
				code: 'missing_scope',
				scope: 'webhooks',
				message: expect.stringContaining('lacks the webhooks permission'),
			});
		}
	});

	test('does not call a firewall a missing permission', async () => {
		// In front of the request itself.
		refuse = [403, { blocked: true }];
		await expect(subscribe()).rejects.toMatchObject({
			name: 'ApiError',
			status: 403,
		});
		// In front of the sign-in.
		mock
			.mockReset()
			.mockImplementation(async () => new Response('blocked', { status: 403 }));
		await expect(subscribe()).rejects.toMatchObject({
			name: 'ApiError',
			status: 403,
		});
	});

	test('removes every webhook at our address and no other', async () => {
		// An earlier setup could not remove the copy.
		hooks.push({ id: 'old', url: target }, { id: 'copy', url: target });
		const drop = (vendorId: string) =>
			contract.unsubscribe!(ctx(), { vendorId } as never);
		await drop('old https://elsewhere.example');
		expect(sent).toEqual(['GET', 'GET']);
		await drop(`old ${target}`);
		expect(sent.filter((one) => one.startsWith('DELETE')).sort()).toEqual([
			'DELETE copy',
			'DELETE old',
		]);
		expect(hooks.map(({ id }) => id)).toEqual(['other']);
	});

	test('does not call a webhook gone while Kiwify still lists it', async () => {
		hooks.push({ id: 'old', url: target });
		stays = true;
		await expect(
			contract.unsubscribe!(ctx(), { vendorId: `old ${target}` } as never),
		).rejects.toThrow('can go on sending');
		expect(hooks.map(({ id }) => id)).toEqual(['other', 'old']);
	});

	test('does not call a webhook gone when it could not read the whole list', async () => {
		size = 1;
		hooks = [
			...Array.from({ length: 45 }, (_, n) => ({
				id: `o${n}`,
				url: 'https://x.example',
			})),
			{ id: 'old', url: target },
		];
		await expect(
			contract.unsubscribe!(ctx(), { vendorId: `old ${target}` } as never),
		).rejects.toThrow('too many webhooks');
		expect(hooks).toHaveLength(46);
	});
});
