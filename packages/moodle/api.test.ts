import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { moodle } from './index';

const key = process.env.MOODLE_API_KEY?.trim();
const baseUrl = process.env.MOODLE_BASE_URL?.trim();
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Moodle live read. Set MOODLE_API_KEY and MOODLE_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && baseUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'moodle');
			const account = createCorsair({
				plugins: [moodle()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).moodle;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_base_url(baseUrl);
			expect(await account.api.site.info({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
