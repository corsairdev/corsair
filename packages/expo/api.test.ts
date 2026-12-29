import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { expo } from './index';

const key = process.env.EXPO_API_KEY?.trim();

const enabled = process.env.EXPO_LIVE === '1' && key;
if (!enabled)
	process.stderr.write(
		'Skipping Expo live read. Set EXPO_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'expo');
			const account = createCorsair({
				plugins: [expo()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).expo;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			expect(await account.api.account.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
