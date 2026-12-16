import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { getleadsio } from './index';

const key = process.env.GETLEADSIO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping GetLeads.io live tests. Set GETLEADSIO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('GetLeads.io live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'getleadsio');
			const { getleadsio: account } = createCorsair({
				plugins: [getleadsio()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.usage.getFairUse({});
			expect(result.applies).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
