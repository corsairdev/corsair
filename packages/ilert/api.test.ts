import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ilert } from './index';

const key = process.env.ILERT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Ilert live tests. Set ILERT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Ilert live API', () => {
	it('verifies the configured Ilert account', async () => {
		if (!key) throw new Error('Missing Ilert test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'ilert');
			const { ilert: account } = createCorsair({
				plugins: [ilert()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.api.teams.list({ 'start-index': 0, 'max-results': 5 });
		} finally {
			cleanup();
		}
	}, 35_000);
});
