import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clientify } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			count: 123,
			next: 'http://api.example.org/accounts/?page=4',
			previous: 'http://api.example.org/accounts/?page=2',
			results: [
				{
					url: 'https://example.org/page',
					id: 1234,
					username: 'sam',
					first_name: 'First name',
					last_name: 'Last name',
					is_active: true,
					country: 'ES',
					phone: '+15550100',
					inbox_user: 'Inbox user',
					sales_user: 'Sales user',
					website: 'Website',
					language: 'en',
					online_status: 'Online status',
					whatsapp_number: 'Whatsapp number',
					virtual_meeting_url: 'Virtual meeting url',
					full_name: 'Full name',
					time_zone: 'Time zone',
					email: 'sam@example.org',
					company_id: 1234,
					company_name: 'Company name',
					short_name: 'Short name',
					full_short_name: 'Full short name',
					locale: 'en',
					street: 'Main Street 1',
					city: 'Berlin',
					state: 'State',
					postal_code: 'Postal code',
					account_status: 'Account status',
				},
			],
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'clientify', 'default');
		const app = createCorsair({
			plugins: [clientify({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.clientify.issue_new_dek();
		await app.clientify.keys.issue_new_dek();
		await app.clientify.api.users.list({ page: 1, page_size: 25 });
		expect(sent(spy)).toBe('Token option');
		await app.clientify.keys.set_api_key('stored');
		await app.clientify.api.users.list({ page: 1, page_size: 25 });
		expect(sent(spy)).toBe('Token stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [clientify(options)] });
		await expect(
			app.clientify.api.users.list({ page: 1, page_size: 25 }),
		).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
	},
);
