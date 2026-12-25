import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { typesense } from './index';

const key = process.env.TYPESENSE_API_KEY;
const baseUrl = process.env.TYPESENSE_BASE_URL;
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping live Typesense read. Set TYPESENSE_API_KEY, TYPESENSE_BASE_URL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && baseUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'typesense');
			const { typesense: connection } = createCorsair({
				plugins: [typesense()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_base_url(baseUrl);
			expect(await connection.api.collections.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
