import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hostOf, leadsquared } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json([{ TaskFilter: 'Reminder', Count: '0' }]),
		);
const sent = (spy: ReturnType<typeof mock>) => {
	const [url, init] = spy.mock.calls.at(-1)!;
	const headers = new Headers(init?.headers);
	return [
		new URL(String(url)).host,
		headers.get('x-LSQ-AccessKey'),
		headers.get('x-LSQ-SecretKey'),
	];
};
const options = {
	key: 'option',
	secretKey: 'option-secret',
	apiHost: 'https://api-in21.leadsquared.com/v2/',
};

it('takes each value from the store first and then from the options', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'leadsquared', 'default');
		const app = createCorsair({
			plugins: [leadsquared(options)],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.leadsquared.issue_new_dek();
		await app.leadsquared.keys.issue_new_dek();
		const call = () => app.leadsquared.api.account.countDueTasks({});
		await call();
		expect(sent(spy)).toEqual([
			'api-in21.leadsquared.com',
			'option',
			'option-secret',
		]);
		await app.leadsquared.keys.set_api_key('stored');
		await call();
		expect(sent(spy)).toEqual([
			'api-in21.leadsquared.com',
			'stored',
			'option-secret',
		]);
		await app.leadsquared.keys.set_secret_key('stored-secret');
		await app.leadsquared.keys.set_api_host('api-us11.leadsquared.com');
		await call();
		expect(sent(spy)).toEqual([
			'api-us11.leadsquared.com',
			'stored',
			'stored-secret',
		]);
	} finally {
		db.cleanup();
	}
});
it.each([
	{},
	{ ...options, key: 'bad key' },
	{ ...options, secretKey: undefined },
	{ ...options, secretKey: 'bad\nkey' },
	{ ...options, apiHost: undefined },
	{ ...options, apiHost: 'api.example.org' },
])('refuses %j before a request', async (bad) => {
	const spy = mock();
	const app = createCorsair({ plugins: [leadsquared(bad)] });
	await expect(app.leadsquared.api.account.countDueTasks({})).rejects.toThrow(
		'auth-missing',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('takes only the hosts of LeadSquared, as people paste them', () => {
	// The seven regions on LeadSquared's page about hosts.
	for (const region of [
		'',
		'-us11',
		'-in21',
		'-in22',
		'-me61',
		'-ir31',
		'-ca12',
	])
		expect(hostOf('https://api' + region + '.leadsquared.com/v2/')).toBe(
			'api' + region + '.leadsquared.com',
		);
	expect(hostOf(' API-US11.leadsquared.com ')).toBe('api-us11.leadsquared.com');
	for (const bad of [
		'http://api.leadsquared.com',
		'api.leadsquared.com.example.org',
		'example.org/api.leadsquared.com',
		'api.leadsquared.com@example.org',
		'user@api.leadsquared.com',
		'api.leadsquared.com:8443',
		'apileadsquared.com',
		'',
		undefined,
	])
		expect(hostOf(bad)).toBeUndefined();
});
