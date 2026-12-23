import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { buzzsprout } from './index';

const fields = { api_key: process.env.BUZZSPROUT_API_KEY };
const live =
	process.env.BUZZSPROUT_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping Buzzsprout live check. Set BUZZSPROUT_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'buzzsprout', 'default');
		const sdk = createCorsair({
			plugins: [buzzsprout()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.buzzsprout.issue_new_dek();
		await sdk.buzzsprout.keys.issue_new_dek();
		await sdk.buzzsprout.keys.set_api_key(fields.api_key!);
		expect(await sdk.buzzsprout.api.podcasts.list({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
