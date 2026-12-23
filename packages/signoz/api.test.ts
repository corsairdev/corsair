import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { signoz } from './index';

const key = process.env.SIGNOZ_API_KEY;

if (!key || !process.env.SIGNOZ_BASE_URL)
	process.stderr.write(
		'Skipping SigNoz live tests. Set SIGNOZ_API_KEY to enable them.\n',
	);

(key && process.env.SIGNOZ_BASE_URL ? describe : describe.skip)(
	'SigNoz live API',
	() => {
		it('verifies the configured SigNoz account', async () => {
			if (!key || !process.env.SIGNOZ_BASE_URL)
				throw new Error('Missing SigNoz test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'signoz');
				const { signoz: account } = createCorsair({
					plugins: [signoz()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();

				await account.keys.set_api_key(key);
				await account.keys.set_base_url(process.env.SIGNOZ_BASE_URL ?? '');
				await expect(account.api.serviceAccounts.me({})).resolves.toBeDefined();
			} finally {
				cleanup();
			}
		}, 35_000);
	},
);
