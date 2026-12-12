import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blockrun } from './index';

const key = process.env.BLOCKRUN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping BlockRun live tests. Set BLOCKRUN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('BlockRun live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'blockrun');
			const { blockrun: account } = createCorsair({
				plugins: [blockrun()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.billing.getCredits({});
			expect(result.remaining_usd).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
