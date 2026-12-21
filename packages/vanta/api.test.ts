import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vanta } from './index';

const key = process.env.VANTA_CLIENT_ID && process.env.VANTA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Vanta live tests. Set VANTA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Vanta live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'vanta');
			const { vanta: account } = createCorsair({
				plugins: [vanta()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.VANTA_CLIENT_ID)
				await account.keys.set_client_id(process.env.VANTA_CLIENT_ID!);
			if (process.env.VANTA_ENVIRONMENT)
				await account.keys.set_environment(process.env.VANTA_ENVIRONMENT!);
			if (process.env.VANTA_SCOPE)
				await account.keys.set_scope(process.env.VANTA_SCOPE!);
			if (process.env.VANTA_ACCESS)
				await account.keys.set_access(process.env.VANTA_ACCESS!);
			const result = await account.api.organization.get({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
