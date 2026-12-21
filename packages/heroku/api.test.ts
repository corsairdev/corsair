import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { heroku } from './index';

const key = process.env.HEROKU_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Heroku live tests. Set FEEDBIN_EMAIL and HEROKU_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Heroku live API', () => {
	it('verifies the configured Heroku account', async () => {
		if (!key) throw new Error('Missing Heroku test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'heroku');
			const { heroku: account } = createCorsair({
				plugins: [heroku()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await expect(account.api.account.get({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
