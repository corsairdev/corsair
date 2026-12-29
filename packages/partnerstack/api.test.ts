import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { partnerstack } from './index';

const key = process.env.PARTNERSTACK_API_KEY;
const secretKey = process.env.PARTNERSTACK_SECRET_KEY;
const enabled = key && secretKey;
if (!enabled)
	process.stderr.write(
		'Skipping live PartnerStack read. Set PARTNERSTACK_API_KEY, PARTNERSTACK_SECRET_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && secretKey)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'partnerstack');
			const { partnerstack: connection } = createCorsair({
				plugins: [partnerstack()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_secret_key(secretKey);
			expect(await connection.api.groups.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
