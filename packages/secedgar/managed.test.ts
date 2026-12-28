import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { secedgar } from './index';

// Calls on Corsair's SEC EDGAR contact, through the path customers use: createCorsair with Hub configured. Core asks Hub
// for it and never runs the plugin's keyBuilder.
const HUB = 'https://hub.test';
const CREDENTIAL = 'Corsair fixture@corsair.dev';

async function client() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'secedgar', 'default');
	return createCorsair({
		plugins: [secedgar({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB,
			tunnel: false,
		},
	}).secedgar.api;
}

function mockNetwork(reply: object) {
	const sent: { url: URL; body: string; headers: Headers }[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input instanceof Request ? input.url : input));
		sent.push({
			url,
			body: String(init?.body ?? ''),
			headers: new Headers(init?.headers),
		});
		if (url.origin !== HUB) return Response.json(reply);
		return Response.json(
			url.pathname.endsWith('/credentials')
				? { api_key: CREDENTIAL, expires_in: 300 }
				: { kinds: [] },
		);
	});
	return {
		hub: () => sent.filter((s) => s.url.pathname.endsWith('/credentials')),
		calls: () => sent.filter((s) => s.url.origin !== HUB),
	};
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it("runs on Corsair's contact, asking Hub once per call", async () => {
	const net = mockNetwork({
		'0': { cik_str: 320193, ticker: 'AAPL', title: 'Apple Inc.' },
	});
	const api = await client();
	await api.companies.find({ text: 'AAPL' });
	await api.companies.find({ text: 'AAPL' });
	expect(net.hub().map((s) => JSON.parse(s.body))).toEqual([
		expect.objectContaining({
			plugin: 'secedgar',
			operation: 'companies.find',
		}),
		expect.objectContaining({
			plugin: 'secedgar',
			operation: 'companies.find',
		}),
	]);
	expect(net.calls()).toHaveLength(2);
	for (const call of net.calls())
		expect(call.headers.get('user-agent')).toBe(
			CREDENTIAL + ' Corsair-SecEdgar/0.1.0',
		);
});

it("refuses a person's own contact beside it, without repeating it", () => {
	const both = () => secedgar({ authType: 'managed_pricing', key: 'mine-1' });
	expect(both).toThrow(/managed_pricing/);
	expect(both).not.toThrow(/mine-1/);
});

it('tries a search again when the SEC answers with a server error', async () => {
	const search = { hits: { total: { value: 0, relation: 'eq' }, hits: [] } };
	const net = mockNetwork(search);
	const working = jest.mocked(globalThis.fetch).getMockImplementation()!;
	let failed = false;
	jest.mocked(globalThis.fetch).mockImplementation(async (input, init) => {
		const reply = await working(input, init);
		if (failed || !String(input).includes('efts.sec.gov')) return reply;
		failed = true;
		return Response.json({ message: 'Internal server error' }, { status: 500 });
	});
	const api = await client();
	await expect(
		api.filings.search({ text: 'generative AI' }),
	).resolves.toMatchObject(search);
	expect(net.calls()).toHaveLength(2);
});
