import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { glide } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ data: [] }));
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'glide', 'default');
		const app = createCorsair({
			plugins: [glide({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.glide.issue_new_dek();
		await app.glide.keys.issue_new_dek();
		await app.glide.api.tables.list({});
		expect(sent(spy)).toBe('Bearer option');
		await app.glide.keys.set_api_key('stored');
		await app.glide.api.tables.list({});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [glide(options)] });
		await expect(app.glide.api.tables.list({})).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
	},
);
