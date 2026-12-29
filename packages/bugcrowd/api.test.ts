import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bugcrowd } from './index';

const key = process.env.BUGCROWD_USERNAME && process.env.BUGCROWD_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Bugcrowd live tests. Set BUGCROWD_API_KEY and BUGCROWD_USERNAME to enable them.\n',
	);

(key ? describe : describe.skip)('Bugcrowd live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'bugcrowd');
			const { bugcrowd: account } = createCorsair({
				plugins: [bugcrowd()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.BUGCROWD_USERNAME)
				await account.keys.set_username(process.env.BUGCROWD_USERNAME!);
			const result = await account.api.programs.list({ 'page[limit]': 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
