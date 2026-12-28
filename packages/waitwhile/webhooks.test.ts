import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair, processWebhook } from 'corsair';
import { waitwhile } from './index';

const key = 'rUNbNyRdOC1FJm4rzVR5y1cs';
const address = 'https://hooks.example.org/a?b=1';
const secret = `${key} ${address}`;
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = waitwhile(options);
const contract = plugin.webhookContract!;
/** Signed as the reference says: base64 HMAC-SHA256 of the webhook address and the payload. */
const signed = (body: object, by = key, url = address) => {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		query: {},
		url: address,
		headers: {
			'Content-Type': 'application/json',
			'x-waitwhile-signature': createHmac('sha256', by)
				.update(Buffer.from(url + rawBody, 'utf-8'))
				.digest('base64'),
		} as Record<string, string>,
	};
};
type Event = {
	id: string;
	type: string;
	created: string;
	accountId: string;
	data?: Record<string, unknown>;
	before?: Record<string, unknown>;
	after?: Record<string, unknown>;
};
// The events in https://developers.waitwhile.com/docs/webhook-response-examples
const examples: Event[] = JSON.parse(
	readFileSync(join(__dirname, 'waitwhile-events.json'), 'utf8'),
);
const created = examples[0]!;

test('accepts a signed event and names it', async () => {
	const request = signed(created);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('visit.created');
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody.replace('WAITING', 'SERVING') },
			secret,
		),
	).toBe(false);
	// Without a saved address, the one the call came to counts.
	expect(await contract.verify(request, key)).toBe(true);
	// Behind a proxy the call seems to come to another address. The saved one counts.
	const moved = { ...request, url: 'http://10.0.0.1/a' };
	expect(await contract.verify(moved, secret)).toBe(true);
	expect(await contract.verify(moved, key)).toBe(false);
});

test('refuses another key or address, and a missing or doubled signature', async () => {
	const good = signed(created);
	for (const bad of [
		signed(created, 'other'),
		signed(created, key, 'https://hooks.example.org/other'),
		{ ...good, headers: {} },
		{ ...good, headers: { 'x-waitwhile-signature': 'abc' } },
		{ ...good, headers: { ...good.headers, 'X-Waitwhile-Signature': 'a' } },
		{ ...good, rawBody: undefined },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(good, ' ')).toBe(false);
	expect(contract.eventName(signed({ ...created, type: 'other' }))).toBeNull();
});

const run = async (event: Event, name: string) => {
	const [group, verb] = name.split('.');
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			waitwhile({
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
	const { headers, rawBody } = signed(event);
	expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
		plugin: 'waitwhile',
		action: name,
		response: { success: true },
	});
	const got = seen.mock.calls[0]![0];
	expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
		true,
	);
	return got;
};
const NAMES: Record<string, string> = {
	'visit.created': 'visit.created',
	'visit.updated': 'visit.changed',
	'visit.removed': 'visit.deleted',
	'message.created': 'message.created',
};

test('hands on every example of the documentation with ids only', async () => {
	expect(examples.length).toBeGreaterThanOrEqual(5);
	for (const event of examples) {
		const got = await run(event, NAMES[event.type]!);
		const about = event.data ?? event.after!;
		expect(got).toMatchObject({
			event: event.type,
			eventId: event.id,
			createdAt: event.created,
			accountId: event.accountId,
			locationId: about.locationId,
		});
		expect(Object.keys(got)).not.toEqual(
			expect.arrayContaining([
				expect.stringMatching(/name|phone|email|body|publicId/i),
			]),
		);
	}
	const kinds = new Set(examples.map(({ type }) => type));
	expect([...kinds].sort()).toEqual(Object.keys(NAMES).sort());
});

