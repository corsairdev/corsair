import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { learnworlds } from './index';

const key = process.env.LEARNWORLDS_API_KEY;
const clientId = process.env.LEARNWORLDS_CLIENT_ID;
const school = process.env.LEARNWORLDS_SCHOOL;
const enabled = key && clientId && school;
if (!enabled)
	process.stderr.write(
		'Skipping live LearnWorlds read. Set LEARNWORLDS_API_KEY, LEARNWORLDS_CLIENT_ID, LEARNWORLDS_SCHOOL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && clientId && school)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'learnworlds');
			const { learnworlds: account } = createCorsair({
				plugins: [learnworlds()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			await account.keys.set_client_id(clientId);
			await account.keys.set_school(school);
			expect(await account.api.courses.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
