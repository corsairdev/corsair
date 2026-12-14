import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aiark } from './index';

const key = process.env.AIARK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping AI Ark live tests. Set AIARK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('AI Ark live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'aiark');
			const { aiark: account } = createCorsair({
				plugins: [aiark()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.credits.getBalance({});
			expect(result.total).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
