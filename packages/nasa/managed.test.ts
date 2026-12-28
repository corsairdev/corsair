import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nasa } from './index';

// Calls on Corsair's NASA key, through the path customers use: createCorsair with Hub configured. Core asks Hub
// for it and never runs the plugin's keyBuilder.
const HUB = 'https://hub.test';
const CREDENTIAL = 'corsair-key';

async function client() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'nasa', 'default');
	return createCorsair({
		plugins: [nasa({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB,
			tunnel: false,
		},
	}).nasa.api;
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
	const net = mockNetwork({ id: '3542519' });
	const api = await client();
	await api.neo.lookup({ asteroid_id: 3542519 });
	await api.neo.lookup({ asteroid_id: 3542519 });
	expect(net.hub().map((s) => JSON.parse(s.body))).toEqual([
		expect.objectContaining({ plugin: 'nasa', operation: 'neo.lookup' }),
		expect.objectContaining({ plugin: 'nasa', operation: 'neo.lookup' }),
	]);
	expect(net.calls()).toHaveLength(2);
	for (const call of net.calls())
		expect(call.url.searchParams.get('api_key')).toBe(CREDENTIAL);
});

it("refuses a person's own key beside it, without repeating it", () => {
	const both = () => nasa({ authType: 'managed_pricing', key: 'mine-1' });
	expect(both).toThrow(/managed_pricing/);
	expect(both).not.toThrow(/mine-1/);
});
