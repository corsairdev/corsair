import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { meraki } from './index';

const key = process.env.MERAKI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Cisco Meraki live tests. Set MERAKI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Cisco Meraki live API', () => {
	it('verifies the configured Cisco Meraki account', async () => {
		if (!key) throw new Error('Missing Cisco Meraki test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'meraki');
			const { meraki: account } = createCorsair({
				plugins: [meraki()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.organizations.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
