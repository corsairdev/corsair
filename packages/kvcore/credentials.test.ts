import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kvcore } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			current_page: 1,
			data: [
				{
					id: 1,
					external_vendor_id: null,
					name: 'Test Lead Lead',
					email: 'leadtest13@test.com',
					status: 0,
					deal_type: 'buyer,seller',
					source: 'realtor.com',
					registered: '2019-08-05 19:48:14',
					created_at: '2019-08-05 19:48:14',
					updated_at: '2019-08-05 19:48:14',
					assigned_agent_id: null,
					assigned_agent_external_id: null,
				},
			],
			first_page_url: 'http://api.kvcore.com/v2/public/contacts?page=1',
			from: 1,
			last_page: 1,
			last_page_url: 'http://api.kvcore.com/v2/public/contacts?page=1',
			next_page_url: null,
			path: 'http://api.kvcore.com/v2/public/contacts',
			per_page: 500,
			prev_page_url: null,
			to: 1,
			total: 1,
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'kvcore', 'default');
		const app = createCorsair({
			plugins: [kvcore({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.kvcore.issue_new_dek();
		await app.kvcore.keys.issue_new_dek();
		await app.kvcore.api.contacts.list({
			email: 'test@test.com',
			status: [0, 4],
			hashtags: ['tag_one', 'tag_two'],
			limit: 25,
			page: 1,
		});
		expect(sent(spy)).toBe('Bearer option');
		await app.kvcore.keys.set_api_key('stored');
		await app.kvcore.api.contacts.list({
			email: 'test@test.com',
			status: [0, 4],
			hashtags: ['tag_one', 'tag_two'],
			limit: 25,
			page: 1,
		});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [kvcore(options)] });
		await expect(
			app.kvcore.api.contacts.list({
				email: 'test@test.com',
				status: [0, 4],
				hashtags: ['tag_one', 'tag_two'],
				limit: 25,
				page: 1,
			}),
		).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
	},
);
