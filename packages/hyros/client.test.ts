import { createCorsair } from 'corsair/core';
import { request } from './client';
import { endpointMeta } from './endpoints';
import { hyros, hyrosEndpointInputSchemas as inputs } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const permissions = { mode: 'open' } as const;
const { api } = createCorsair({
	plugins: [hyros({ key: 'fixture-key', permissions })],
}).hyros;
const done = { request_id: 'r1', result: 'OK' };
const sent = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
const address = () => new URL(String(mock.mock.calls.at(-1)![0]));

test('writes a list in the address with quotes, so a comma stays in its value', async () => {
	mock.mockResolvedValueOnce(Response.json({ result: [] }));
	await api.leads.list({
		emails: ['a@example.com', 'b@example.com'],
		stage: ['Call, booked'],
	});
	expect(address().searchParams.get('emails')).toBe(
		'"a@example.com","b@example.com"',
	);
	expect(address().searchParams.get('stage')).toBe('"Call, booked"');
	for (const args of [
		{ emails: [] },
		{ emails: ['a"b'] },
		{ email: 'a@example.com' },
	])
		expect(inputs['leads.list'].safeParse(args).success).toBe(false);
});

test('a plain change cannot record a sale, change an identity or touch consent', () => {
	const who = { email: 'ana@example.com' };
	for (const more of [
		{ tags: ['$course'] },
		{ tags: [' $course'] },
		{ adOptimizationConsent: 'GRANTED' },
		{ newEmail: 'b@example.com' },
		{ parentEmail: 'b@example.com' },
		{},
	])
		expect(inputs['leads.update'].safeParse({ ...who, ...more }).success).toBe(
			false,
		);
	expect(
		inputs['leads.addTags'].safeParse({ ids: ['1'], tags: ['$course'] })
			.success,
	).toBe(false);
	expect(
		inputs['leads.addSaleTags'].safeParse({ ids: ['1'], tags: ['!course'] })
			.success,
	).toBe(false);
	expect(inputs['leads.addTags'].safeParse({ tags: ['!x'] }).success).toBe(
		false,
	);
});

test('one lead at a time, named one way', () => {
	for (const args of [{}, { id: '1', email: 'a@example.com' }])
		expect(inputs['leads.delete'].safeParse(args).success).toBe(false);
	expect(
		inputs['leads.update'].safeParse({ id: '1', phone: '2', firstName: 'Ana' })
			.success,
	).toBe(false);
	expect(
		inputs['calls.update'].safeParse({
			ids: ['1'],
			externalIds: ['2'],
			name: 'x',
		}).success,
	).toBe(false);
});

test('a new email goes in the body, the lead in the address', async () => {
	mock.mockResolvedValueOnce(Response.json(done));
	await api.leads.setIdentity({ id: '40b5', newEmail: 'ana@example.org' });
	expect(address().search).toBe('?id=40b5');
	expect(sent()).toEqual({ email: 'ana@example.org' });
});

test('a new cost touches past sales only when asked', async () => {
	mock.mockImplementation(async () => Response.json(done));
	await api.products.update({ id: 'p1', customCost: 5 });
	expect(sent()).toEqual({ customCost: 5, updateHistoricalSales: false });
	await api.products.setCostForAllSales({ id: 'p1', customCost: 5 });
	expect(sent()).toEqual({ customCost: 5, updateHistoricalSales: true });
	expect(
		inputs['products.update'].safeParse({
			id: 'p1',
			price: 1,
			updateHistoricalSales: true,
		}).success,
	).toBe(false);
});

test('a refund is an amount above 0', () => {
	for (const refundedAmount of ['0', '0.00', '-1', '', 'all'])
		expect(
			inputs['orders.refund'].safeParse({ id: 'o1', refundedAmount }).success,
		).toBe(false);
	expect(
		inputs['orders.refund'].safeParse({ id: 'o1', refundedAmount: '49.90' })
			.success,
	).toBe(true);
	expect(
		inputs['sales.update'].safeParse({ ids: ['s1'], refundedAmount: '5' })
			.success,
	).toBe(false);
});

