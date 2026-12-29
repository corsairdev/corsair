import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { revenuecat } from './index';

const key = process.env.REVENUECAT_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live RevenueCat test. Set REVENUECAT_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('lists projects using a stored credential', async () => {
	if (!key) throw new Error('Missing RevenueCat credential');
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'revenuecat');
		const { revenuecat: account } = createCorsair({
			plugins: [revenuecat()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		expect(Array.isArray((await account.api.projects.list({})).items)).toBe(
			true,
		);
	} finally {
		cleanup();
	}
});
