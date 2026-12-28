import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fooddatacentral } from './index';

// Calls on Corsair's FoodData Central key, through the path customers use: createCorsair with Hub configured. Core asks Hub
// for it and never runs the plugin's keyBuilder.
const HUB = 'https://hub.test';
const CREDENTIAL = 'corsair-key';

async function client() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'fooddatacentral', 'default');
	return createCorsair({
		plugins: [fooddatacentral({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB,
			tunnel: false,
		},
	}).fooddatacentral.api;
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

it("runs on Corsair's key, asking Hub once per call", async () => {
	const net = mockNetwork({
		totalHits: 0,
		currentPage: 1,
		totalPages: 0,
		foods: [],
	});
	const api = await client();
	await api.foods.search({ query: 'apple' });
	await api.foods.search({ query: 'apple' });
	expect(net.hub().map((s) => JSON.parse(s.body))).toEqual([
		expect.objectContaining({
			plugin: 'fooddatacentral',
			operation: 'foods.search',
		}),
		expect.objectContaining({
			plugin: 'fooddatacentral',
			operation: 'foods.search',
		}),
	]);
	expect(net.calls()).toHaveLength(2);
	for (const call of net.calls())
		expect(call.headers.get('x-api-key')).toBe(CREDENTIAL);
});

it("refuses a person's own key beside it, without repeating it", () => {
	const both = () =>
		fooddatacentral({ authType: 'managed_pricing', key: 'mine-1' });
	expect(both).toThrow(/managed_pricing/);
	expect(both).not.toThrow(/mine-1/);
});
