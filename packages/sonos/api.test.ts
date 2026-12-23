import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sonos } from './index';

const key = process.env.SONOS_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live Sonos test. Set SONOS_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)(
	'checks households.list using a stored credential',
	async () => {
		if (!key) throw new Error('Missing Sonos credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sonos');
			const { sonos: account } = createCorsair({
				plugins: [sonos()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_access_token(key);
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await account.api.households.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
