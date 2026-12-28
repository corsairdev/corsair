import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { retool } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ success: true, data: [] }));
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('never sends a token from one place to an address from another', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'retool', 'default');
		const app = createCorsair({
			plugins: [
				retool({ key: 'option', baseUrl: 'https://option.retool.com' }),
			],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.retool.issue_new_dek();
		await app.retool.keys.issue_new_dek();
		await app.retool.api.users.list({ limit: 50 });
		expect(sent(spy)).toBe('Bearer option');
		expect(new URL(String(spy.mock.calls.at(-1)![0])).origin).toBe(
			'https://option.retool.com',
		);
		await app.retool.keys.set_api_key('stored');
		const before = spy.mock.calls.length;
		await expect(app.retool.api.users.list({})).rejects.toThrow('base_url');
		expect(spy.mock.calls.length).toBe(before);
		await app.retool.keys.set_base_url('acme.retool.com/apps');
		await app.retool.api.users.list({ limit: 50 });
		expect(sent(spy)).toBe('Bearer stored');
		expect(new URL(String(spy.mock.calls.at(-1)![0])).origin).toBe(
			'https://acme.retool.com',
		);
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string; baseUrl?: string }>([
	{},
	{ key: 'a' },
	{ baseUrl: 'https://acme.retool.com' },
	{ key: 'bad key', baseUrl: 'https://acme.retool.com' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [retool(options)] });
	await expect(app.retool.api.users.list({ limit: 50 })).rejects.toThrow(
		'auth-missing',
	);
	expect(spy).not.toHaveBeenCalled();
});
