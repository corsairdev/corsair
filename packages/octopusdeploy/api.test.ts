import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { octopusdeploy } from './index';

const key = process.env.OCTOPUSDEPLOY_API_KEY?.trim();
const baseUrl = process.env.OCTOPUSDEPLOY_BASE_URL?.trim();

const enabled = process.env.OCTOPUSDEPLOY_LIVE === '1' && key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping OctopusDeploy live read. Set OCTOPUSDEPLOY_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'octopusdeploy');
			const account = createCorsair({
				plugins: [octopusdeploy()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).octopusdeploy;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_base_url(baseUrl!);
			expect(await account.api.users.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
