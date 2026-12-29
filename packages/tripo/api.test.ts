import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tripo } from './index';

const key = process.env.TRIPO_API_KEY;
const live = process.env.TRIPO_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping Tripo live tests. Set TRIPO_LIVE=1 and TRIPO_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Tripo live API', () => {
	it('calls account.getBalance', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'tripo');
			const { tripo: account } = createCorsair({
				plugins: [tripo()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.account.getBalance({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
