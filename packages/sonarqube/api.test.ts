import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sonarqube } from './index';

const key = process.env.SONARQUBE_API_KEY?.trim();
const baseUrl = process.env.SONARQUBE_BASE_URL?.trim();

const enabled = process.env.SONARQUBE_LIVE === '1' && key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping SonarQube live read. Set SONARQUBE_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sonarqube');
			const account = createCorsair({
				plugins: [sonarqube()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).sonarqube;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_base_url(baseUrl!);
			expect(
				await account.api.favorites.search({ p: 1, ps: 10 }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
