import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { circleso } from './index';

const key = process.env.CIRCLESO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Circle live tests. Set CIRCLESO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Circle live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing Circle test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'circleso');
			const { circleso: account } = createCorsair({
				plugins: [circleso()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.spaces.list({ per_page: 1 });
			expect(result.records).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
