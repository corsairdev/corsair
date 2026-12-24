import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { drip } from './index';

const key = process.env.DRIP_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Drip test. Set DRIP_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks accounts.list using a stored credential',
	async () => {
		if (!key) throw new Error('Missing Drip credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'drip');
			const { drip: account } = createCorsair({
				plugins: [drip()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(await account.api.accounts.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
