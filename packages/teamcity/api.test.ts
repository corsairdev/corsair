import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teamcity } from './index';

const key = process.env.TEAMCITY_API_KEY?.trim();
const baseUrl = process.env.TEAMCITY_BASE_URL?.trim();

const enabled = process.env.TEAMCITY_LIVE === '1' && key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping TeamCity live read. Set TEAMCITY_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'teamcity');
			const account = createCorsair({
				plugins: [teamcity()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).teamcity;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_base_url(baseUrl!);
			expect(await account.api.account.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
