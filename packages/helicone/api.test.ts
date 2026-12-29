import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { helicone } from './index';

const key = process.env.HELICONE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Helicone live tests. Set HELICONE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Helicone live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'helicone');
			const { helicone: account } = createCorsair({
				plugins: [helicone()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.HELICONE_REGION)
				await account.keys.set_region(process.env.HELICONE_REGION!);
			const result = await account.api.requests.count({
				body: { filter: 'all' },
			});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
