import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { captivate } from './index';

const key = process.env.CAPTIVATE_API_KEY;
const userId = process.env.CAPTIVATE_USER_ID;
const enabled = key && userId;
if (!enabled)
	process.stderr.write(
		'Skipping live Captivate read. Set CAPTIVATE_API_KEY, CAPTIVATE_USER_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && userId)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'captivate');
			const { captivate: connection } = createCorsair({
				plugins: [captivate()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_user_id(userId);
			expect(await connection.api.users.me({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
