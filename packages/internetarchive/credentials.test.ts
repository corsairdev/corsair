import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { internetarchive } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ authorized: true, code: 'available' }),
		);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('prefers the stored keys over the option', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'internetarchive', 'default');
		const app = createCorsair({
			plugins: [internetarchive({ key: 'AKOPTION:option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.internetarchive.issue_new_dek();
		await app.internetarchive.keys.issue_new_dek();
		await app.internetarchive.api.account.get({});
		expect(sent(spy)).toBe('LOW AKOPTION:option');
		await app.internetarchive.keys.set_api_key('AKSTORED:stored');
		await app.internetarchive.api.account.get({});
		expect(sent(spy)).toBe('LOW AKSTORED:stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'half' }])(
	'asks for the keys only where they are needed: %j',
	async (options) => {
		const spy = mock();
		const { internetarchive: archive } = createCorsair({
			plugins: [internetarchive(options)],
		});
		await expect(archive.api.account.get({})).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
		expect(
			await archive.api.items.checkIdentifier({ identifier: 'a' }),
		).toMatchObject({
			code: 'available',
		});
		expect(sent(spy)).toBeNull();
	},
);
