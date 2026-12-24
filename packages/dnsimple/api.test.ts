import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dnsimple } from './index';

const key = process.env.DNSIMPLE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live DNSimple test. Set DNSIMPLE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks identity.current using a stored credential',
	async () => {
		if (!key) throw new Error('Missing DNSimple credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'dnsimple');
			const { dnsimple: account } = createCorsair({
				plugins: [dnsimple()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(await account.api.identity.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
