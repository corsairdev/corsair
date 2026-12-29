import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sumologic } from './index';

const key = process.env.SUMOLOGIC_API_KEY?.trim();
const accessId = process.env.SUMOLOGIC_ACCESS_ID?.trim();
const region = process.env.SUMOLOGIC_REGION?.trim();

const enabled = process.env.SUMOLOGIC_LIVE === '1' && key && accessId && region;
if (!enabled)
	process.stderr.write(
		'Skipping SumoLogic live read. Set SUMOLOGIC_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'sumologic');
			const account = createCorsair({
				plugins: [sumologic()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).sumologic;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_access_id(accessId!);
			await account.keys.set_region(region!);
			expect(await account.api.account.status({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
