import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { outseta } from './index';

const key = process.env.OUTSETA_API_KEY;
const apiSecret = process.env.OUTSETA_API_SECRET;
const subdomain = process.env.OUTSETA_SUBDOMAIN;
const enabled = key && apiSecret && subdomain;
if (!enabled)
	process.stderr.write(
		'Skipping live Outseta read. Set OUTSETA_API_KEY, OUTSETA_API_SECRET, OUTSETA_SUBDOMAIN to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && apiSecret && subdomain))
			throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'outseta');
			const { outseta: connection } = createCorsair({
				plugins: [outseta()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_api_secret(apiSecret);
			await connection.keys.set_subdomain(subdomain);
			expect(await connection.api.emailLists.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
