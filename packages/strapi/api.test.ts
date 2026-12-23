import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { strapi } from './index';

const key = process.env.STRAPI_API_KEY;

if (!key || !process.env.STRAPI_BASE_URL)
	process.stderr.write(
		'Skipping Strapi live tests. Set STRAPI_API_KEY to enable them.\n',
	);

(key && process.env.STRAPI_BASE_URL ? describe : describe.skip)(
	'Strapi live API',
	() => {
		it('verifies the configured Strapi account', async () => {
			if (!key || !process.env.STRAPI_BASE_URL)
				throw new Error('Missing Strapi test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'strapi');
				const { strapi: account } = createCorsair({
					plugins: [strapi()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();

				await account.keys.set_api_key(key);
				await account.keys.set_base_url(process.env.STRAPI_BASE_URL ?? '');
				await expect(
					account.api.media.listPage({ pagination: { page: 1, pageSize: 1 } }),
				).resolves.toBeDefined();
			} finally {
				cleanup();
			}
		}, 35_000);
	},
);
