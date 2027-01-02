import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { openfoodfacts } from './index';

// Calls on Corsair's contact for Open Food Facts, through the path customers use: createCorsair with Hub configured. Core asks Hub
// for it and never runs the plugin's keyBuilder.
const HUB = 'https://hub.test';
const CREDENTIAL = 'fixture@corsair.dev';

const product: object = require('./wire.json')['products.get'].reply;

async function client() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'openfoodfacts', 'default');
	return createCorsair({
		plugins: [openfoodfacts({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB,
			tunnel: false,
		},
	}).openfoodfacts.api;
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
	const net = mockNetwork(product);
	const api = await client();
	await api.products.get({ barcode: '3017620422003' });
	await api.products.get({ barcode: '3017620422003' });
	expect(net.hub().map((s) => JSON.parse(s.body))).toEqual([
		expect.objectContaining({
			plugin: 'openfoodfacts',
			operation: 'products.get',
		}),
		expect.objectContaining({
			plugin: 'openfoodfacts',
			operation: 'products.get',
		}),
	]);
	expect(net.calls()).toHaveLength(2);
	for (const call of net.calls())
		expect(call.headers.get('user-agent')).toBe(
			`Corsair-OpenFoodFacts/0.1.0 (${CREDENTIAL})`,
		);
});

it("refuses a person's own contact beside it, without repeating it", () => {
	const both = () =>
		openfoodfacts({ authType: 'managed_pricing', key: 'mine-1' });
	expect(both).toThrow(/managed_pricing/);
	expect(both).not.toThrow(/mine-1/);
});

// Corsair Cloud stops a script after 25 seconds, so a wait of a minute would end as a timeout without a reason.
it('says at once how to go on when the minute is used up', async () => {
	const net = mockNetwork(product);
	const working = jest.mocked(globalThis.fetch).getMockImplementation()!;
	jest.mocked(globalThis.fetch).mockImplementation(async (input, init) => {
		const reply = await working(input, init);
		return new URL(String(input)).origin === HUB
			? reply
			: new Response('', { status: 429, headers: { 'Retry-After': '60' } });
	});
	const api = await client();
	const words = expect.stringContaining('products.search and its barcodes');
	await expect(
		api.products.get({ barcode: '3017620422003' }),
	).rejects.toMatchObject({
		status: 429,
		body: { error: { message: words } },
	});
	expect(net.calls()).toHaveLength(1);
});
