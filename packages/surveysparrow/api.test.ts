import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { surveysparrow } from './index';

const key = process.env.SURVEYSPARROW_API_KEY;
const region = process.env.SURVEYSPARROW_REGION;
const enabled = key && region;
if (!enabled)
	process.stderr.write(
		'Skipping live SurveySparrow read. Set SURVEYSPARROW_API_KEY, SURVEYSPARROW_REGION to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && region)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'surveysparrow');
			const { surveysparrow: connection } = createCorsair({
				plugins: [surveysparrow()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_region(region);
			expect(await connection.api.surveys.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
