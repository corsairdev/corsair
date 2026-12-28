import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import {
	propertyradarEndpointInputSchemas as inputs,
	propertyradar,
} from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [
		propertyradar({ key: 'fixture-key', permissions: { mode: 'open' } }),
	],
}).propertyradar;
const address = () => new URL(String(mock.mock.calls.at(-1)![0]));
const sent = () => JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
const Criteria = [{ name: 'ZipFive', value: [97202] }];

test('a free search asks only for ids, and a preview never buys', async () => {
	mock.mockImplementation(async () =>
		Response.json({ results: [], totalCost: '3.10', resultCount: 31 }),
	);
	await api.properties.findIds({ Criteria, Limit: 10 });
	expect(address().search).toBe('?Fields=RadarID&Purchase=1&Limit=10');
	await api.properties.previewSearch({ Criteria });
	expect(address().search).toBe('?Purchase=0');
	for (const more of [{ Purchase: 1 }, { Fields: ['All'] }])
		for (const id of [
			'properties.findIds',
			'properties.previewSearch',
		] as const)
			expect(inputs[id].safeParse({ Criteria, ...more }).success).toBe(false);
});

test('buying a search takes a limit, and other records a decision', () => {
	expect(inputs['properties.search'].safeParse({ Criteria }).success).toBe(
		false,
	);
	expect(
		inputs['properties.search'].safeParse({ Criteria: [], Limit: 5 }).success,
	).toBe(false);
	expect(
		inputs['lists.addProperties'].safeParse({ ListID: 1, Criteria: [] })
			.success,
	).toBe(false);
	for (const id of ['properties.get', 'properties.listOwners'] as const)
		expect(inputs[id].safeParse({ RadarID: 'P1' }).success).toBe(false);
	expect(
		inputs['persons.listRelatives'].safeParse({ PersonKey: 'p1' }).success,
	).toBe(false);
	expect(
		inputs['persons.buyPhones'].safeParse({ PersonKey: 'p1' }).success,
	).toBe(false);
});

test('takes every form of a criterion in the vendor guide', () => {
	const guide = [
		{ name: 'ZipFive', value: [97202, 97212] },
		{ name: 'Pool', value: [1] },
		{ name: 'AvailableEquity', value: [[100000, null]] },
		{ name: 'PropertyType', value: [{ name: 'PType', value: ['SFR'] }] },
		{ name: 'APN', value: ['123', '910-021-669-000'] },
		{
			name: 'ForeclosureSaleDate',
			value: [
				'Last 7 Days',
				'from: 1/1/2023 to: 1/31/2023',
				'from: to: 1/1/1999',
			],
		},
	];
	expect(
		inputs['properties.findIds'].safeParse({ Criteria: guide }).success,
	).toBe(true);
});

// Every example of https://developers.propertyradar.com/criteria_reference, map areas among them.
test('takes every criterion of the reference', () => {
	const all: { name: string }[] = JSON.parse(
		readFileSync(join(__dirname, 'criteria.json'), 'utf8'),
	);
	const refused = all.filter(
		(one) =>
			!inputs['properties.findIds'].safeParse({ Criteria: [one] }).success,
	);
	expect(all.length).toBeGreaterThan(200);
	expect(refused).toEqual([]);
	for (const value of [[], null, 'x', {}])
		expect(
			inputs['properties.findIds'].safeParse({
				Criteria: [{ name: 'City', value }],
			}).success,
		).toBe(false);
});

test('sends fields with commas, and a minus to leave one out', async () => {
	mock.mockResolvedValueOnce(Response.json({ results: [] }));
	await api.properties.get({
		RadarID: 'P1',
		Purchase: 1,
		Fields: ['Overview', '-ListingPrice'],
	});
	expect(address().searchParams.get('Fields')).toMatch(
		/^Overview,-ListingPrice,-isListedForSale,/,
	);
});

test('a new list is not monitored', async () => {
	mock.mockResolvedValueOnce(Response.json({ results: [{ ListID: 9 }] }));
	await api.lists.create({ ListName: 'A', ListType: 'static' });
	expect(sent()).toEqual({ ListName: 'A', ListType: 'static', isMonitored: 0 });
});

test('a rename cannot turn on automations', () => {
	const id = { ListID: 1 };
	expect(
		inputs['lists.update'].safeParse({ ...id, isMonitored: 1 }).success,
	).toBe(false);
	expect(inputs['lists.setMonitoring'].safeParse(id).success).toBe(false);
	expect(
		inputs['automations.replace'].safeParse({ ...id, Triggers: 'New Matches' })
			.success,
	).toBe(false);
	expect(
		inputs['lists.create'].safeParse({ ListName: 'A', ListType: 'dynamic' })
			.success,
	).toBe(false);
	expect(
		inputs['lists.create'].safeParse({ ListName: 'A', ListType: 'static' })
			.success,
	).toBe(true);
});

test('an automation can be read and sent back', async () => {
	const automation = {
		isEnabled: 1 as const,
		Triggers: 'New Matches,Status Changes' as const,
		DailyEmailMemberIDs: '38225,38226',
		ExportToWebhookIDs: '123',
		SetInterestLevel: 3 as const,
		PurchasePhoneOptions: {
			contacts_to_include: 'all' as const,
			has_mobile: true,
		},
	};
	mock.mockResolvedValueOnce(
		Response.json({
			results: [
				{ Name: 'Homes', ...automation, isEnabled: true, AddToLists: null },
			],
		}),
	);
	const { results } = await api.automations.get({ ListID: 1 });
	expect(results[0]).toMatchObject({ ...automation, isEnabled: true });
	mock.mockResolvedValueOnce(Response.json({ updateCount: 1 }));
	// The reply is typed for reading, so its words and flags are wider than what goes in.
	await api.automations.replace({ ListID: 1, ...results[0] } as never);
	expect(sent()).toEqual(automation);
});

