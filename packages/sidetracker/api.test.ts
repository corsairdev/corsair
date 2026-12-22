import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sidetracker } from './index';

const key = process.env.SIDETRACKER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Sidetracker live tests. Set SIDETRACKER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Sidetracker live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sidetracker');
			const { sidetracker: account } = createCorsair({
				plugins: [sidetracker()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.lists.list({ page: 1, page_size: 10 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
