import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { kisi } from './index';

const secret = 'fixture-signature-key';
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = kisi(options);
const contract = plugin.webhookContract!;
/** As the reference says: HMAC-SHA256 of the body with the key, sent as sha256=<MAC>. */
const signed = (body: object, by = secret, prefix = 'sha256=') => {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'X-Signature':
				prefix + createHmac('sha256', by).update(rawBody).digest('hex'),
		} as Record<string, string>,
	};
};
// The sample in https://docs.kisi.io/platform/apis/webhooks/track_unlocks, with the fields the reference adds.
const event = {
	uuid: 'd7cf0237-a492-4e5d-b20c-f58fc3ef4eff',
	actor_type: 'User',
	actor_id: 7,
	actor_name: 'private name',
	actor_email: 'private@example.com',
	authenticated_by_type: 'Card',
	authenticated_by_id: 9,
	object_type: 'Lock',
	object_id: 5678,
	object_name: 'private door',
	organization_id: 1,
	place_id: 2,
	success: true,
	type: 'lock.unlock',
	error_code: null,
	error_message: null,
	created_at: '2022-10-06T13:49:35Z',
};

test('accepts what Kisi signs, and names it', async () => {
	for (const request of [signed(event), signed(event, secret, '')]) {
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBe('lock.unlocked');
		expect(
			await contract.verify(
				{ ...request, rawBody: request.rawBody.replace('5678', '5679') },
				secret,
			),
		).toBe(false);
	}
	const good = signed(event);
	for (const bad of [
		signed(event, 'other'),
		signed(event, secret, 'sha1='),
		{ ...good, headers: {} },
		{ ...good, rawBody: undefined },
		{ ...good, headers: { ...good.headers, 'x-signature': 'sha256=00' } },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(signed(event, ' '), ' ')).toBe(false);
	expect(
		contract.eventName(signed({ ...event, type: 'camera.create' })),
	).toBeNull();
});

test('hands on ids and results, without names and emails', async () => {
	expect(Object.keys(plugin.webhookSchemas!)).toHaveLength(31);
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			kisi({
				...options,
				webhookHooks: {
					lock: {
						unlocked: {
							before: (ctx, args) => {
								seen(args.payload);
								return { ctx, args };
							},
						},
					},
				},
			}),
		],
	});
	const base = {
		event: 'lock.unlock',
		uuid: event.uuid,
		createdAt: event.created_at,
		objectType: 'Lock',
		objectId: 5678,
		placeId: 2,
		organizationId: 1,
	};
	for (const [body, expected] of [
		[
			event,
			{
				...base,
				success: true,
				actorType: 'User',
				actorId: 7,
				credentialType: 'Card',
				credentialId: 9,
			},
		],
		// An exit button has no actor, and a refusal has a code.
		[
			{
				...event,
				actor_type: null,
				actor_id: null,
				authenticated_by_type: null,
				authenticated_by_id: null,
				success: false,
				error_code: '34ffaa',
			},
			{ ...base, success: false, errorCode: '34ffaa' },
		],
	] as const) {
		seen.mockClear();
		const { headers, rawBody } = signed(body);
		const result = await processWebhook(corsair, headers, rawBody);
		expect(result).toMatchObject({
			plugin: 'kisi',
			action: 'lock.unlocked',
			response: { success: true },
		});
		expect(seen.mock.calls[0]![0]).toEqual(expected);
		expect(
			plugin.webhookSchemas!['lock.unlocked']!.payload!.safeParse(expected)
				.success,
		).toBe(true);
	}
});

