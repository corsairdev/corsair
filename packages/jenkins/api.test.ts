import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jenkins } from './index';

const key = process.env.JENKINS_API_KEY?.trim();
const username = process.env.JENKINS_USERNAME?.trim();
const baseUrl = process.env.JENKINS_BASE_URL?.trim();

const enabled = process.env.JENKINS_LIVE === '1' && key && username && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Jenkins live read. Set JENKINS_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'jenkins');
			const account = createCorsair({
				plugins: [jenkins()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).jenkins;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_username(username!);
			await account.keys.set_base_url(baseUrl!);
			expect(await account.api.account.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
