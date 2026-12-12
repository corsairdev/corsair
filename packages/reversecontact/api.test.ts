import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reversecontact } from './index';

const key = process.env.REVERSECONTACT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Reverse Contact live tests. Set REVERSECONTACT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Reverse Contact live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing Reverse Contact test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'reversecontact');
			const { reversecontact: account } = createCorsair({
				plugins: [reversecontact()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.credits.getUsage({});
			expect(result.quotas ?? result.data?.cachedAllowance).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
