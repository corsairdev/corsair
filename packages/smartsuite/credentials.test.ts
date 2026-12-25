import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { smartsuite } from './index';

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
		await createIntegrationAndAccount(db.db, 'smartsuite', 'default');
		const app = createCorsair({
			plugins: [smartsuite({ key: 'option', workspaceId: 'sv25cxf2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.smartsuite.issue_new_dek();
		await app.smartsuite.keys.issue_new_dek();
		await app.smartsuite.api.solutions.list({ fields: ['id', 'name'] });
		expect(sent(spy)).toBe('Token option');
		await app.smartsuite.keys.set_api_key('stored');
		await app.smartsuite.api.solutions.list({ fields: ['id', 'name'] });
		expect(sent(spy)).toBe('Token stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string; workspaceId?: string }>([
	{},
	{ key: '', workspaceId: 'sv25cxf2' },
	{ key: 'bad key', workspaceId: 'sv25cxf2' },
	{ key: 'option' },
	{ key: 'option', workspaceId: 'https://example.org/sv25cxf2' },
])('refuses %j before a request', async (options) => {
	const spy = mock();
	const app = createCorsair({ plugins: [smartsuite(options)] });
	await expect(
		app.smartsuite.api.solutions.list({ fields: ['id', 'name'] }),
	).rejects.toThrow('auth-missing');
	expect(spy).not.toHaveBeenCalled();
});
it.each([
	'sv25cxf2',
	' sv25cxf2 ',
	'app.smartsuite.com/sv25cxf2',
	'https://app.smartsuite.com/sv25cxf2/solution/62c4b/63a1?view=1#top',
])('takes %s for the workspace', async (workspaceId) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [smartsuite({ key: 'k', workspaceId })],
	});
	await app.smartsuite.api.solutions.list({});
	const { headers } = spy.mock.calls[0]![1]!;
	expect(new Headers(headers).get('ACCOUNT-ID')).toBe('sv25cxf2');
});
