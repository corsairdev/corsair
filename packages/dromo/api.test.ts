import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dromo } from './index';

const key = process.env.DROMO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Dromo live tests. Set DROMO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Dromo live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'dromo');
			const { dromo: account } = createCorsair({
				plugins: [dromo()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.schemas.list({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
