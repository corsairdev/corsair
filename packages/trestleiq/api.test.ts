import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { trestleiq } from './index';

const key = process.env.TRESTLEIQ_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Trestle live tests. Set TRESTLEIQ_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Trestle live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'trestleiq');
			const { trestleiq: account } = createCorsair({
				plugins: [trestleiq()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.usage.getKeyDetails({});
			expect(result.status).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
