import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { engagebay } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ name: 'test', email: 'test@engagebay.com' }),
		);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'engagebay', 'default');
		const app = createCorsair({
			plugins: [engagebay({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.engagebay.issue_new_dek();
		await app.engagebay.keys.issue_new_dek();
		await app.engagebay.api.users.getProfile({});
		expect(sent(spy)).toBe('option');
		await app.engagebay.keys.set_api_key('stored');
		await app.engagebay.api.users.getProfile({});
		expect(sent(spy)).toBe('stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [engagebay(options)] });
		await expect(app.engagebay.api.users.getProfile({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
