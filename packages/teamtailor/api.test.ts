import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teamtailor } from './index';

const key = process.env.TEAMTAILOR_API_KEY;
const region = process.env.TEAMTAILOR_REGION;
if (!key || !region)
	process.stderr.write(
		'Skipping Teamtailor live tests. Set TEAMTAILOR_REGION and TEAMTAILOR_API_KEY to enable them.\n',
	);

(key && region ? describe : describe.skip)('Teamtailor live API', () => {
	it('verifies the configured Teamtailor account', async () => {
		if (!key || !region) throw new Error('Missing Teamtailor test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'teamtailor');
			const { teamtailor: account } = createCorsair({
				plugins: [teamtailor()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_region(region);
			await account.keys.set_api_key(key);
			const result = await account.api.jobs.list({ size: 2 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
