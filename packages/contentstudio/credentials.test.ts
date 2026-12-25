import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { contentstudio } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			status: true,
			message: 'User information retrieved successfully',
			data: {
				id: '64a1b2c3d4e5f6789012345',
				_id: '64a1b2c3d4e5f6789012345',
				firstname: 'John',
				lastname: 'Doe',
				full_name: 'John Doe',
				username: 'johndoe',
				email: 'john@example.com',
				phone_no: '+1234567890',
				image: '/uploads/profile/user.jpg',
				state: 'active',
				date_format: 'Y-m-d',
				time_format: 'H:i:s',
				created_at: '2024-01-15T10:30:00.000Z',
				authenticated_at: '2024-01-20T14:25:30.000Z',
			},
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('X-API-Key');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'contentstudio', 'default');
		const app = createCorsair({
			plugins: [contentstudio({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.contentstudio.issue_new_dek();
		await app.contentstudio.keys.issue_new_dek();
		await app.contentstudio.api.account.get({});
		expect(sent(spy)).toBe('option');
		await app.contentstudio.keys.set_api_key('stored');
		await app.contentstudio.api.account.get({});
		expect(sent(spy)).toBe('stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [contentstudio(options)] });
		await expect(app.contentstudio.api.account.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
