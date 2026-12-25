import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { birdeye } from './index';

const key = process.env.BIRDEYE_API_KEY;
const businessNumber = process.env.BIRDEYE_BUSINESS_NUMBER;
const enabled = key && businessNumber;
if (!enabled)
	process.stderr.write(
		'Skipping live Birdeye read. Set BIRDEYE_API_KEY, BIRDEYE_BUSINESS_NUMBER to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && businessNumber)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'birdeye');
			const { birdeye: connection } = createCorsair({
				plugins: [birdeye()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_business_number(businessNumber);
			expect(await connection.api.business.getTree({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
