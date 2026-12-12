import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { matterport } from './index';

const key = process.env.MATTERPORT_API_KEY;
const apiSecret = process.env.MATTERPORT_API_SECRET;
if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Matterport live tests. Set MATTERPORT_API_KEY and MATTERPORT_API_SECRET to enable them.\n',
	);

(key && apiSecret ? describe : describe.skip)(
	'Matterport live Model API',
	() => {
		it('lists models visible to the configured token', async () => {
			if (!key || !apiSecret)
				throw new Error('Missing Matterport test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'matterport');
				const { matterport: account } = createCorsair({
					plugins: [matterport()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();
				await account.keys.set_api_key(key);
				await account.keys.set_api_secret(apiSecret);
				await expect(
					account.api.models.list({ pageSize: 1 }),
				).resolves.toMatchObject({
					totalResults: expect.any(Number),
				});
			} finally {
				cleanup();
			}
		}, 35_000);
	},
);