test('takes the dates HYROS takes everywhere', () => {
	const date = (tagsDate: string) =>
		inputs['leads.update'].safeParse({ id: '1', tags: ['!x'], tagsDate })
			.success;
	for (const good of [
		'2026-08-27',
		'2026-08-27T14:00:00Z',
		'2026-08-27T14:00:00-05:00',
	])
		expect(date(good)).toBe(true);
	for (const bad of [
		'2026-02-30',
		'2026-08-27T14:00:00.123Z',
		'27/08/2026',
		'',
	])
		expect(date(bad)).toBe(false);
});

test('works on the account of a client when one is set', async () => {
	mock.mockImplementation(async () => Response.json({ result: {} }));
	await api.account.get({});
	expect(
		new Headers(mock.mock.calls[0]![1]?.headers).has('Accessible-Account-Id'),
	).toBe(false);
	const agency = createCorsair({
		plugins: [
			hyros({ key: 'fixture-key', accountId: 'client-1', permissions }),
		],
	}).hyros.api;
	await agency.account.get({});
	expect(
		new Headers(mock.mock.calls[1]![1]?.headers).get('Accessible-Account-Id'),
	).toBe('client-1');
});

test('names the refused field and keeps the value to itself', async () => {
	const refuse = (message: string, status = 400) =>
		mock.mockResolvedValueOnce(
			Response.json({ result: 'ERROR', message: [message] }, { status }),
		);
	const failure = () =>
		api.customCosts
			.create({
				startDate: '2026-08-01',
				frequency: 'DAILY',
				cost: 1,
				tags: ['@x'],
			})
			.catch((error: Error) => error.message);
	refuse("Invalid frequency 'private'. Accepted values: DAILY, ONE_TIME");
	const words = await failure();
	expect(words).toContain('Check frequency.');
	expect(words).not.toContain('private');
	// The same refusal with a status that says yes.
	refuse('Missing required field: tags', 200);
	expect(await failure()).toContain('the answer reports an error');
	refuse('Api key not valid', 401);
	await expect(api.account.get({})).rejects.toMatchObject({ status: 401 });
});

test('shows the signing key once and never the path of an address', async () => {
	const hook = {
		externalId: 'sub-1',
		targetUrl: 'https://bob:pw@crm.example/in/s3cr3t?k=1',
		secretKey: 'ssk-1',
	};
	const shown = 'https://crm.example/[set]';
	mock.mockResolvedValueOnce(Response.json({ result: hook }));
	await expect(
		api.webhooks.create({
			name: 'CRM',
			targetUrl: hook.targetUrl,
			eventTypes: ['sale.refunded'],
		}),
	).resolves.toEqual({ result: { ...hook, targetUrl: shown } });
	const { secretKey: _, ...listed } = hook;
	mock.mockResolvedValueOnce(Response.json({ result: [listed] }));
	await expect(api.webhooks.list({})).resolves.toEqual({
		result: [{ ...listed, targetUrl: shown }],
	});
});

test('a keyword report takes keywords in place of ids', () => {
	const report = (more: object) =>
		inputs['attribution.getAdReport'].safeParse({
			attributionModel: 'last_click',
			startDate: '2026-08-01',
			endDate: '2026-08-27',
			fields: ['revenue'],
			...more,
		}).success;
	const keywordsIds = '66457534290:[391764277422,10000010]';
	expect(report({ level: 'google_keyword', keywordsIds })).toBe(true);
	expect(report({ level: 'google_keyword' })).toBe(false);
	expect(report({ level: 'google_campaign', ids: ['1'] })).toBe(true);
	expect(report({ level: 'google_campaign' })).toBe(false);
});

