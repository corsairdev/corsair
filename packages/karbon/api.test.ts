import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { karbon } from './index';

const key = process.env.KARBON_API_KEY;
const accessKey = process.env.KARBON_ACCESS_KEY;
const enabled = key && accessKey;
if (!enabled)
	process.stderr.write(
		'Skipping live Karbon read. Set KARBON_API_KEY, KARBON_ACCESS_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && accessKey)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'karbon');
			const { karbon: connection } = createCorsair({
				plugins: [karbon()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_access_key(accessKey);
			expect(await connection.api.tenantSettings.get({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
