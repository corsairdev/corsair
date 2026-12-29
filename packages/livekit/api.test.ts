import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { livekit } from './index';

const key = process.env.LIVEKIT_API_KEY?.trim();
const apiId = process.env.LIVEKIT_API_ID?.trim();
const baseUrl = process.env.LIVEKIT_BASE_URL?.trim();
const enabled = key && apiId && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping LiveKit live read. Set LIVEKIT_API_KEY and LIVEKIT_API_ID and LIVEKIT_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && apiId && baseUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'livekit');
			const account = createCorsair({
				plugins: [livekit()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).livekit;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_api_id(apiId);
			await account.keys.set_base_url(baseUrl);
			expect(await account.api.rooms.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
