import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { optimizely } from './index';

const key = process.env.OPTIMIZELY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Optimizely test. Set OPTIMIZELY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks projects.list using a stored credential',
	async () => {
		if (!key) throw new Error('Missing Optimizely credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'optimizely');
			const { optimizely: account } = createCorsair({
				plugins: [optimizely()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(await account.api.projects.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
