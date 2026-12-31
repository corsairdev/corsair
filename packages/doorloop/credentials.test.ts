import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { doorloop } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			id: '64a1f0c2e4b0a1b2c3d4e5e5',
			firstName: 'Jane',
			lastName: 'Doe',
			name: 'Jane Doe',
			jobTitle: 'Property Manager',
			active: true,
			status: 'Active',
			loginEmail: 'jane.doe@example.com',
			role: '64a1f0c2e4b0a1b2c3d4e5b7',
			properties: ['64a1f0c2e4b0a1b2c3d4e5f6'],
			lastSeenAt: '2026-02-01T09:00:00.000Z',
			timezone: 'America/New_York',
			createdAt: '2026-01-15T14:32:10.000Z',
			updatedAt: '2026-02-01T09:05:44.000Z',
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'doorloop', 'default');
		const app = createCorsair({
			plugins: [doorloop({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.doorloop.issue_new_dek();
		await app.doorloop.keys.issue_new_dek();
		await app.doorloop.api.users.getCurrent({});
		expect(sent(spy)).toBe('Bearer option');
		await app.doorloop.keys.set_api_key('stored');
		await app.doorloop.api.users.getCurrent({});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [doorloop(options)] });
		await expect(app.doorloop.api.users.getCurrent({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
