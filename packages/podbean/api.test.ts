import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { podbean } from './index';

const fields = {
	api_key: process.env.PODBEAN_API_KEY,
	client_id: process.env.PODBEAN_CLIENT_ID,
};
const live =
	process.env.PODBEAN_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping Podbean live check. Set PODBEAN_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'podbean', 'default');
		const sdk = createCorsair({
			plugins: [podbean()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.podbean.issue_new_dek();
		await sdk.podbean.keys.issue_new_dek();
		const setters = sdk.podbean.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(await sdk.podbean.api.podcast.get({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
