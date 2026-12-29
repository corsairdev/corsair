import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { porkbun } from './index';

const key = process.env.PORKBUN_API_KEY;
const secretApiKey = process.env.PORKBUN_SECRET_API_KEY;
if (!key || !secretApiKey)
	process.stderr.write(
		'Skipping Porkbun live tests. Set PORKBUN_API_KEY and PORKBUN_SECRET_API_KEY to enable them.\n',
	);

(key && secretApiKey ? describe : describe.skip)('Porkbun live API', () => {
	it('verifies the configured Porkbun account', async () => {
		if (!key || !secretApiKey)
			throw new Error('Missing Porkbun test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'porkbun');
			const { porkbun: account } = createCorsair({
				plugins: [porkbun()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_secret_api_key(secretApiKey);
			await account.keys.set_api_key(key);
			await expect(account.api.domain.list({})).resolves.toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
