import { createHmac } from 'node:crypto';
import { fireflyiii } from './index';

const plugin = fireflyiii();
const contract = plugin.webhookContract!;
const secret = 'abcdefghijklmnopqrstuvwx';
const now = () => String(Math.floor(Date.now() / 1000));
const delivery = (value: object, by = secret, time = now()) => {
	const rawBody = JSON.stringify(value);
	const signature = createHmac('sha3-256', by)
		.update(`${time}.${rawBody}`)
		.digest('hex');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'user-agent': 'FireflyIII/6.7.23',
			signature: `t=${time},v1=${signature}`,
		} as Record<string, string>,
	};
};
// Cut from what Firefly III 6.7.23 sent.
const uuid = 'a0b459d7-ac59-4d43-b810-9cd1dcba7d22';
const split = {
	user: 1,
	transaction_journal_id: '220',
	type: 'transfer',
	date: '2027-01-26T00:00:00+01:00',
	currency_code: 'EUR',
	foreign_currency_code: null,
	amount: '100.00',
	description: 'Holiday savings',
	source_name: 'Checking',
	notes: null,
};
const sample = {
	uuid,
	user_id: 1,
	user_group_id: 1,
	trigger: 'UPDATE_TRANSACTION',
	response: 'TRANSACTIONS',
	url: 'https://hooks.example.org/a',
	version: 'v0',
	content: { id: 163, group_title: null, transactions: [split], links: [] },
};
const budget = {
	...sample,
	trigger: 'STORE_BUDGET',
	response: 'BUDGET',
	content: { id: '34', name: 'Groceries', active: true, notes: null },
};
const handle = (value: object, by = secret) =>
	plugin.webhooks!.transaction.updated.handler(
		{ key: secret } as never,
		{ ...delivery(value, by), payload: value } as never,
	);

it('accepts a signed delivery and hands over ids', async () => {
	const request = delivery(sample);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('transaction.updated');
	const reply = await handle(sample);
	expect(reply).toEqual({
		success: true,
		data: {
			event: 'UPDATE_TRANSACTION',
			uuid,
			id: '163',
			splits: [
				{ transaction_journal_id: '220', type: 'transfer', date: split.date },
			],
		},
	});
	expect(JSON.stringify(reply)).not.toMatch(/Holiday|100|Checking/);
	const { payload } = plugin.webhookSchemas!['transaction.updated']!;
	expect(payload!.safeParse(Object(reply).data).success).toBe(true);
});

it('checks a signature made by another program', async () => {
	// php -r 'echo hash_hmac("sha3-256", "1798196563.{}", "abcdefghijklmnopqrstuvwx");'
	jest.spyOn(Date, 'now').mockReturnValue(1798196563000);
	const headers = {
		signature:
			't=1798196563,v1=fb2725553c7315f2d083c48d918349e211769a27c514578a8d498b63faa70937',
	};
	const request = { ...delivery({}), rawBody: '{}', headers };
	expect(await contract.verify(request, secret)).toBe(true);
	jest.restoreAllMocks();
});

it.each([
	['STORE_TRANSACTION', 'transaction.created'],
	['DESTROY_TRANSACTION', 'transaction.deleted'],
	['STORE_BUDGET', 'budget.created'],
	['UPDATE_BUDGET', 'budget.updated'],
	['STORE_UPDATE_BUDGET_LIMIT', 'budget.limitChanged'],
	['DESTROY_BUDGET', 'budget.deleted'],
])('reads %s', (trigger, name) => {
	const value = { ...(trigger.includes('BUDGET') ? budget : sample), trigger };
	expect(contract.eventName(delivery(value))).toBe(name);
});

it('keeps an event with an odd field', async () => {
	const content = { id: 163, transactions: [{ type: 5 }] };
	await expect(
		handle({ ...sample, uuid: null, content }),
	).resolves.toMatchObject({
		success: true,
		data: { id: '163', uuid: undefined, splits: undefined },
	});
});

