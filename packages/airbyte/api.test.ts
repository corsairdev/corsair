import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airbyte } from './index';

const key = process.env.AIRBYTE_API_KEY?.trim();
const clientId = process.env.AIRBYTE_CLIENT_ID?.trim();
const baseUrl = process.env.AIRBYTE_BASE_URL?.trim();

const enabled = process.env.AIRBYTE_LIVE === '1' && key && clientId && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Airbyte live read. Set AIRBYTE_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'airbyte');
			const account = createCorsair({
				plugins: [airbyte()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).airbyte;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_client_id(clientId!);
			await account.keys.set_base_url(baseUrl!);
			expect(
				await account.api.workspaces.listWorkspaces({ limit: 1, offset: 0 }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
