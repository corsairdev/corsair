import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bolcom } from './index';

const key = process.env.BOLCOM_API_KEY;
const clientId = process.env.BOLCOM_CLIENT_ID;
if (!key || !clientId)
	process.stderr.write(
		'Skipping bol live tests. Set BOLCOM_API_KEY and BOLCOM_CLIENT_ID to enable them.\n',
	);

(key && clientId ? describe : describe.skip)('bol live API', () => {
	it('verifies the configured bol account', async () => {
		if (!key || !clientId) throw new Error('Missing bol test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'bolcom');
			const { bolcom: account } = createCorsair({
				plugins: [bolcom()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_client_id(clientId);
			await account.keys.set_api_key(key);
			await expect(account.api.offers.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
