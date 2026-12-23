import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pcloud } from './index';

const fields = {
	api_key: process.env.PCLOUD_API_KEY,
	hostname: process.env.PCLOUD_HOSTNAME,
};
const live =
	process.env.PCLOUD_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping PCloud live check. Set PCLOUD_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pcloud', 'default');
		const sdk = createCorsair({
			plugins: [pcloud()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.pcloud.issue_new_dek();
		await sdk.pcloud.keys.issue_new_dek();
		const setters = sdk.pcloud.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(await sdk.pcloud.api.account.get({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
