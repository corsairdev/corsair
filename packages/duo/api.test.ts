import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { duo } from './index';

const key =
	process.env.DUO_INTEGRATION_KEY &&
	process.env.DUO_API_HOST &&
	process.env.DUO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Cisco Duo live tests. Set DUO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Cisco Duo live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing test API key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'duo');
			const { duo: account } = createCorsair({
				plugins: [duo()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			if (process.env.DUO_INTEGRATION_KEY)
				await account.keys.set_integration_key(
					process.env.DUO_INTEGRATION_KEY!,
				);
			if (process.env.DUO_API_HOST)
				await account.keys.set_api_host(process.env.DUO_API_HOST!);
			const result = await account.api.info.getSummary({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	});
});
