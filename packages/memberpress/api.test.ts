import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { memberpress } from './index';

const key = process.env.MEMBERPRESS_API_KEY;
const siteUrl = process.env.MEMBERPRESS_SITE_URL;
const enabled = key && siteUrl;
if (!enabled)
	process.stderr.write(
		'Skipping live MemberPress read. Set MEMBERPRESS_API_KEY, MEMBERPRESS_SITE_URL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && siteUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'memberpress');
			const { memberpress: connection } = createCorsair({
				plugins: [memberpress()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_site_url(siteUrl);
			expect(await connection.api.memberships.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
