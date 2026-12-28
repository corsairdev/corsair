import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { weatherapi } from './index';

// Calls on Corsair's WeatherAPI.com key, through the path customers use: createCorsair with Hub configured. Core asks Hub
// for it and never runs the plugin's keyBuilder.
const HUB = 'https://hub.test';
const CREDENTIAL = 'corsair-key';

async function client() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'weatherapi', 'default');
	return createCorsair({
		plugins: [weatherapi({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB,
			tunnel: false,
		},
	}).weatherapi.api;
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
		location: { name: 'London', lat: 51.5, lon: -0.1 },
		current: { temp_c: 8 },
	});
	const api = await client();
	await api.current.get({ q: 'London' });
	await api.current.get({ q: 'London' });
	expect(net.hub().map((s) => JSON.parse(s.body))).toEqual([
		expect.objectContaining({ plugin: 'weatherapi', operation: 'current.get' }),
		expect.objectContaining({ plugin: 'weatherapi', operation: 'current.get' }),
	]);
	expect(net.calls()).toHaveLength(2);
	for (const call of net.calls())
		expect(call.url.searchParams.get('key')).toBe(CREDENTIAL);
});

it("refuses a person's own key beside it, without repeating it", () => {
	const both = () => weatherapi({ authType: 'managed_pricing', key: 'mine-1' });
	expect(both).toThrow(/managed_pricing/);
	expect(both).not.toThrow(/mine-1/);
});

it("puts WeatherAPI.com's name and disclaimer beside the weather", async () => {
	mockNetwork({
		location: { name: 'London', lat: 51.5, lon: -0.1 },
		current: { temp_c: 8 },
	});
	const api = await client();
	const reply = await api.current.get({ q: 'London' });
	expect(reply).toMatchObject({ current: { temp_c: 8 } });
	expect(String(reply.notice)).toMatch(
		/^Weather data from WeatherAPI\.com\. .*general informational purposes only.*Always consult official meteorological services/,
	);
});

it('leaves it out of a time zone, and of every reply on your own key', async () => {
	mockNetwork({
		location: {
			name: 'London',
			lat: 51.5,
			lon: -0.1,
			tz_id: 'Europe/London',
			localtime: '2026-12-28 09:00',
		},
		current: { temp_c: 8 },
	});
	const api = await client();
	expect(await api.timezone.get({ q: 'London' })).not.toHaveProperty('notice');
	const own = createCorsair({ plugins: [weatherapi({ key: 'mine' })] })
		.weatherapi.api;
	expect(await own.current.get({ q: 'London' })).not.toHaveProperty('notice');
});
