import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { stability } from './index';

const key = process.env.STABILITY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Stability AI live tests. Set STABILITY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Stability AI live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'stability');
			const { stability: account } = createCorsair({
				plugins: [stability()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.user.getBalance({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
