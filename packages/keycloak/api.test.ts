import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { keycloak } from './index';

const key = process.env.KEYCLOAK_API_KEY?.trim();
const clientId = process.env.KEYCLOAK_CLIENT_ID?.trim();
const realm = process.env.KEYCLOAK_REALM?.trim();
const baseUrl = process.env.KEYCLOAK_BASE_URL?.trim();

const enabled =
	process.env.KEYCLOAK_LIVE === '1' && key && clientId && realm && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Keycloak live read. Set KEYCLOAK_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'keycloak');
			const account = createCorsair({
				plugins: [keycloak()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).keycloak;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_client_id(clientId!);
			await account.keys.set_realm(realm!);
			await account.keys.set_base_url(baseUrl!);
			expect(
				await account.api.realms.list({ briefRepresentation: true }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
