import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { xata } from './index';

const key = process.env.XATA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Xata live tests. Set XATA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Xata live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'xata');
			const { xata: account } = createCorsair({
				plugins: [xata()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.organizations.list({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
