import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bigcartel } from './index';

const access = process.env.BIGCARTEL_ACCESS_TOKEN;
const shop = process.env.BIGCARTEL_SHOP_ID;
if (!access || !shop)
	process.stderr.write(
		'Skipping Big Cartel live check. Set BIGCARTEL_ACCESS_TOKEN and BIGCARTEL_SHOP_ID.\n',
	);
(access && shop ? it : it.skip)(
	'verifies the connected shop',
	async () => {
		if (!access || !shop) throw new Error('Big Cartel credentials missing');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'bigcartel');
			const account = createCorsair({
				plugins: [bigcartel()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).bigcartel;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token(access);
			await account.keys.set_shop_id(shop);
			expect(String((await account.api.account.get({})).data.id)).toBe(shop);
		} finally {
			cleanup();
		}
	},
	35000,
);
