import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { braintrust } from './index';

const key = process.env.BRAINTRUST_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Braintrust live tests. Set BRAINTRUST_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Braintrust live API', () => {
	it('verifies the configured Braintrust account', async () => {
		if (!key) throw new Error('Missing Braintrust test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'braintrust');
			const { braintrust: account } = createCorsair({
				plugins: [braintrust()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			await account.api.projects.list({
				limit: 5,
				ids: [
					'12345678-1234-4123-8123-123456789012',
					'22345678-1234-4123-8123-123456789012',
				],
			});
		} finally {
			cleanup();
		}
	}, 35_000);
});
