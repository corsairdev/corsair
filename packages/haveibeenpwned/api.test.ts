import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { haveibeenpwned } from './index.js';

const key = process.env.HAVEIBEENPWNED_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Have I Been Pwned live tests. Set HAVEIBEENPWNED_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Have I Been Pwned live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'haveibeenpwned');
			const { haveibeenpwned: account } = createCorsair({
				plugins: [haveibeenpwned()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.subscription.getStatus({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
