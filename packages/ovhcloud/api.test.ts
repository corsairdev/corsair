import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ovhcloud } from './index';

const key = process.env.OVHCLOUD_API_KEY;
const enabled =
	key &&
	process.env.OVHCLOUD_APPLICATION_SECRET &&
	process.env.OVHCLOUD_CONSUMER_KEY &&
	process.env.OVHCLOUD_REGION;

if (!enabled || !key)
	process.stderr.write(
		'Skipping OVHcloud live tests. Set OVHCLOUD_API_KEY, OVHCLOUD_APPLICATION_SECRET, OVHCLOUD_CONSUMER_KEY and OVHCLOUD_REGION.\n',
	);

(enabled ? describe : describe.skip)('OVHcloud live API', () => {
	it('verifies the configured OVHcloud account', async () => {
		if (!enabled || !key) throw new Error('Missing OVHcloud test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'ovhcloud');
			const { ovhcloud: account } = createCorsair({
				plugins: [ovhcloud()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.keys.set_region(process.env.OVHCLOUD_REGION ?? '');
			await account.keys.set_consumer_key(
				process.env.OVHCLOUD_CONSUMER_KEY ?? '',
			);
			await account.keys.set_application_secret(
				process.env.OVHCLOUD_APPLICATION_SECRET ?? '',
			);
			await expect(account.api.account.getDetails({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
