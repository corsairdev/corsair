import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { namecheap } from './index';

const key = process.env.NAMECHEAP_API_KEY;
const apiUser = process.env.NAMECHEAP_API_USER;
const clientIp = process.env.NAMECHEAP_CLIENT_IP;
if (!key || !apiUser || !clientIp)
	process.stderr.write(
		'Skipping Namecheap live tests. Set NAMECHEAP_API_KEY and NAMECHEAP_API_USER and NAMECHEAP_CLIENT_IP to enable them.\n',
	);

(key && apiUser && clientIp ? describe : describe.skip)(
	'Namecheap live API',
	() => {
		it('verifies the configured Namecheap account', async () => {
			if (!key || !apiUser || !clientIp)
				throw new Error('Missing Namecheap test credentials');
			const { db, cleanup } = createTestDatabase();
			try {
				await createIntegrationAndAccount(db, 'namecheap');
				const { namecheap: account } = createCorsair({
					plugins: [namecheap()],
					database: db,
					kek: randomBytes(32).toString('base64'),
				});
				await account.keys.issue_new_dek();
				await account.keys.set_api_user(apiUser);
				await account.keys.set_client_ip(clientIp);
				await account.keys.set_api_key(key);
				await expect(account.api.users.getBalances({})).resolves.toBeDefined();
			} finally {
				cleanup();
			}
		}, 35_000);
	},
);
