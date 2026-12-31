import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cin7 } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ Company: 'Acme' }));
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get(
		'api-auth-applicationkey',
	);

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'cin7', 'default');
		const app = createCorsair({
			plugins: [cin7({ key: 'option', accountId: 'a' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.cin7.issue_new_dek();
		await app.cin7.keys.issue_new_dek();
		await app.cin7.api.account.get({});
		expect(sent(spy)).toBe('option');
		await app.cin7.keys.set_api_key('stored');
		await app.cin7.api.account.get({});
		expect(sent(spy)).toBe('stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string; accountId?: string }>([
	{},
	{ key: '', accountId: 'a' },
	{ key: 'bad key', accountId: 'a' },
	{ key: 'option' },
	{ key: 'option', accountId: 'a b' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [cin7(options)] });
	await expect(app.cin7.api.account.get({})).rejects.toThrow('auth-missing');
	expect(spy).not.toHaveBeenCalled();
});
