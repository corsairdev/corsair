import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { datalegion } from './index';

const key = process.env.DATALEGION_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Data Legion live tests. Set DATALEGION_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Data Legion live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing Data Legion test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'datalegion');
			const { datalegion: account } = createCorsair({
				plugins: [datalegion()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.credits.getBalance({});
			expect(result.contracts).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
