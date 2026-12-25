import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mightynetworks } from './index';

const reply = { user: { id: 1 }, network: { id: 12345 } };
const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(reply));
const sent = (spy: ReturnType<typeof mock>) => {
	const [url, init] = spy.mock.calls.at(-1)!;
	return [String(url), new Headers(init?.headers).get('Authorization')];
};

it.each([
	['12345', '12345'],
	['my-community', 'my-community'],
	['my-community.mn.co', 'my-community'],
	['https://my-community.mn.co/', 'my-community'],
	['https://My-Community.mn.co/feed?autojoin=1#top', 'my-community'],
	['https://my-community.mn.co/admin/settings/api_keys', 'my-community'],
])('takes %s as the Network', async (network, expected) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [mightynetworks({ key: 'secret', network })],
	});
	await app.mightynetworks.api.me.get({});
	expect(sent(spy)).toEqual([
		'https://api.mn.co/admin/v1/networks/' + expected + '/me',
		'Bearer secret',
	]);
});
it.each<{ key?: string; network?: string }>([
	{ key: 'secret' },
	{ network: '12345' },
	{ key: 'secret', network: 'https://community.example.org' },
	{ key: 'secret', network: '../other' },
	{ key: 'bad key', network: '12345' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [mightynetworks(options)] });
	await expect(app.mightynetworks.api.me.get({})).rejects.toThrow(
		'auth-missing',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('prefers each stored value and takes the rest from the options', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'mightynetworks', 'default');
		const app = createCorsair({
			plugins: [mightynetworks({ key: 'option', network: 'from-options' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.mightynetworks.issue_new_dek();
		await app.mightynetworks.keys.issue_new_dek();
		await app.mightynetworks.keys.set_api_key('stored');
		await app.mightynetworks.api.me.get({});
		expect(sent(spy)).toEqual([
			'https://api.mn.co/admin/v1/networks/from-options/me',
			'Bearer stored',
		]);
		await app.mightynetworks.keys.set_network('https://saved.mn.co/');
		await app.mightynetworks.api.me.get({});
		expect(sent(spy)[0]).toBe('https://api.mn.co/admin/v1/networks/saved/me');
	} finally {
		db.cleanup();
	}
});
