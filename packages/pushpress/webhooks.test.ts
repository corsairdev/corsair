import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { pushpress } from './index';

const plugin = pushpress();
const contract = plugin.webhookContract!;
const secret = 'a made up secret';
const sign = (data: object, by = secret) =>
	createHmac('sha256', by).update(JSON.stringify(data)).digest('hex');
const delivery = (
	value: { event?: string; created?: number; data: object },
	by = secret,
) => ({
	rawBody: JSON.stringify(value),
	query: {},
	url: 'https://hooks.example.org/a',
	headers: {
		'content-type': 'application/json',
		'webhook-signature': sign(value.data, by),
	} as Record<string, string>,
});

// Written after the types of the official SDK, which has no example payloads.
const appointment = {
	id: 'ap1',
	type: { name: 'Free Intro' },
	companyId: 'gym1',
	isLateCancel: true,
	customerId: 'cu1',
	startTimestamp: 1796108400,
	staffId: 'st1',
};
const checkin = {
	id: 'ch1',
	customer: 'cu1',
	company: 'gym1',
	timestamp: 1796108100,
	enrollmentId: null,
	name: 'Morning Class',
	typeId: 'ty1',
	classId: 'cl1',
	source: 'kiosk',
	result: 'failure',
	failureReason: 'private',
	type: { id: 'ty1', name: 'Strength' },
	kind: 'class',
	role: 'attendee',
};
const customer = {
	id: 'cu1',
	companyId: 'gym1',
	name: { first: 'private', last: 'private', nickname: null },
	gender: null,
	dob: '1990-04-12',
	email: 'private@example.org',
	phone: '+15550101',
	role: 'lead',
};
const enrollment = {
	id: 'en1',
	customerId: 'cu1',
	companyId: 'gym1',
	planId: 'pl1',
	status: 'paused',
	startDate: '2026-01-05',
	entitlements: [],
};
const reservation = {
	id: 're1',
	reservedId: 'cl1',
	customerId: 'cu1',
	companyId: 'gym1',
	registrationTimestamp: 1796083200,
	status: 'canceled',
	checkin: null,
};
const visit = {
	id: 'ch1',
	companyId: 'gym1',
	customerId: 'cu1',
	kind: 'class',
	result: 'failure',
	role: 'attendee',
	classId: 'cl1',
	time: 1796108100,
};
const person = { id: 'cu1', companyId: 'gym1', role: 'lead' };
const plan = {
	id: 'en1',
	companyId: 'gym1',
	customerId: 'cu1',
	planId: 'pl1',
	status: 'paused',
};
const booking = {
	id: 're1',
	companyId: 'gym1',
	customerId: 'cu1',
	reservedId: 'cl1',
	status: 'canceled',
	time: 1796083200,
};
const meeting = {
	id: 'ap1',
	companyId: 'gym1',
	customerId: 'cu1',
	staffId: 'st1',
	start: 1796108400,
	lateCancel: true,
};
const samples: [string, string, object, object][] = [
	['appointment.scheduled', 'appointment.scheduled', appointment, meeting],
	['appointment.rescheduled', 'appointment.rescheduled', appointment, meeting],
	['appointment.noshowed', 'appointment.noShowed', appointment, meeting],
	['appointment.canceled', 'appointment.canceled', appointment, meeting],
	['checkin.created', 'checkin.created', checkin, visit],
	['checkin.updated', 'checkin.updated', checkin, visit],
	['checkin.failed', 'checkin.failed', checkin, visit],
	[
		'checkin.deleted',
		'checkin.deleted',
		{ id: 'ch1', customerId: 'cu1', companyId: 'gym1' },
		{ id: 'ch1', customerId: 'cu1', companyId: 'gym1' },
	],
	[
		'class.canceled',
		'class.canceled',
		{
			id: 'cl1',
			coachUuid: 'st1',
			assistantCoachUuid: null,
			company: 'gym1',
			title: 'private',
			start: 1796108400,
			end: 1796112000,
		},
		{
			id: 'cl1',
			companyId: 'gym1',
			staffId: 'st1',
			start: 1796108400,
			end: 1796112000,
		},
	],
	['customer.created', 'customer.created', customer, person],
	['customer.details.changed', 'customer.detailsChanged', customer, person],
	['customer.status.changed', 'customer.statusChanged', customer, person],
	[
		'customer.deleted',
		'customer.deleted',
		{ id: 'cu1', companyId: 'gym1' },
		{ id: 'cu1', companyId: 'gym1' },
	],
	['enrollment.created', 'enrollment.created', enrollment, plan],
	['enrollment.status.changed', 'enrollment.statusChanged', enrollment, plan],
	['enrollment.deleted', 'enrollment.deleted', { id: 'en1' }, { id: 'en1' }],
	['reservation.created', 'reservation.created', reservation, booking],
	['reservation.waitlisted', 'reservation.waitlisted', reservation, booking],
	['reservation.canceled', 'reservation.canceled', reservation, booking],
];
const names = samples.map(([event]) => event);
type Handler = {
	handler(ctx: object, request: object): Promise<{ data: object }>;
};
const handle = (path: string, value: { data: object }) => {
	const [group = '', name = ''] = path.split('.');
	const tree = plugin.webhooks as object as Record<
		string,
		Record<string, Handler>
	>;
	return tree[group]![name]!.handler(
		{ key: secret },
		{ ...delivery(value), payload: value },
	);
};
const receive = (event: string, data: object, by = secret, hooks = {}) => {
	const corsair = createCorsair({
		plugins: [pushpress({ webhookSecret: secret, webhookHooks: hooks })],
	});
	const { headers, rawBody } = delivery(
		{ event, created: 1796108400, data },
		by,
	);
	return processWebhook(corsair, headers, rawBody);
};

