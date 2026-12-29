import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hackerone } from './index';

const key = process.env.HACKERONE_USERNAME && process.env.HACKERONE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping HackerOne live tests. Set HACKERONE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('HackerOne live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'hackerone');
			const { hackerone: account } = createCorsair({
				plugins: [hackerone()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.HACKERONE_USERNAME)
				await account.keys.set_username(process.env.HACKERONE_USERNAME!);
			const result = await account.api.programs.list({ 'page[size]': 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
