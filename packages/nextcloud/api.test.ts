import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nextcloud } from './index';

const fields = {
	server: process.env.NEXTCLOUD_SERVER,
	username: process.env.NEXTCLOUD_USERNAME,
	api_key: process.env.NEXTCLOUD_API_KEY,
};
const live =
	process.env.NEXTCLOUD_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping Nextcloud live check. Set NEXTCLOUD_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'nextcloud', 'default');
		const sdk = createCorsair({
			plugins: [nextcloud()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.nextcloud.issue_new_dek();
		await sdk.nextcloud.keys.issue_new_dek();
		const setters = sdk.nextcloud.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(await sdk.nextcloud.api.account.get({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