test('says what a visit was before, and reads the other events alike', async () => {
	const change = {
		id: 'e1',
		type: 'visit.updated',
		created: '2027-06-01T10:00:00.000Z',
		accountId: 'a1',
		before: { id: 'v1', state: 'WAITING', locationId: 'l1' },
		after: {
			id: 'v1',
			state: 'SERVING',
			locationId: 'l1',
			tags: ['VIP'],
			customerId: null,
		},
	};
	expect(await run(change as Event, 'visit.changed')).toEqual({
		event: 'visit.updated',
		eventId: 'e1',
		createdAt: '2027-06-01T10:00:00.000Z',
		accountId: 'a1',
		id: 'v1',
		locationId: 'l1',
		state: 'SERVING',
		previousState: 'WAITING',
		tags: ['VIP'],
	});
	for (const [type, name] of [
		['message.updated', 'message.changed'],
		['location-status.updated', 'locationStatus.changed'],
		['location.created', 'location.created'],
		['location.updated', 'location.changed'],
		['location.removed', 'location.deleted'],
	] as const)
		expect(contract.eventName(signed({ ...change, type }))).toBe(name);
	expect(Object.keys(plugin.webhookSchemas!)).toHaveLength(9);
});

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const ctx = { key: JSON.stringify({ key: 'fixture-key' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	type Hook = {
		id: string;
		url: string;
		secret?: string;
		eventTypes?: string[];
		isActive?: boolean;
	};
	let hooks: Hook[];
	let sent: string[];
	let stuck = false;
	beforeEach(() => {
		sent = [];
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			const id = url.pathname.split('/webhooks/')[1];
			sent.push(`${init?.method} ${id ?? ''}`.trim());
			if (init?.method === 'GET') {
				const from =
					hooks.findIndex(
						(hook) => hook.id === url.searchParams.get('startAfter'),
					) + 1;
				const results = hooks.slice(from, from + 100);
				return Response.json({ results, endAt: results.at(-1)?.id });
			}
			if (init?.method === 'DELETE') {
				if (stuck)
					return Response.json(
						{ statusCode: 403, errorCode: 'access_blocked' },
						{ status: 403 },
					);
				hooks = hooks.filter((hook) => hook.id !== id);
				return Response.json({ statusCode: 200 });
			}
			const body = JSON.parse(String(init?.body));
			const row = hooks.find((hook) => hook.id === id) ?? { id: 'new' };
			Object.assign(row, body);
			if (!id) hooks.push(row as Hook);
			return Response.json(row, { status: id ? 200 : 201 });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = (saved = 'made-by-hub', current?: { vendorId: string }) =>
		contract.subscribe!(ctx, {
			target,
			secret: saved,
			resource: '',
			current,
		} as never);

	test('makes one webhook and keeps its key with the address', async () => {
		hooks = [];
		const made = await subscribe();
		expect(made.vendorId).toBe(target);
		const [own, where] = made.secret!.split(' ');
		expect(own).toMatch(/^[a-zA-Z0-9]{24}$/);
		expect(where).toBe(target);
		expect(hooks[0]).toMatchObject({
			url: target,
			secret: own,
			isActive: true,
		});
		expect(hooks[0]!.eventTypes).toHaveLength(9);
		// Hub runs setup again: the same webhook stays, with the same key.
		sent = [];
		hooks[0]!.isActive = false;
		expect(await subscribe(made.secret, { vendorId: target })).toEqual(made);
		expect(sent).toEqual(['GET', 'POST new']);
		expect(hooks[0]!.isActive).toBe(true);
	});
	test('finds its webhook on a later page, and removes a double', async () => {
		hooks = Array.from({ length: 120 }, (_, i) => ({
			id: `h${i}`,
			url: `https://example.org/${i}`,
		}));
		hooks.push({ id: 'one', url: target }, { id: 'two', url: target });
		await subscribe();
		expect(sent).toEqual(['GET', 'GET', 'POST one', 'DELETE two']);
		expect(hooks).toHaveLength(121);
	});
	test('keeps a working setup when a double cannot be removed', async () => {
		hooks = [
			{ id: 'one', url: target },
			{ id: 'two', url: target },
		];
		stuck = true;
		const made = await subscribe();
		stuck = false;
		expect(sent).toEqual(['GET', 'POST one', 'DELETE two']);
		expect(made.secret).toBe(`${hooks[0]!.secret} ${target}`);
	});
	test('removes only the webhooks at its own address', async () => {
		hooks = [
			{ id: 'a', url: target },
			{ id: 'b', url: `${target}?c` },
		];
		await contract.unsubscribe!(ctx, { vendorId: target } as never);
		expect(hooks.map(({ id }) => id)).toEqual(['b']);
	});
	test('says when the user of the key may not do it', async () => {
		mock.mockReset().mockResolvedValueOnce(new Response('{}', { status: 403 }));
		await expect(subscribe()).rejects.toMatchObject({ code: 'needs_admin' });
	});
});
