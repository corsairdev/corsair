import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { remotecom } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			data: {
				client_id: '1pws9iw986yq1ec57h159q29l',
				integration: {
					contact_email: 'partner_admin@example.com',
					display_name: 'Integration Display Name',
					name: 'integration_partner',
				},
			},
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'remotecom', 'default');
		const app = createCorsair({
			plugins: [remotecom({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.remotecom.issue_new_dek();
		await app.remotecom.keys.issue_new_dek();
		await app.remotecom.api.account.get({});
		expect(sent(spy)).toBe('Bearer option');
		await app.remotecom.keys.set_api_key('stored');
		await app.remotecom.api.account.get({});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [remotecom(options)] });
		await expect(app.remotecom.api.account.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
