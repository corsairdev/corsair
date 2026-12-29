import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { leonardo } from './index';

const key = process.env.LEONARDO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Leonardo.Ai live tests. Set LEONARDO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Leonardo.Ai live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'leonardo');
			const { leonardo: account } = createCorsair({
				plugins: [leonardo()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.models.listAvailable({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
