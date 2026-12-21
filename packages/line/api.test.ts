import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { line } from './index';

const key = process.env.LINE_API_KEY?.trim();
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping LINE live read. Set LINE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!key) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'line');
			const account = createCorsair({
				plugins: [line()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).line;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(await account.api.bot.getBotInfo({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