test('a budget is above 0, and prices are decimals of 0 or more', () => {
	const budget = (dailyBudget: number) =>
		inputs['ads.updateOnPlatform'].safeParse({
			ads: [{ adSourceId: '1', status: 'ACTIVE', dailyBudget }],
		}).success;
	expect([budget(50), budget(0), budget(-5)]).toEqual([true, false, false]);
	const order = (item: object, more: object = {}) =>
		inputs['orders.create'].safeParse({
			email: 'ana@example.com',
			items: [{ name: 'Course', price: 99.5, ...item }],
			...more,
		}).success;
	expect(order({})).toBe(true);
	expect(order({ price: 0 }, { priceFormat: 'DECIMAL' })).toBe(true);
	expect(order({ price: -1 })).toBe(false);
	expect(order({ quantity: -1 })).toBe(false);
	expect(order({}, { priceFormat: 'INTEGER' })).toBe(false);
});

test('a refund amount is for one sale, and a sale tag stays', () => {
	const refund = (ids: string[], more: object) =>
		inputs['sales.update'].safeParse({ ids, isRefunded: true, ...more })
			.success;
	expect(refund(['a'], { refundedAmount: '49.90' })).toBe(true);
	expect(refund(['a', 'b'], { refundedAmount: '49.90' })).toBe(false);
	expect(refund(['a', 'b'], {})).toBe(true);
	const remove = (tag: string) =>
		inputs['leads.update'].safeParse({ id: '40b5af54', removeTags: [tag] })
			.success;
	expect([remove('!webinar'), remove('$course'), remove(' $course')]).toEqual([
		true,
		false,
		false,
	]);
});

test('a stored key never works on the client account of the options', async () => {
	const plugin = hyros({ key: 'old-key', accountId: 'old-client' });
	const build = async (stored: Record<string, string>) =>
		String(
			await plugin.keyBuilder!(
				{
					tenantId: 'default',
					authType: 'api_key',
					hasExplicitAccount: false,
					keys: Object.fromEntries(
						['api_key', 'account_id'].map((name) => [
							`get_${name}`,
							async () => stored[name] ?? null,
						]),
					),
				} as never,
				'endpoint',
			),
		);
	expect(JSON.parse(await build({}))).toEqual({
		key: 'old-key',
		accountId: 'old-client',
	});
	expect(
		JSON.parse(await build({ api_key: 'new-key', account_id: 'new-client' })),
	).toEqual({ key: 'new-key', accountId: 'new-client' });
	await expect(build({ account_id: 'new-client' })).rejects.toThrow(
		'hyros:api_key',
	);
	const alone = await build({ api_key: 'new-key' });
	expect(JSON.parse(alone)).toEqual({ key: 'new-key' });
	mock.mockResolvedValueOnce(Response.json({ result: {} }));
	await request(alone, 'account.get', {});
	const headers = new Headers(mock.mock.calls[0]![1]?.headers);
	expect([
		headers.get('API-Key'),
		headers.has('Accessible-Account-Id'),
	]).toEqual(['new-key', false]);
});

test('whatever can count as a conversion on an ad platform needs approval', () => {
	for (const id of [
		'calls.create',
		'orders.create',
		'orders.update',
		'clicks.create',
		'leads.create',
		'leads.addSaleTags',
	] as const)
		expect([id, endpointMeta[id].riskLevel]).toEqual([id, 'destructive']);
});

test('takes a source by a tag with spaces, encoded once', async () => {
	mock.mockImplementation(async () => Response.json(done));
	await api.sources.delete({ tag: '@spring sale 10%' });
	expect(address().pathname).toBe(
		'/v1/api/v1.0/sources/%40spring%20sale%2010%25',
	);
	for (const tag of ['', ' ', '..', '@a/b', '@a\\b', '%2e%2e', '@a%2Fb'])
		expect([tag, inputs['sources.delete'].safeParse({ tag }).success]).toEqual([
			tag,
			false,
		]);
});

test('a cost is above 0 and has a source', () => {
	const cost = (more: object) =>
		inputs['customCosts.create'].safeParse({
			startDate: '2026-08-01',
			frequency: 'ONE_TIME',
			cost: 5,
			tags: ['@x'],
			...more,
		}).success;
	expect(cost({})).toBe(true);
	expect(cost({ frequency: 'DAILY', endDate: '2026-08-31' })).toBe(true);
	for (const wrong of [{ cost: 0 }, { cost: -5 }, { tags: [] }])
		expect([wrong, cost(wrong)]).toEqual([wrong, false]);
});
