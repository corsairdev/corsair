import { createCorsair, processWebhook } from 'corsair';
import { propertyradar } from './index';

const secret = 'hub-made-secret';
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = propertyradar(options);
const contract = plugin.webhookContract!;
/** "sent to the webhook as the bearer security token in the HTTP Authorization header". */
const delivery = (body: object, by = secret) => ({
	rawBody: JSON.stringify(body),
	query: {},
	url: 'https://hooks.example.org/a',
	headers: {
		'Content-Type': 'application/json',
		Authorization: `Bearer ${by}`,
	} as Record<string, string>,
});
// From the sample payload of https://help.propertyradar.com/en/articles/7117007-working-with-webhooks.
const sample = {
	ListName: 'Example New Record List',
	RadarID: 'P12345A01',
	PropertyURL: 'https://goradar.it/P12345A01',
	APN: 'R221388',
	Address: '307 LAMBERTS BRANCH ROAD',
	AVM: '307698',
	OwnerFirstName: 'DAMIAN',
	OwnerZipFive: 85151,
	OpenLoans: 1,
	PrimaryContactEmail: 'realtyteam@invalid.com',
	PrimaryContactPhone: '999-999-9999',
	TriggerType: 'New Record',
	NewRecordType: 'New Cashout Loan',
	NewRecordAttribute: 240000,
	Change1: '',
	Change2: '',
	Change3: '',
};

test('accepts the secret of the webhook and nothing else', async () => {
	const good = delivery(sample);
	expect(await contract.verify(good, secret)).toBe(true);
	expect(contract.eventName(good)).toBe('property.recordAdded');
	for (const bad of [
		delivery(sample, 'hub-made-secreT'),
		delivery(sample, `${secret}x`),
		delivery(sample, ''),
		{ ...good, headers: {} },
		{ ...good, headers: { Authorization: secret } },
		{
			...good,
			headers: { ...good.headers, authorization: `Bearer ${secret}` },
		},
		{ ...good, rawBody: undefined },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(delivery(sample, ' '), ' ')).toBe(false);
	expect(
		contract.eventName(delivery({ ...sample, TriggerType: 'Other' })),
	).toBeNull();
	expect(contract.eventName(delivery({ TriggerType: 'Change' }))).toBeNull();
});

test.each([
	[
		'New Record',
		'property.recordAdded',
		{},
		{ recordType: 'New Cashout Loan' },
	],
	['New Match', 'property.matched', { NewRecordType: '' }, {}],
	// The help center writes this one with a space behind it.
	[
		'Change ',
		'property.changed',
		{
			NewRecordType: '',
			Change1: 'Listing Status:Active:Pending',
			Change2: 'Owner:BANK PHILIP A : INIS BRAE LLC',
		},
		{ changed: ['Listing Status', 'Owner'] },
	],
	['Export', 'property.exported', { NewRecordType: '' }, {}],
])(
	'%s hands on the id of the property only',
	async (TriggerType, action, extra, more) => {
		const [group, verb] = action.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				propertyradar({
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
		const { headers, rawBody } = delivery({ ...sample, ...extra, TriggerType });
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'propertyradar',
			action,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({
			event: TriggerType.trim(),
			radarId: 'P12345A01',
			...more,
		});
		expect(
			plugin.webhookSchemas![action]!.payload!.safeParse(got).success,
		).toBe(true);
	},
);

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1?t=x';
	const ctx = { key: JSON.stringify({ key: 'setup' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	let hooks: { WebhookID: number; HookUrl: string; Secret?: string }[];
	let sent: string[];
	beforeEach(() => {
		sent = [];
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			const id = url.pathname.split('/')[4];
			sent.push([init?.method, id].filter(Boolean).join(' '));
			if (init?.method === 'GET') {
				const from = Number(url.searchParams.get('Start'));
				return Response.json({ results: hooks.slice(from, from + 100) });
			}
			if (init?.method === 'POST') {
				hooks.push({ WebhookID: 900, ...JSON.parse(String(init.body)) });
				return Response.json({ results: [{ WebhookID: 900 }] });
			}
			hooks = hooks.filter(({ WebhookID }) => String(WebhookID) !== id);
			return Response.json({ deleteCount: 1 });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = () =>
		contract.subscribe!(ctx, { target, secret, resource: '' } as never);
	const others = Array.from({ length: 100 }, (_, n) => ({
		WebhookID: n,
		HookUrl: 'https://x.example',
	}));

	test('makes one webhook and keeps it later, since automations name its id', async () => {
		hooks = [...others, { WebhookID: 500, HookUrl: target }];
		const expected = { vendorId: `900 ${target}`, secret };
		expect(await subscribe()).toEqual(expected);
		expect(sent).toEqual(['GET', 'GET', 'POST', 'DELETE 500']);
		expect(hooks).toHaveLength(101);
		expect(hooks.at(-1)).toMatchObject({ HookUrl: target, Secret: secret });
		sent = [];
		expect(
			await contract.subscribe!(ctx, {
				target,
				secret: 'another',
				resource: '',
			} as never),
		).toEqual(expected);
		expect(sent).toEqual(['GET', 'GET']);
	});

	test('removes a webhook only while it is at our address', async () => {
		hooks = [
			{ WebhookID: 1, HookUrl: 'https://x.example' },
			{ WebhookID: 2, HookUrl: target, Secret: secret },
		];
		await contract.unsubscribe!(ctx, { vendorId: `1 ${target}` } as never);
		await contract.unsubscribe!(ctx, {
			vendorId: '2 https://elsewhere.example',
		} as never);
		expect(sent).toEqual(['GET', 'GET']);
		await contract.unsubscribe!(ctx, { vendorId: `2 ${target}` } as never);
		expect(sent.at(-1)).toBe('DELETE 2');
	});
});