it.each(samples)('reads %s as %s', async (event, path, data, expected) => {
	const value = { event, created: 1796108400, data };
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(await receive(event, data)).toMatchObject({
		plugin: 'pushpress',
		action: path,
		response: { success: true },
	});
	const { data: seen } = await handle(path, value);
	expect(seen).toMatchObject({ event, created: 1796108400, ...expected });
	// Nothing beyond the ids and states above.
	expect(
		Object.entries(seen)
			.filter(([, value]) => value != null)
			.map(([name]) => name)
			.sort(),
	).toEqual(['created', 'event', ...Object.keys(expected)].sort());
	const { payload } = plugin.webhookSchemas![path]!;
	expect(payload!.safeParse(seen).success).toBe(true);
});

it('keeps an event with an odd field', async () => {
	const data = { ...checkin, timestamp: 'x', customer: 7 };
	const value = { event: 'checkin.created', created: 1796108400, data };
	await expect(handle('checkin.created', value)).resolves.toMatchObject({
		success: true,
		data: { id: 'ch1', time: undefined, customerId: undefined },
	});
});

it('refuses a changed record, another secret, and a missing or doubled header', async () => {
	const value = { event: 'customer.created', created: 1, data: customer };
	const good = delivery(value);
	const signature = good.headers['webhook-signature']!;
	expect(await contract.verify(good, secret)).toBe(true);
	for (const [request, by] of [
		[{ ...good, rawBody: good.rawBody.replace('lead', 'admin') }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[
			{ ...good, headers: { ...good.headers, 'Webhook-Signature': signature } },
			secret,
		],
		[{ ...good, headers: { 'webhook-signature': signature.slice(2) } }, secret],
		[{ ...good, rawBody: 'x' }, secret],
		[{ ...good, rawBody: '{}' }, secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	const result = await receive('customer.created', customer, 'another');
	expect(result.response).toMatchObject({ success: false, statusCode: 401 });
});

it('leaves alone what is not one of its events', () => {
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const value = { event: 'customer.created', created: 1, data: customer };
	const { headers } = delivery(value);
	expect(matches(headers, value)).toBe(true);
	expect(matches({}, value)).toBe(false);
	for (const other of [
		{ ...value, event: 'app.installed' },
		{ ...value, data: {} },
		{ hello: 'world' },
	]) {
		expect(matches(headers, other)).toBe(false);
		expect(
			contract.eventName({
				...delivery(value),
				rawBody: JSON.stringify(other),
			}),
		).toBeNull();
	}
});

describe('hooks of your own', () => {
	it('get ids and states, and hand on what they change', async () => {
		const seen = jest.fn();
		const after = jest.fn();
		await receive('customer.created', customer, secret, {
			customer: {
				created: {
					before: (ctx: object, args: { payload: object }) => {
						seen(args.payload);
						return {
							ctx,
							args: { ...args, payload: { ...args.payload, role: 'member' } },
							continue: true,
						};
					},
					after: (_: object, response: { data: object }) =>
						after(response.data),
				},
			},
		});
		expect(seen).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(seen.mock.calls)).not.toContain('private');
		expect(after).toHaveBeenCalledWith(
			expect.objectContaining({ id: 'cu1', role: 'member' }),
		);
	});

	it('never see a delivery with a wrong signature', async () => {
		const before = jest.fn();
		const result = await receive('customer.created', customer, 'another', {
			customer: { created: { before } },
		});
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
	});
});

describe('setting up a webhook', () => {
	const ctx = { key: JSON.stringify({ key: 'fixture', companyId: 'gym1' }) };
	const target = 'https://hooks.example.org/ours';
	const hook = (id: string, more = {}) => ({
		id,
		url: target,
		eventTypes: names,
		active: true,
		signingSecret: `secret of ${id}`,
		...more,
	});
	let there: ReturnType<typeof hook>[];
	/** What another setup saves at the same moment. */
	let late: ReturnType<typeof hook>[];
	let calls: string[];
	let failing: string | undefined;
	/** What someone changes between the look at the webhooks and the change. */
	let meanwhile: object;
	beforeEach(() => {
		meanwhile = {};
		calls = [];
		late = [];
		failing = undefined;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			expect(init?.headers).toMatchObject({
				'API-KEY': 'fixture',
				'company-id': 'gym1',
			});
			const path = new URL(String(url)).pathname.replace('/v3/webhooks', '');
			const call = `${init?.method} ${path}`;
			if (init?.method !== 'GET') calls.push(call);
			if (call === failing) return new Response(null, { status: 500 });
			const id = path.split('/')[1];
			const sent = init?.body && JSON.parse(String(init.body));
			if (init?.method === 'POST') {
				expect(sent).toEqual({ url: target, eventTypes: names });
				const made = hook(
					there.some((one) => one.id === 'new') ? 'new 2' : 'new',
				);
				there = [...there, ...late, made];
				return Response.json(made, { status: 201 });
			}
			if (init?.method === 'DELETE') {
				const found = there.some((one) => one.id === id);
				there = there.filter((one) => one.id !== id);
				return new Response(null, { status: found ? 204 : 404 });
			}
			if (init?.method === 'PATCH') {
				there = there.map((one) =>
					one.id === id
						? { ...one, ...meanwhile, ...(sent || { active: true }) }
						: one,
				);
				return sent
					? Response.json(there.find((one) => one.id === id))
					: new Response(null, { status: 204 });
			}
			return Response.json({ data: there });
		});
	});
	afterEach(() => jest.restoreAllMocks());
	const subscribe = (current?: { vendorId: string }) =>
		contract.subscribe!(ctx, { target, secret: 'hub', resource: '', current });
	const saved = (id: string) => ({
		vendorId: `${id} ${target}`,
		secret: `secret of ${id}`,
	});
	const ids = () => there.map(({ id }) => id);
	const mine = { url: 'https://example.org/mine' };

	it('makes one', async () => {
		there = [hook('a', mine)];
		await expect(subscribe()).resolves.toEqual(saved('new'));
		expect(ids()).toEqual(['a', 'new']);
	});

	it('takes the one that is there as it is', async () => {
		there = [hook('b')];
		await expect(subscribe()).resolves.toEqual(saved('b'));
		expect(calls).toEqual([]);
	});

	it('adds missing events and turns it on again', async () => {
		there = [hook('b', { active: false, eventTypes: ['checkin.created'] })];
		await expect(subscribe({ vendorId: `b ${target}` })).resolves.toEqual(
			saved('b'),
		);
		expect(calls).toEqual(['PATCH /b', 'PATCH /b/activate']);
		expect(there).toEqual([hook('b')]);
	});

	it('takes the secret and the address from the answer to its change', async () => {
		there = [hook('b', { eventTypes: ['checkin.created'] })];
		meanwhile = { signingSecret: 'newer secret' };
		await expect(subscribe({ vendorId: `b ${target}` })).resolves.toEqual({
			vendorId: `b ${target}`,
			secret: 'newer secret',
		});
		there = [hook('b', { eventTypes: ['checkin.created'], active: false })];
		meanwhile = mine;
		await expect(subscribe({ vendorId: `b ${target}` })).rejects.toThrow(
			'moved to another address',
		);
		// It is not turned on for the other address.
		expect(calls).toEqual(['PATCH /b', 'PATCH /b']);
	});

	it('keeps the saved one and removes a second one', async () => {
		there = [hook('b'), hook('c')];
		await expect(subscribe({ vendorId: `c ${target}` })).resolves.toEqual(
			saved('c'),
		);
		expect(ids()).toEqual(['c']);
	});

	it('works when the second one cannot be removed', async () => {
		there = [hook('b'), hook('c')];
		failing = 'DELETE /c';
		await expect(subscribe({ vendorId: `b ${target}` })).resolves.toEqual(
			saved('b'),
		);
		expect(calls).toEqual(['DELETE /c']);
	});

	it('leaves the webhook of another setup at the same moment', async () => {
		there = [];
		late = [hook('later')];
		await expect(subscribe()).resolves.toEqual(saved('new'));
		expect(ids()).toEqual(['later', 'new']);
		// A setup that starts before either is saved keeps both too.
		await expect(subscribe()).resolves.toEqual(saved('later'));
		expect(calls).toEqual(['POST ']);
		// The next one knows which of them counts.
		await expect(subscribe({ vendorId: `new ${target}` })).resolves.toEqual(
			saved('new'),
		);
		expect(ids()).toEqual(['new']);
	});

	it('gives two setups that overlap a webhook that stays', async () => {
		there = [];
		const both = await Promise.all([subscribe(), subscribe()]);
		// Both looked before either made one.
		expect(calls).toEqual(['POST ', 'POST ']);
		expect(both).toEqual([saved('new'), saved('new 2')]);
		// Either of them can be the one that gets saved.
		expect(ids()).toEqual(['new', 'new 2']);
	});

	it('removes every one at its own address, and no other', async () => {
		there = [hook('a', mine), hook('b'), hook('c')];
		await contract.unsubscribe!(ctx, { vendorId: `b ${target}`, resource: '' });
		expect(ids()).toEqual(['a']);
		await contract.unsubscribe!(ctx, { vendorId: `b ${target}`, resource: '' });
		expect(ids()).toEqual(['a']);
	});
});
