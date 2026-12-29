import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ridewithgps } from './index';

const token = process.env.RIDEWITHGPS_AUTH_TOKEN;
const key = process.env.RIDEWITHGPS_API_KEY;
if (!key || !token)
	process.stderr.write(
		'Skipping live RideWithGPS test. Set RIDEWITHGPS_API_KEY and RIDEWITHGPS_AUTH_TOKEN to enable it.\n',
	);
(key && token ? it : it.skip)(
	'fetches the current user using a stored credential',
	async () => {
		if (!key || !token) throw new Error('Missing RideWithGPS credential');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'ridewithgps');
			const { ridewithgps: account } = createCorsair({
				plugins: [ridewithgps()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_auth_token(token);
			expect((await account.api.users.current({})).user.id).toBeDefined();
		} finally {
			cleanup();
		}
	},
);