it('refuses a changed body, another secret, an old delivery, and a missing or doubled header', async () => {
	const good = delivery(sample);
	const old = String(Number(now()) - 3600);
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[delivery(sample, secret, old), secret],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: { ...good.headers, Signature: good.headers.signature! },
			},
			secret,
		],
		[
			{ ...good, headers: { ...good.headers, signature: `t=${now()},v1=` } },
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(handle(sample, 'another')).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('leaves alone what is not one of its events', () => {
	for (const other of [
		{ ...sample, trigger: 'SOMETHING_ELSE' },
		{ ...sample, content: [] },
		{ hello: 'world' },
	])
		expect(contract.eventName(delivery(other))).toBeNull();
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const { headers } = delivery(sample);
	expect(matches(headers, sample)).toBe(true);
	expect(matches({}, sample)).toBe(false);
	expect(matches({ ...headers, 'user-agent': 'other' }, sample)).toBe(false);
	expect(matches(headers, { hello: 'world' })).toBe(false);
});

describe('setting up a webhook', () => {
	const ctx = {
		key: JSON.stringify({
			baseUrl: 'https://firefly.example.org',
			key: 'fixture',
		}),
	};
	const target = 'https://hooks.example.org/ours';
	const hook = (id: string, change: object = {}) => ({
		type: 'webhooks',
		id,
		attributes: {
			title: 'Corsair 69f5fc9d4085a93c',
			url: target,
			active: true,
			triggers: ['ANY'],
			responses: ['RELEVANT'],
			deliveries: ['JSON'],
			secret,
			...change,
		},
	});
	let there: ReturnType<typeof hook>[];
	let calls: string[];
	let off: boolean;
	let refused: boolean;
	let gone: boolean;
	beforeEach(() => {
		calls = [];
		off = gone = refused = false;
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (address, init) => {
				const url = new URL(String(address));
				const path = url.pathname.replace('/api/v1/', '');
				calls.push(`${init?.method} ${path}`);
				const answer = (body: object, status = 200) =>
					new Response(JSON.stringify(body), { status });
				if (off) return answer({ message: 'Webhooks are not enabled.' }, 404);
				if (init?.method === 'GET') {
					// Two on a page.
					const page = Number(url.searchParams.get('page'));
					return answer({
						data: there.slice(page * 2 - 2, page * 2),
						meta: {
							pagination: { total_pages: Math.ceil(there.length / 2) || 1 },
						},
					});
				}
				if (init?.method === 'DELETE') {
					if (gone) there = [];
					// The server's own words for a webhook that is not there.
					return gone || refused
						? answer({ message: 'Unauthenticated.' }, 401)
						: new Response(null, { status: 204 });
				}
				const body = JSON.parse(String(init?.body));
				expect(body).toMatchObject({
					triggers: ['ANY'],
					responses: ['RELEVANT'],
					deliveries: ['JSON'],
					active: true,
				});
				if (init?.method === 'POST') expect(body.url).toBe(target);
				return answer({ data: hook(path.split('/')[1] ?? 'new', body) });
			});
	});
	afterEach(() => jest.restoreAllMocks());
	const subscribe = (current?: { vendorId: string }) =>
		contract.subscribe!(ctx, { target, secret: 'hub', resource: '', current });
	const saved = (id: string) => `${id}-69f5fc9d4085a93c`;
	const mine = hook('1', { url: 'https://example.org/mine' });

	it('makes one with the secret of the server', async () => {
		there = [mine];
		await expect(subscribe()).resolves.toEqual({
			vendorId: saved('new'),
			secret,
		});
		expect(calls).toEqual(['GET webhooks', 'POST webhooks']);
	});

	it('keeps the one it has, on any page', async () => {
		there = [mine, mine, hook('7')];
		await expect(subscribe({ vendorId: saved('7') })).resolves.toEqual({
			vendorId: saved('7'),
			secret,
		});
		expect(calls).toEqual(['GET webhooks', 'GET webhooks']);
	});

	it('switches its own on again', async () => {
		there = [hook('7', { active: false })];
		await expect(subscribe()).resolves.toEqual({
			vendorId: saved('7'),
			secret,
		});
		expect(calls.at(-1)).toBe('PUT webhooks/7');
	});

	it('leaves a webhook of someone else at the same address alone', async () => {
		there = [hook('7', { title: 'Mine' })];
		await expect(subscribe()).resolves.toMatchObject({
			vendorId: saved('new'),
		});
		expect(calls).toEqual(['GET webhooks', 'POST webhooks']);
	});

	it('says who can help when the server has webhooks switched off', async () => {
		there = [];
		off = true;
		await expect(subscribe()).rejects.toMatchObject({
			code: 'needs_admin',
			message: expect.stringContaining('ALLOW_WEBHOOKS'),
		});
		// It would send again later, so this is not a success.
		await expect(
			contract.unsubscribe!(ctx, { vendorId: saved('7'), resource: '' }),
		).rejects.toMatchObject({
			status: 404,
			message: expect.stringContaining('could not be removed'),
		});
	});

	it('counts one that is gone already as removed', async () => {
		there = [hook('7')];
		gone = true;
		await contract.unsubscribe!(ctx, { vendorId: saved('7'), resource: '' });
		expect(calls).toEqual([
			'GET webhooks',
			'DELETE webhooks/7',
			'GET webhooks',
		]);
	});

	it('does not count one that is still there as removed', async () => {
		there = [hook('7')];
		refused = true;
		await expect(
			contract.unsubscribe!(ctx, { vendorId: saved('7'), resource: '' }),
		).rejects.toMatchObject({ status: 401 });
	});

	it('removes only its own', async () => {
		there = [mine, hook('7')];
		await contract.unsubscribe!(ctx, { vendorId: saved('7'), resource: '' });
		expect(calls.at(-1)).toBe('DELETE webhooks/7');
		there = [hook('7', { url: 'https://example.org/mine' })];
		calls = [];
		await contract.unsubscribe!(ctx, { vendorId: saved('7'), resource: '' });
		expect(calls).toEqual(['GET webhooks']);
	});
});
