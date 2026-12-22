import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pulumi } from './index';

const key = process.env.PULUMI_API_KEY?.trim();

const enabled = process.env.PULUMI_LIVE === '1' && key;
if (!enabled)
	process.stderr.write(
		'Skipping Pulumi live read. Set PULUMI_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'pulumi');
			const account = createCorsair({
				plugins: [pulumi()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).pulumi;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			expect(await account.api.account.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
