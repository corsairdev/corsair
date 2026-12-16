import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { recruiterflow } from './index';

const key = process.env.RECRUITERFLOW_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Recruiterflow live tests. Set RECRUITERFLOW_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Recruiterflow live API', () => {
	it('verifies the configured Recruiterflow account', async () => {
		if (!key) throw new Error('Missing Recruiterflow test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'recruiterflow');
			const { recruiterflow: account } = createCorsair({
				plugins: [recruiterflow()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.jobs.count({ only_open: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
