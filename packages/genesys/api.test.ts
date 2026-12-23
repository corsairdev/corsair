import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { genesys } from './index';

const key = process.env.GENESYS_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live Genesys test. Set GENESYS_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)(
	'checks users.current using a stored credential',
	async () => {
		if (!key) throw new Error('Missing Genesys credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'genesys');
			const { genesys: account } = createCorsair({
				plugins: [genesys()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_access_token(key);
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await account.api.users.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
