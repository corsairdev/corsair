import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { templatefox } from './index';

const key = process.env.TEMPLATEFOX_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping TemplateFox live tests. Set TEMPLATEFOX_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('TemplateFox live API', () => {
	it('verifies the configured TemplateFox account', async () => {
		if (!key) throw new Error('Missing TemplateFox test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'templatefox');
			const { templatefox: account } = createCorsair({
				plugins: [templatefox()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.account.get({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
