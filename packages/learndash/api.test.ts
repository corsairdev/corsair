import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { learndash } from './index';

const key = process.env.LEARNDASH_API_KEY;
const username = process.env.LEARNDASH_USERNAME;
const siteUrl = process.env.LEARNDASH_SITE_URL;
const enabled = key && username && siteUrl;
if (!enabled)
	process.stderr.write(
		'Skipping live LearnDash read. Set LEARNDASH_API_KEY, LEARNDASH_USERNAME, LEARNDASH_SITE_URL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && username && siteUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'learndash');
			const { learndash: connection } = createCorsair({
				plugins: [learndash()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_username(username);
			await connection.keys.set_site_url(siteUrl);
			expect(await connection.api.account.get({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