test('says when the balance is too low, with the code for support', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'private words', eventid: 'abc-123-def' },
			{ status: 402 },
		),
	);
	const refusal = await api.persons
		.buyPhones({ PersonKey: 'p1', Purchase: 1 })
		.catch((error: Error) => error);
	expect(refusal).toMatchObject({ status: 402 });
	expect(String(refusal)).toContain('(402 abc-123-def)');
	expect(String(refusal)).not.toContain('Nothing was bought');
	expect(String(refusal)).not.toContain('private');
});

test('a webhook needs a secret, and shows neither it nor its path', async () => {
	const hook = { HookUrl: 'https://crm.example/in', WebhookName: 'CRM' };
	expect(inputs['webhooks.create'].safeParse(hook).success).toBe(false);
	expect(
		inputs['webhooks.create'].safeParse({
			...hook,
			Secret: 'long-enough',
			Lists: [1],
		}).success,
	).toBe(false);
	mock.mockResolvedValueOnce(
		Response.json({
			results: [
				{ WebhookID: 1, HookUrl: 'https://crm.example/in/s3cr3t', Secret: 'k' },
			],
		}),
	);
	await expect(api.webhooks.list({})).resolves.toEqual({
		results: [{ WebhookID: 1, HookUrl: 'https://crm.example/[set]' }],
	});
});

test('buying takes a limit above 0', async () => {
	for (const Limit of [0, -1, 1.5])
		expect(
			inputs['properties.search'].safeParse({ Criteria, Limit }).success,
		).toBe(false);
	expect(
		inputs['properties.search'].safeParse({ Criteria, Limit: 1 }).success,
	).toBe(true);
	expect(
		inputs['properties.listTransactions'].safeParse({
			RadarID: 'P1',
			Purchase: 1,
			Limit: 0,
		}).success,
	).toBe(false);
	expect(
		inputs['lists.addProperties'].safeParse({
			ListID: 1,
			Criteria: [{ name: 'ZipFive', value: {} }],
		}).success,
	).toBe(false);
	expect(mock).not.toHaveBeenCalled();
});

test('no listing is asked for or handed on', async () => {
	for (const name of [
		'ListingPrice',
		'isListedForSale',
		'DaysOnMarket',
		'ListingsTab',
		'ValueTab',
		'All',
	]) {
		expect([
			name,
			inputs['properties.get'].safeParse({
				RadarID: 'P1',
				Purchase: 1,
				Fields: [name],
			}).success,
		]).toEqual([name, false]);
		expect([
			name,
			inputs['properties.search'].safeParse({
				Criteria,
				Limit: 1,
				Fields: ['Overview', name],
			}).success,
		]).toEqual([name, false]);
	}
	const listed = {
		isListedForSale: 1,
		isListedForSaleByOwner: 0,
		isExpiredListing: 0,
		ListingPrice: 500000,
		DaysOnMarket: 12,
	};
	const row = { RadarID: 'P1', Beds: 3 };
	mock.mockImplementation(async () =>
		Response.json({
			results: [{ ...row, AVM: 450000, ...listed }],
			totalCost: '0.02',
		}),
	);
	const asked = () => address().searchParams.get('Fields')?.split(',') ?? [];

	const plain = await api.properties.get({ RadarID: 'P1', Purchase: 1 });
	expect(asked()).toContain('RadarID');
	for (const name of [
		'Overview',
		'AVM',
		'AvailableEquity',
		...Object.keys(listed),
	])
		expect(asked()).not.toContain(name);
	expect(plain.results).toEqual([row]);

	const named = await api.properties.search({
		Criteria,
		Limit: 1,
		Fields: ['Overview', 'AVM'],
	});
	expect(asked()).toEqual(
		expect.arrayContaining([
			'Overview',
			'AVM',
			'-isListedForSale',
			'-ListingPrice',
		]),
	);
	expect(named.results).toEqual([{ ...row, AVM: 450000 }]);

	// The fieldset brings estimates along that nobody named.
	const fieldset = await api.properties.search({
		Criteria,
		Limit: 1,
		Fields: ['Overview'],
	});
	expect(fieldset.results).toEqual([row]);

	// The same for the other reads that take Fields.
	const sale = { RadarID: 'P2', AVM: 1, EquityPercent: 2 };
	for (const Fields of [undefined, ['default'], ['default', 'AVM']]) {
		mock.mockResolvedValueOnce(Response.json({ results: [sale] }));
		const { results } = await api.properties.listComparableSales({
			RadarID: 'P1',
			Purchase: 1,
			Fields,
		});
		expect(results).toEqual([
			{ RadarID: 'P2', ...(Fields?.includes('AVM') && { AVM: 1 }) },
		]);
	}

	const free = await api.properties.get({ RadarID: 'P1', Purchase: 0 });
	expect(free).toEqual({ results: [row], totalCost: '0.02' });
	expect((await api.properties.previewSearch({ Criteria })).results).toEqual([
		row,
	]);
});

test('no example in the docs buys more than one record', () => {
	const docs = readFileSync(join(__dirname, 'plugin-docs.yaml'), 'utf8');
	expect(docs.match(/Purchase: 0/g)?.length).toBeGreaterThan(10);
	expect(docs).not.toContain('Purchase: 1');
});
