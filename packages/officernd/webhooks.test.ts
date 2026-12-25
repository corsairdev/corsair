import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { officernd } from './index';

const secret = '1b1b1b1b-1b1b-1b1b-1b1b-1b1b1b1b1b1b';
const options = {
	clientId: 'fixture-id',
	clientSecret: 'fixture-secret',
	orgSlug: 'fixture-space',
	webhookSecret: secret,
};
const plugin = officernd(options);
const contract = plugin.webhookContract!;
const now = () => Math.floor(Date.now() / 1000);
/** As https://github.com/OfficeRnD/webhooks-demo checks it: HMAC-SHA256 of the raw body, a dot and the time. */
const signed = (body: object, by = secret, t: number = now()) => {
	const rawBody = JSON.stringify(body);
	const signature = createHmac('sha256', by)
		.update(`${rawBody}.${t}`)
		.digest('hex');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'officernd-signature': `t=${t},signature=${signature}`,
		} as Record<string, string>,
	};
};
// The first example of https://developer.officernd.com/docs/webhooks-getting-started, shortened.
const removed = {
	event: '5f8d6c9747120500116899e4',
	eventType: 'company.paymentdetails.removed',
	data: {
		object: {
			_id: '5f86de9c1e74e400d416467c',
			card: { name: 'private', last4: '1111' },
			createdBy: '5e131db18edb280010c8d4ef',
		},
		company: '5e1d8bd37f8759001051b0e8',
	},
	createdAt: '2020-10-19T10:38:15.127Z',
};

