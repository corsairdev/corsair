import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { simplybook } from './index';

const secret = 'company-secret-key';
const options = {
	key: 'api_user_key_fixture',
	companyLogin: 'mycompany',
	userLogin: 'sam',
	baseUrl: 'https://user-api-v2.simplybook.me',
	webhookSecret: secret,
};
const plugin = simplybook(options);
const contract = plugin.webhookContract!;
const now = () => Math.floor(Date.now() / 1000);
// The fields SimplyBook.me lists for a booking delivery: https://simplybook.me/agents/setup.md
const body = (notification_type: string, time = now()) => ({
	booking_id: '4127',
	booking_hash: 'f0a1private',
	company: 'mycompany',
	notification_type,
	webhook_timestamp: time,
	signature_algo: 'sha256',
});
const delivery = (value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'x-signature': createHmac('sha256', by).update(rawBody).digest('hex'),
		},
	};
};

test.each([
	['create', 'booking.created'],
	['change', 'booking.changed'],
	['cancel', 'booking.cancelled'],
	['notify', 'booking.reminder'],
])('accepts a signed %s delivery', async (type, name) => {
	const request = delivery(body(type));
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			simplybook({
				...options,
				webhookHooks: {
					booking: {
						[name.split('.')[1]!]: {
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
	const result = await processWebhook(
		corsair,
		request.headers,
		request.rawBody,
	);
	expect(result).toMatchObject({ plugin: 'simplybook', action: name });
	const event = { event: type, bookingId: '4127', company: 'mycompany' };
	expect(result.response).toMatchObject({ success: true });
	expect(seen).toHaveBeenCalledWith(expect.objectContaining(event));
	// The hash opens the booking for whoever has it.
	expect(JSON.stringify(seen.mock.calls)).not.toContain('private');
	expect(
		plugin.webhookSchemas![name]!.payload!.safeParse(seen.mock.calls[0]![0])
			.success,
	).toBe(true);
});

test('refuses what SimplyBook.me did not sign just now', async () => {
	const good = delivery(body('create'));
	for (const bad of [
		delivery(body('create'), 'another key'),
		{ ...good, rawBody: good.rawBody.replace('4127', '4128') },
		{ ...good, headers: {} },
		{
			...good,
			headers: { ...good.headers, 'X-Signature': good.headers['x-signature'] },
		},
		delivery(body('create', now() - 301)),
		delivery(body('create', now() + 301)),
		delivery({ ...body('create'), webhook_timestamp: undefined }),
	])
		expect(await contract.verify(bad, secret)).toBe(false);
	expect(await contract.verify(good, ' ')).toBe(false);
	for (const other of ['', '[]', '{"client_id":5}', 'x'])
		expect(contract.eventName({ ...good, rawBody: other })).toBeNull();
});

describe('setup', () => {
	const target = 'https://hooks.example.org/a';
	const ctx = (more = {}) => ({
		key: JSON.stringify({ ...options, ...more }),
	});
	const request = { target, secret: 'unused', resource: '' };
	const mock = jest.spyOn(globalThis, 'fetch');
	// Webhooks as the account has them.
	let hooks: { id: number; url: string; event: string; is_active: boolean }[];
	const hook = (id: number, event: string, url = target, is_active = true) => ({
		id,
		url,
		event,
		is_active,
	});
	let fail: string | undefined;
	let stuck: number | undefined;
	beforeEach(() => {
		hooks = [];
		fail = undefined;
		stuck = undefined;
		let next = 100;
		mock.mockReset().mockImplementation(async (input, init) => {
			const { pathname, searchParams } = new URL(String(input));
			if (pathname === '/admin/auth') return Response.json({ token: 'one' });
			if (init?.method === 'GET')
				// Without is_active the list has the active ones only.
				return Response.json(
					hooks.filter(
						(h) => h.is_active === (searchParams.get('is_active') !== '0'),
					),
				);
			if (init?.method === 'DELETE') {
				const id = Number(pathname.split('/').at(-1));
				if (id === stuck) return Response.json({}, { status: 503 });
				if (!hooks.some((h) => h.id === id))
					return Response.json({ code: 404 }, { status: 404 });
				hooks = hooks.filter((h) => h.id !== id);
				return new Response('');
			}
			const { url, event } = JSON.parse(String(init?.body));
			if (event === fail) return Response.json({ code: 403 }, { status: 403 });
			const made = hook(next++, event, url);
			hooks.push(made);
			return Response.json(made);
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const ids = (...list: number[]) =>
		JSON.stringify(Object.fromEntries(list.map((id) => [id, target])));
	const events = () => hooks.map((h) => `${h.id} ${h.event}`);

	test('makes one webhook for each event and answers the key of the company', async () => {
		expect(await contract.subscribe!(ctx(), request)).toEqual({
			vendorId: ids(100, 101, 102),
			secret,
		});
		expect(events()).toEqual([
			'100 new_booking',
			'101 change_booking',
			'102 cancel_booking',
		]);
		// A second run changes nothing.
		expect(await contract.subscribe!(ctx(), request)).toMatchObject({
			vendorId: ids(100, 101, 102),
		});
		await contract.unsubscribe!(ctx(), {
			vendorId: ids(100, 101, 99),
			resource: '',
		});
		expect(events()).toEqual(['102 cancel_booking']);
	});

	test('keeps what works, adds what is missing, and leaves the webhooks of others', async () => {
		hooks = [
			hook(1, 'new_booking'),
			hook(2, 'new_booking', 'https://example.org/other'),
			hook(3, 'change_booking', target, false),
			hook(4, 'cancel_booking', 'https://hooks.example.org/old'),
		];
		expect(
			await contract.subscribe!(ctx(), {
				...request,
				current: {
					vendorId: JSON.stringify({
						1: target,
						3: target,
						4: 'https://hooks.example.org/old',
					}),
				},
			}),
		).toMatchObject({ vendorId: ids(1, 100, 101) });
		expect(events()).toEqual([
			'1 new_booking',
			'2 new_booking',
			'100 change_booking',
			'101 cancel_booking',
		]);
	});

	test('keeps the id of an old webhook it could not delete', async () => {
		hooks = [hook(4, 'new_booking', 'https://hooks.example.org/old')];
		stuck = 4;
		expect(
			await contract.subscribe!(ctx(), {
				...request,
				current: { vendorId: '{"4":"https://hooks.example.org/old"}' },
			}),
		).toMatchObject({
			vendorId: JSON.stringify({
				...JSON.parse(ids(100, 101, 102)),
				4: 'https://hooks.example.org/old',
			}),
		});
	});

	test('leaves a webhook with a saved id alone when its address is not ours', async () => {
		// After a new sign-in the ids can belong to another company.
		const theirs = [
			hook(1, 'new_booking', 'https://example.org/theirs'),
			hook(2, 'cancel_booking', 'https://example.org/theirs', false),
		];
		hooks = [...theirs];
		const current = { vendorId: ids(1, 2) };
		await contract.subscribe!(ctx(), { ...request, current });
		expect(hooks.slice(0, 2)).toEqual(theirs);
		await contract.unsubscribe!(ctx(), { ...current, resource: '' });
		expect(hooks.slice(0, 2)).toEqual(theirs);
		await contract.unsubscribe!(ctx(), {
			vendorId: ids(100, 101, 102),
			resource: '',
		});
		expect(hooks).toEqual(theirs);
		// An id saved without its address proves nothing.
		await contract.unsubscribe!(ctx(), { vendorId: '1,2', resource: '' });
		expect(hooks).toEqual(theirs);
	});

	test('removes that webhook on the next setup, before it counts', async () => {
		const old = 'https://hooks.example.org/old';
		hooks = [
			hook(4, 'new_booking', old),
			...[5, 6, 7, 8].map((id) =>
				hook(id, 'new_booking', `https://example.org/${id}`),
			),
		];
		const current = { vendorId: JSON.stringify({ 4: old }) };
		stuck = 4;
		await expect(
			contract.subscribe!(ctx(), { ...request, current }),
		).rejects.toMatchObject({ code: 'limit' });
		expect(hooks).toHaveLength(5);
		stuck = undefined;
		expect(
			await contract.subscribe!(ctx(), { ...request, current }),
		).toMatchObject({ vendorId: ids(100, 101, 102) });
		expect(events().slice(0, 4)).toEqual([
			'5 new_booking',
			'6 new_booking',
			'7 new_booking',
			'8 new_booking',
		]);
	});

	test('does not take a webhook that is off for a working one', async () => {
		for (const off of ['0', 'false', 0, false, null]) {
			hooks = [hook(1, 'new_booking')];
			// SimplyBook.me can send the flag as text, also in the list of active ones.
			const list = mock.getMockImplementation()!;
			mock.mockImplementation(async (input, init) =>
				init?.method === 'GET'
					? Response.json(
							hooks.map((h) => (h.id === 1 ? { ...h, is_active: off } : h)),
						)
					: list(input, init),
			);
			const { vendorId } = await contract.subscribe!(ctx(), request);
			expect(Object.keys(JSON.parse(vendorId))).not.toContain('1');
			expect(Object.keys(JSON.parse(vendorId))).toHaveLength(3);
			mock.mockImplementation(list);
		}
	});

	test('does not push out the webhook of someone else', async () => {
		hooks = [1, 2, 3, 4, 5].map((id) =>
			hook(id, 'new_booking', `https://example.org/${id}`),
		);
		await expect(contract.subscribe!(ctx(), request)).rejects.toMatchObject({
			code: 'limit',
		});
		expect(hooks).toHaveLength(5);
	});

	test('takes back what it made when a later step fails', async () => {
		fail = 'cancel_booking';
		await expect(contract.subscribe!(ctx(), request)).rejects.toMatchObject({
			code: 'missing_scope',
		});
		expect(hooks).toEqual([]);
	});

	test('asks for the secret key when it is not saved', async () => {
		await expect(
			contract.subscribe!(ctx({ webhookSecret: undefined }), request),
		).rejects.toMatchObject({ code: 'missing_scope' });
		expect(mock).not.toHaveBeenCalled();
	});
});
