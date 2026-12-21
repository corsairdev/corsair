import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { signalwire } from './index';

const key = process.env.SIGNALWIRE_API_KEY?.trim();
const projectId = process.env.SIGNALWIRE_PROJECT_ID?.trim();
const space = process.env.SIGNALWIRE_SPACE?.trim();
const enabled = key && projectId && space;
if (!enabled)
	process.stderr.write(
		'Skipping SignalWire live read. Set SIGNALWIRE_API_KEY and SIGNALWIRE_PROJECT_ID and SIGNALWIRE_SPACE to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks the account with a read',
	async () => {
		if (!(key && projectId && space)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'signalwire');
			const account = createCorsair({
				plugins: [signalwire()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).signalwire;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_project_id(projectId);
			await account.keys.set_space(space);
			expect(
				await account.api.phoneNumbers.listPhoneNumbers({ page_size: 1 }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
