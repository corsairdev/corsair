import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { ImpactPluginOptions } from './index';
import { impact } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ Jobs: [] }));
const client = (options: ImpactPluginOptions) =>
	createCorsair({ plugins: [impact(options)] }).impact.api;
const last = (spy: ReturnType<typeof mock>) => {
	const [url, init] = spy.mock.calls.at(-1)!;
	const [, login = ''] = (
		new Headers(init?.headers).get('Authorization') ?? ''
	).split(' ');
	return [String(url), Buffer.from(login, 'base64').toString()];
};

it.each([
	['brand', 'Advertisers'],
	[' Advertiser', 'Advertisers'],
	['Partner', 'Mediapartners'],
	['publisher', 'Mediapartners'],
	['agency', 'Agencies'],
])('sends the calls of the type %j to /%s', async (accountType, folder) => {
	const spy = mock();
	await client({ key: 'token', accountSid: 'IR1', accountType }).jobs.list({});
	expect(last(spy)).toEqual([
		'https://api.impact.com/' + folder + '/IR1/Jobs',
		'IR1:token',
	]);
});
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	const good = { key: 'token', accountSid: 'IR1', accountType: 'brand' };
	const cases: [ImpactPluginOptions, string][] = [
		[{ ...good, key: undefined }, 'api_key'],
		[{ ...good, key: 'bad\ntoken' }, 'api_key'],
		[{ ...good, accountSid: undefined }, 'account_sid'],
		[{ ...good, accountSid: 'IR1/../bad' }, 'account_sid'],
		[{ ...good, accountType: undefined }, 'account_type'],
		[{ ...good, accountType: 'bad' }, 'account_type'],
		[{ ...good, accountType: 'constructor' }, 'account_type'],
		[{ ...good, accountType: '__pro' + 'to__' }, 'account_type'],
	];
	for (const [options, name] of cases) {
		const error = await client(options)
			.jobs.list({})
			.catch((e) => e);
		expect(String(error)).toContain(name);
		expect(String(error)).not.toContain('bad');
	}
	expect(spy).not.toHaveBeenCalled();
});
it('uses no option beside a saved account', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'impact', 'default');
		const app = createCorsair({
			plugins: [
				impact({ key: 'option', accountSid: 'IRo', accountType: 'partner' }),
			],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.impact.issue_new_dek();
		const { keys, api } = app.impact;
		await keys.issue_new_dek();
		await api.jobs.list({});
		expect(last(spy)[1]).toBe('IRo:option');
		await keys.set_api_key('stored');
		await expect(api.jobs.list({})).rejects.toThrow('account_sid');
		await keys.set_account_sid('IRs');
		await expect(api.jobs.list({})).rejects.toThrow('account_type');
		await keys.set_account_type('brand');
		await api.jobs.list({});
		expect(last(spy)).toEqual([
			'https://api.impact.com/Advertisers/IRs/Jobs',
			'IRs:stored',
		]);
	} finally {
		db.cleanup();
	}
});
