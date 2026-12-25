import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { inflow } from './index';

const companyId = '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11';
const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'inflow', 'default');
		const app = createCorsair({
			plugins: [inflow({ key: 'option', companyId })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.inflow.issue_new_dek();
		await app.inflow.keys.issue_new_dek();
		await app.inflow.api.currencies.list({
			count: 50,
			include: ['currencyConversions'],
		});
		expect(sent(spy)).toBe('Bearer option');
		await app.inflow.keys.set_api_key('stored');
		await app.inflow.api.currencies.list({
			count: 50,
			include: ['currencyConversions'],
		});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string; companyId?: string }>([
	{},
	{ key: '', companyId },
	{ key: 'bad key', companyId },
	{ key: 'option' },
	{ key: 'option', companyId: 'Acme' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [inflow(options)] });
	await expect(
		app.inflow.api.currencies.list({
			count: 50,
			include: ['currencyConversions'],
		}),
	).rejects.toThrow('auth-missing');
	expect(spy).not.toHaveBeenCalled();
});
it.each([
	companyId,
	' ' + companyId + '\n',
	'https://cloudapi.inflowinventory.com/' + companyId + '/products',
])('finds the company ID in %j', async (text) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [inflow({ key: 'k', companyId: text })],
	});
	await app.inflow.api.currencies.list({});
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://cloudapi.inflowinventory.com/' +
			companyId +
			'/currencies?count=100',
	);
});
