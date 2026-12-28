import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { leadsimple } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			accounting_software: '1200',
			created_at: '2027-01-04T12:00:00Z',
			door_count: 3,
			gclid: 'Gclid',
			how_did_you_hear: 'How did you hear',
			how_did_you_hear_other: 'How did you hear other',
			id: 1234,
			mrr: 99,
			name: 'Acme',
			owner_email: 'Owner email',
			owner_name: 'Owner name',
			owner_phone: 'Owner phone',
			plan_name: 'Plan name',
			spoke_to_sales: true,
			trial_status: true,
			uid: 'Uid',
			unit_type: 'Unit type',
			updated_at: '2027-01-04T12:00:00Z',
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'leadsimple', 'default');
		const app = createCorsair({
			plugins: [leadsimple({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.leadsimple.issue_new_dek();
		await app.leadsimple.keys.issue_new_dek();
		await app.leadsimple.api.account.get({});
		expect(sent(spy)).toBe('Bearer option');
		await app.leadsimple.keys.set_api_key('stored');
		await app.leadsimple.api.account.get({});
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [leadsimple(options)] });
		await expect(app.leadsimple.api.account.get({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
