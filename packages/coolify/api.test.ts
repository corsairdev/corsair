import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { coolify } from './index';

const key = process.env.COOLIFY_API_KEY;
const baseUrl = process.env.COOLIFY_BASE_URL;
if (!key || !baseUrl)
	process.stderr.write(
		'Skipping Coolify live tests. Set COOLIFY_API_KEY and COOLIFY_BASE_URL to enable them.\n',
	);

(key && baseUrl ? describe : describe.skip)('Coolify live API', () => {
	it('verifies the configured Coolify account', async () => {
		if (!key || !baseUrl) throw new Error('Missing Coolify test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'coolify');
			const { coolify: account } = createCorsair({
				plugins: [coolify()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_base_url(baseUrl);
			await account.keys.set_api_key(key);
			await expect(account.api.projects.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
