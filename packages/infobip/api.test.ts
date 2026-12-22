import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { infobip } from './index';

const key = process.env.INFOBIP_API_KEY?.trim();
const baseUrl = process.env.INFOBIP_BASE_URL?.trim();
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Infobip live read. Set INFOBIP_API_KEY and INFOBIP_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && baseUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'infobip');
			const account = createCorsair({
				plugins: [infobip()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).infobip;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_base_url(baseUrl);
			expect(await account.api.sms.listLogs({ limit: 1 })).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
