import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { productive } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			productive({
				webhookSecret: secret,
				webhookHooks: { task: { changed: { after } } },
			}),
		],
	});

	const rawBody = JSON.stringify({
		object: {
			data: {
				id: '77',
				type: 'tasks',
				attributes: {
					title: 'private@example.org',
					created_at: '2026-11-20T10:00:00Z',
					updated_at: '2026-11-22T10:00:00Z',
				},
				relationships: {},
			},
		},
	});
	const headers = {
		'Productive-Signature':
			't=1629793288,s=' +
			createHmac('sha256', secret)
				.update('1629793288.' + rawBody)
				.digest('hex'),
	};
	const expected = {
		kind: 'tasks',
		id: '77',
		createdAt: '2026-11-20T10:00:00Z',
		updatedAt: '2026-11-22T10:00:00Z',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('task.changed');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});
const deliver = (body: object, key = secret, gap = ',') => {
	const rawBody = JSON.stringify(body);
	return {
		headers: {
			'productive-signature':
				't=1629793288' +
				gap +
				's=' +
				createHmac('sha256', key)
					.update('1629793288.' + rawBody)
					.digest('hex'),
		},
		rawBody,
		query: {},
		url: 'https://example.org',
	};
};
const task = { object: { data: { id: '77', type: 'tasks', attributes: {} } } };
it('accepts any of the saved secrets, with a comma or a space in the header', async () => {
	for (const gap of [',', ' '])
		expect(await contract.verify(deliver(task, 'b', gap), 'a b c')).toBe(true);
	expect(await contract.verify(deliver(task, 'd'), 'a b c')).toBe(false);
	expect(await contract.verify(deliver(task), '')).toBe(false);
	const req = deliver(task);
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
});
it('tells budgets from deals and ignores other records', () => {
	const name = (data: object) =>
		contract.eventName(
			deliver({ object: { data: { id: 1, attributes: {}, ...data } } }),
		);
	expect(name({ type: 'deals', attributes: { budget: false } })).toBe(
		'deal.changed',
	);
	expect(name({ type: 'deals', attributes: { budget: true } })).toBe(
		'budget.changed',
	);
	expect(name({ type: 'constructor' })).toBeNull();
	expect(contract.eventName(deliver({ data: { id: 1 } }))).toBeNull();
});
describe('webhook setup', () => {
	const key = JSON.stringify({ key: 'fixture', organizationId: '42' }),
		target = 'https://hub.example.org/hook?c=1';
	const req = { target, secret: 'unused', resource: '' };
	const hook = (id: number, event_id: number, more = {}) => ({
		id: String(id),
		type: 'webhooks',
		attributes: {
			name: 'Corsair',
			event_id,
			target_url: target,
			signature_token: 's' + id,
			deactivated_at: null,
			...more,
		},
	});
	const mine = (ids: string) =>
		'42:' +
		createHash('sha256').update(target).digest('hex').slice(0, 16) +
		':' +
		ids;
	// A small stand-in for the vendor. failAt makes one create fail.
	const vendor = (have: ReturnType<typeof hook>[], failAt = 0) => {
		let next = 100;
		return jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url, init) => {
				const path = new URL(String(url)).pathname
					.split('/')
					.slice(4)
					.join('/');
				if (init?.method === 'GET')
					return Response.json({ data: have, links: {} });
				if (init?.method === 'POST') {
					if (failAt && next - 99 === failAt)
						return Response.json(
							{ errors: [{ status: '403', title: 'Access Denied' }] },
							{ status: 403 },
						);
					return Response.json(
						{
							data: hook(
								next,
								JSON.parse(String(init.body)).data.attributes.event_id,
							),
						},
						{ status: 201, headers: { x: String(next++) } },
					);
				}
				return init?.method === 'DELETE'
					? new Response(null, { status: 204 })
					: Response.json({ data: hook(Number(path), 1) });
			});
	};
	const calls = (mock: ReturnType<typeof vendor>, method: string) =>
		mock.mock.calls.filter(([, init]) => init?.method === method);
	afterEach(() => {
		jest.restoreAllMocks();
	});
	it('makes one webhook for each event and saves every secret', async () => {
		const mock = vendor([]);
		const made = await contract.subscribe!({ key }, req);
		const events = calls(mock, 'POST').map(
			([, init]) => JSON.parse(String(init?.body)).data.attributes.event_id,
		);
		expect(new Set(events).size).toBe(33);
		expect(made.vendorId.split(',')).toHaveLength(33);
		expect(made.vendorId.startsWith(mine('100,'))).toBe(true);
		expect(made.secret!.split(' ')[0]).toBe('s100');
	});
	it('keeps what works, turns on what stopped and makes only what is missing', async () => {
		const mock = vendor([
			hook(1, 1),
			hook(2, 24, { deactivated_at: '2026-01-01T00:00:00Z' }),
			hook(3, 2, { target_url: 'https://other.example.org' }),
		]);
		const made = await contract.subscribe!({ key }, req);
		expect(calls(mock, 'POST')).toHaveLength(31);
		expect(calls(mock, 'PATCH').map(([url]) => String(url))).toEqual([
			'https://api.productive.io/api/v2/webhooks/2/activate',
		]);
		expect(calls(mock, 'DELETE')).toHaveLength(0);
		expect(made.vendorId.startsWith(mine('1,2,100'))).toBe(true);
		expect(made.secret!.startsWith('s1 s2 s100')).toBe(true);
	});
	it('removes only the new ones after a failure and says what is needed', async () => {
		const mock = vendor([hook(1, 1)], 3);
		await expect(contract.subscribe!({ key }, req)).rejects.toMatchObject({
			code: 'needs_admin',
		});
		expect(
			calls(mock, 'DELETE').map(([url]) => String(url).split('/').at(-1)),
		).toEqual(['100', '101']);
	});
	it('takes everything new down when a secret is missing, and clears leftovers without one', async () => {
		const mock = vendor([hook(1, 1), hook(5, 24, { signature_token: null })]);
		const made = await contract.subscribe!({ key }, req);
		expect(
			calls(mock, 'DELETE').map(([url]) => String(url).split('/').at(-1)),
		).toEqual(['5']);
		expect(made.vendorId.split(',')).toHaveLength(33);
		mock.mockRestore();
		const other = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_url, init) =>
				init?.method === 'GET'
					? Response.json({ data: [], links: {} })
					: init?.method === 'POST'
						? Response.json(
								{ data: hook(100, 1, { signature_token: null }) },
								{ status: 201 },
							)
						: new Response(null, { status: 204 }),
			);
		await expect(contract.subscribe!({ key }, req)).rejects.toThrow(
			'signing secret',
		);
		expect(calls(other, 'DELETE')).toHaveLength(1);
	});
	it('counts webhooks that are gone as removed', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json(
					{ errors: [{ status: '404', title: 'Record Not Found' }] },
					{ status: 404 },
				),
			);
		await contract.unsubscribe!(
			{ key },
			{ vendorId: mine('1,2'), resource: '' },
		);
		expect(mock).toHaveBeenCalledTimes(2);
		mock.mockImplementation(async () => Response.json({}, { status: 500 }));
		await expect(
			contract.unsubscribe!({ key }, { vendorId: mine('1'), resource: '' }),
		).rejects.toThrow();
	});
	it('keeps the new set when a leftover is gone already, and leaves other webhooks alone', async () => {
		const have = [
			hook(1, 1),
			hook(5, 24, { signature_token: null }),
			hook(6, 25, { signature_token: null, name: 'Our own sync' }),
			hook(7, 35),
		];
		for (const status of [404, 500]) {
			const mock = vendor(have),
				ordinary = mock.getMockImplementation()!;
			mock.mockImplementation(async (url, init) =>
				init?.method === 'DELETE'
					? Response.json(
							{ errors: [{ status: String(status), title: 'x' }] },
							{ status },
						)
					: ordinary(url, init),
			);
			const made = await contract.subscribe!({ key }, req);
			expect(made.secret!.split(' ')).toHaveLength(33);
			expect(
				calls(mock, 'DELETE').map(([url]) => String(url).split('/').at(-1)),
			).toEqual(['5']);
			mock.mockRestore();
		}
	});
	it('removes only webhooks that still send to us, in the organization they were made in', async () => {
		const answer = (address: string) =>
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (_url, init) =>
					init?.method === 'GET'
						? Response.json({ data: hook(1, 1, { target_url: address }) })
						: new Response(null, { status: 204 }),
				);
		let mock = answer(target);
		await contract.unsubscribe!(
			{ key },
			{ vendorId: mine('1,2'), resource: '' },
		);
		expect(calls(mock, 'DELETE')).toHaveLength(2);
		mock.mockClear();
		// Connected to another company since
		await contract.unsubscribe!(
			{ key },
			{ vendorId: mine('1,2').replace('42:', '7:'), resource: '' },
		);
		expect(mock).toHaveBeenCalledTimes(0);
		mock.mockRestore();
		mock = answer('https://other-tool.example.org/');
		await contract.unsubscribe!(
			{ key },
			{ vendorId: mine('1,2'), resource: '' },
		);
		expect(calls(mock, 'DELETE')).toHaveLength(0);
	});
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = [
		{
			object: {
				data: {
					id: '1',
					type: 'tasks',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'projects',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'deals',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'deals',
					attributes: { budget: true, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'invoices',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'payments',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'time_entries',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'bookings',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'expenses',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'people',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
		{
			object: {
				data: {
					id: '1',
					type: 'companies',
					attributes: { budget: false, updated_at: '2026-11-22T10:00:00Z' },
				},
			},
		},
	];
	const seen = new Set<string>();
	for (const body of bodies) {
		const rawBody = JSON.stringify(body);
		const path = contract.eventName({
			headers: {},
			rawBody,
			query: {},
			url: 'https://example.org',
		})!;
		const [group, action] = path.split('.');
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				productive({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			{
				'Productive-Signature':
					't=1629793288 s=' +
					createHmac('sha256', secret)
						.update('1629793288.' + rawBody)
						.digest('hex'),
			},
			rawBody,
		);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
