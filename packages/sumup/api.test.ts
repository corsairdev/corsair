import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sumup } from './index';

const key = process.env.SUMUP_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live SumUp test. Set SUMUP_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks memberships.list using a stored credential',
	async () => {
		if (!key) throw new Error('Missing SumUp credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sumup');
			const { sumup: account } = createCorsair({
				plugins: [sumup()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(await account.api.memberships.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
