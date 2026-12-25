import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { foxyio } from './index';

const refresh = process.env.FOXYIO_REFRESH_TOKEN;
const id = process.env.FOXYIO_CLIENT_ID;
const secret = process.env.FOXYIO_CLIENT_SECRET;
const ready = refresh && id && secret;
if (!ready)
	process.stderr.write(
		'Skipping live Foxy check. Set FOXYIO_CLIENT_ID, FOXYIO_CLIENT_SECRET and FOXYIO_REFRESH_TOKEN to enable it.\n',
	);
(ready ? it : it.skip)('checks stored credentials on a free read', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'foxyio', 'default');
		const client = createCorsair({
			plugins: [foxyio({ authType: 'api_key' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await client.keys.foxyio.issue_new_dek();
		const account = client.foxyio;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(refresh!);
		await account.keys.set_client_id(id!);
		await account.keys.set_client_secret(secret!);
		expect(await account.api.account.get({})).toBeDefined();
	} finally {
		db.cleanup();
	}
});
