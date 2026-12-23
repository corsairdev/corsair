import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { redmine } from './index';

const fields = {
	api_key: process.env.REDMINE_API_KEY,
	server: process.env.REDMINE_SERVER,
};
const live =
	process.env.REDMINE_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping Redmine live check. Set REDMINE_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'redmine', 'default');
		const sdk = createCorsair({
			plugins: [redmine()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.redmine.issue_new_dek();
		await sdk.redmine.keys.issue_new_dek();
		const setters = sdk.redmine.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(await sdk.redmine.api.account.get({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