test('accepts a signed delivery and names it', async () => {
	for (const request of [
		signed(removed),
		signed(removed, secret, Date.now()),
	]) {
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe('paymentDetails.companyRemoved');
		expect(
			await contract.verify(
				{ ...request, rawBody: request.rawBody.replace('1111', '2222') },
				secret,
			),
		).toBe(false);
	}
	const good = signed(removed);
	for (const bad of [
		signed(removed, 'other'),
		signed(removed, secret, now() - 301),
		signed(removed, secret, now() + 301),
		{ ...good, headers: {} },
		{ ...good, rawBody: undefined },
		{
			...good,
			headers: { ...good.headers, 'Officernd-Signature': 't=1,signature=00' },
		},
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(signed(removed, ' '), ' ')).toBe(false);
	expect(
		contract.eventName(signed({ ...removed, eventType: 'post.created' })),
	).toBeNull();
});

test('hands on ids, without card details and names', async () => {
	expect(Object.keys(plugin.webhookSchemas!)).toHaveLength(39);
	const cases: [string, string, object, object][] = [
		[
			removed.eventType,
			'paymentDetails.companyRemoved',
			removed.data,
			{
				id: '5f86de9c1e74e400d416467c',
				companyId: '5e1d8bd37f8759001051b0e8',
			},
		],
		[
			'booking.created',
			'booking.created',
			{
				object: {
					_id: 'b1',
					title: 'private',
					member: { _id: 'm1', name: 'private' },
					location: 'l1',
					resource: 'r1',
				},
			},
			{ id: 'b1', memberId: 'm1', locationId: 'l1', resourceId: 'r1' },
		],
		[
			'invoice.charge.removed',
			'charge.deleted',
			{ object: { _id: 'c1', payment: 'i1', amount: 100 } },
			{ id: 'c1', paymentId: 'i1' },
		],
	];
	for (const [eventType, name, data, more] of cases) {
		const [group, verb] = name.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				officernd({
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
		const { headers, rawBody } = signed({ ...removed, eventType, data });
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'officernd',
			action: name,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({
			event: eventType,
			eventId: removed.event,
			createdAt: removed.createdAt,
			...more,
		});
		expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
			true,
		);
	}
});

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const ctx = {
		key: JSON.stringify({
			clientId: 'setup',
			clientSecret: 'setup-secret',
			orgSlug: 'fixture-space',
		}),
	} as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	type Hook = {
		_id: string;
		url: string;
		eventTypes: string[];
		secret?: string;
		isEnabled: boolean;
	};
	let hooks: Hook[];
	let sent: string[];
	/** The ids that OfficeRnD gives, one after the other. */
	let names: string[];
	/** OfficeRnD shows no secret. */
	let silent: boolean;
	beforeEach(() => {
		sent = [];
		names = ['new'];
		silent = false;
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			if (url.hostname === 'identity.officernd.com')
				return Response.json({ access_token: 'granted', expires_in: 3599 });
			const id = url.pathname.split('/webhooks/')[1];
			sent.push(`${init?.method} ${id ?? ''}`.trim());
			const own = hooks.find((hook) => hook._id === id);
			if (init?.method === 'GET') {
				if (id) return Response.json(own);
				const at = Number(url.searchParams.get('$cursorNext') ?? 0);
				return Response.json({
					results: hooks.slice(at, at + 1),
					cursorNext: at + 1 < hooks.length ? String(at + 1) : null,
				});
			}
			if (init?.method === 'DELETE')
				hooks = hooks.filter((hook) => hook._id !== id);
			else if (init?.method === 'PUT')
				Object.assign(own!, JSON.parse(String(init.body)));
			else {
				const _id = names.shift()!;
				const made = { _id, ...JSON.parse(String(init?.body)) };
				// Each webhook has a secret of its own.
				hooks.push(silent ? made : { ...made, secret: `made ${_id}` });
				return Response.json(made, { status: 201 });
			}
			return Response.json(own);
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = () =>
		contract.subscribe!(ctx, {
			target,
			secret: 'from Hub',
			resource: '',
		} as never);

	test('makes one webhook, reads its secret and removes a stale one', async () => {
		hooks = [
			{ _id: 'a', url: 'https://x.example', eventTypes: [], isEnabled: true },
			{ _id: 'old', url: target, eventTypes: ['fee.created'], isEnabled: true },
		];
		expect(await subscribe()).toEqual({
			vendorId: `new ${target}`,
			secret: 'made new',
		});
		expect(sent).toEqual([
			'GET',
			'GET',
			'POST',
			'GET new',
			// Finds what a setup on another server made in the meantime.
			'GET',
			'GET',
			'GET',
			'DELETE old',
		]);
		expect(hooks.map(({ _id }) => _id)).toEqual(['a', 'new']);
		expect(hooks[1]!.eventTypes).toHaveLength(39);
		// Setup runs again, and later the webhook was switched off.
		sent = [];
		expect(await subscribe()).toEqual({
			vendorId: `new ${target}`,
			secret: 'made new',
		});
		hooks[1]!.isEnabled = false;
		await subscribe();
		expect(sent).toEqual(['GET', 'GET', 'GET', 'GET', 'PUT new']);
		expect(hooks[1]!.isEnabled).toBe(true);
	});
	test('two setups in one process leave one webhook', async () => {
		hooks = [];
		const both = await Promise.all([subscribe(), subscribe()]);
		expect(both[0]).toEqual(both[1]);
		expect(hooks).toHaveLength(1);
		expect(sent.filter((call) => call === 'POST')).toHaveLength(1);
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
				servers.push(copy.officernd(options).webhookContract!);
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
			if (call === 'GET' && ++looks <= 2) await looked();
			if (call === 'POST') await made();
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
		expect(sent.filter((call) => call === 'POST')).toHaveLength(2);
		expect(hooks).toHaveLength(1);
		const [kept] = hooks;
		expect(results).toEqual(
			Array(2).fill({
				vendorId: `${kept!._id} ${target}`,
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
		hooks = [
			{ _id: 'new', url: 'https://x.example', eventTypes: [], isEnabled: true },
		];
		await contract.unsubscribe!(ctx, { vendorId: `new ${target}` } as never);
		expect(hooks).toHaveLength(1);
		hooks[0]!.url = target;
		await contract.unsubscribe!(ctx, { vendorId: `new ${target}` } as never);
		expect(hooks).toEqual([]);
	});
});