test('hands on no code of a card that an event carries', async () => {
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			kisi({
				...options,
				webhookHooks: {
					card: {
						assigned: {
							before: (ctx, args) => {
								seen(args);
								return { ctx, args };
							},
							after: (_ctx, response) => seen(response),
						},
					},
				},
			}),
		],
	});
	const codes = {
		uid: 'secret-code',
		token: 'secret-code',
		card_id: 990078,
		card_number: 990077,
		facility_code: 990079,
		two_factor_pin: 'secret-code',
		secret: 'secret-code',
	};
	const { headers, rawBody } = signed({
		...event,
		type: 'card.assign',
		object_type: 'Card',
		object_name: 'secret-code',
		message: 'secret-code',
		...codes,
		object: { id: 5678, ...codes },
		details: { card: codes, pins: [codes] },
	});
	const result = await processWebhook(corsair, headers, rawBody);
	expect(result).toMatchObject({
		action: 'card.assigned',
		response: { success: true },
	});
	expect(seen).toHaveBeenCalledTimes(2);
	expect(seen.mock.calls[1]![0]).toMatchObject({ data: { objectId: 5678 } });
	expect(JSON.stringify([result.response, seen.mock.calls])).not.toMatch(
		/secret-code|9900/,
	);
});

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const ctx = { key: JSON.stringify({ key: 'fixture-key' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	type Row = Record<string, string | number | boolean | string[]> & {
		id: number;
	};
	let rows: Row[];
	let sent: string[];
	let nextId: number;
	beforeEach(() => {
		sent = [];
		nextId = 99;
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			const id = Number(url.pathname.split('/')[2]);
			sent.push(`${init?.method} ${id || ''}`.trim());
			const body = init?.body
				? JSON.parse(String(init.body)).integration
				: undefined;
			const own = rows.find((one) => one.id === id);
			if (init?.method === 'GET')
				return Response.json(
					id ? own : rows.map(({ url: _url, ...rest }) => rest),
				);
			if (init?.method === 'DELETE') rows = rows.filter((one) => one.id !== id);
			else if (init?.method === 'PATCH') Object.assign(own!, body);
			else {
				const made = { id: nextId++, ...body };
				rows.push(made);
				return Response.json(made);
			}
			return new Response(null, { status: 204 });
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
	const ours = (id: number, url = target): Row => ({
		id,
		type: 'event_webhook',
		name: 'Corsair events',
		url,
		enabled: true,
	});

	test('makes one webhook with the key Hub chose', async () => {
		rows = [
			{ id: 1, type: 'event_webhook', name: 'Mine', url: target },
			{ id: 2, type: 'braxos_elevator', name: 'Corsair events' },
			ours(3, `${target}?tenant=b`),
		];
		expect(await subscribe()).toEqual({ vendorId: `99 ${target}` });
		// The second look finds what a setup on another server made in the meantime.
		expect(sent).toEqual(['GET', 'GET 3', 'POST', 'GET', 'GET 3', 'GET 99']);
		expect(rows[3]).toMatchObject({
			type: 'event_webhook',
			enabled: true,
			url: target,
			signature_key: secret,
		});
		expect(rows[3]!.enabled_events).toHaveLength(31);
	});
	test('sets its own webhook right again and removes a second one', async () => {
		rows = [ours(5), { ...ours(4), enabled: false }];
		expect(await subscribe({ vendorId: `4 ${target}` })).toEqual({
			vendorId: `4 ${target}`,
		});
		expect(sent).toEqual(['GET', 'GET 5', 'GET 4', 'PATCH 4', 'DELETE 5']);
		expect(rows).toEqual([
			expect.objectContaining({ id: 4, enabled: true, signature_key: secret }),
		]);
	});
	test('two setups in one process leave one webhook', async () => {
		rows = [];
		const both = await Promise.all([subscribe(), subscribe()]);
		expect(both).toEqual(Array(2).fill({ vendorId: `99 ${target}` }));
		expect(rows.map(({ id }) => id)).toEqual([99]);
	});
	test('two setups on two servers leave one webhook', async () => {
		rows = [];
		// Each server has its own copy of the plugin, so they can't wait for each other.
		const servers: (typeof contract)[] = [];
		while (servers.length < 2)
			await jest.isolateModulesAsync(async () => {
				const copy = await import('./index');
				servers.push(copy.kisi(options).webhookContract!);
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
		const results = await Promise.all(
			servers.map((server) =>
				server.subscribe!(ctx, { target, secret, resource: '' } as never),
			),
		);
		expect(sent.filter((call) => call === 'POST')).toHaveLength(2);
		expect(results).toEqual(Array(2).fill({ vendorId: `99 ${target}` }));
		expect(rows).toEqual([
			expect.objectContaining({ id: 99, signature_key: secret }),
		]);
	});
	test('goes on after a setup that failed', async () => {
		rows = [];
		mock.mockResolvedValueOnce(new Response('{}', { status: 500 }));
		const [first, second] = await Promise.allSettled([
			subscribe(),
			subscribe(),
		]);
		expect(first.status).toBe('rejected');
		expect(second.status).toBe('fulfilled');
		expect(rows).toHaveLength(1);
	});
	test('deletes only what is at its own address', async () => {
		// Somebody gave the second one another name.
		rows = [
			ours(5, 'https://hub.example/webhooks/other'),
			{ ...ours(6), name: 'Doors' },
		];
		await contract.unsubscribe!(ctx, { vendorId: `5 ${target}` } as never);
		expect(rows).toHaveLength(2);
		await contract.unsubscribe!(ctx, { vendorId: `6 ${target}` } as never);
		expect(rows.map(({ id }) => id)).toEqual([5]);
	});
	test('takes a webhook that was deleted in the meantime as gone', async () => {
		rows = [ours(5)];
		mock.mockReset();
		mock.mockResolvedValueOnce(new Response('{}', { status: 404 }));
		await contract.unsubscribe!(ctx, { vendorId: `5 ${target}` } as never);
		expect(mock).toHaveBeenCalledTimes(1);
	});
	test('says that an administrator is needed', async () => {
		mock.mockReset().mockResolvedValueOnce(new Response('{}', { status: 403 }));
		await expect(subscribe()).rejects.toMatchObject({ code: 'needs_admin' });
	});
});
