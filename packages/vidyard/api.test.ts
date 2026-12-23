import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vidyard } from './index';

const fields = { api_key: process.env.VIDYARD_API_KEY };
const live =
	process.env.VIDYARD_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping Vidyard live check. Set VIDYARD_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'vidyard', 'default');
		const sdk = createCorsair({
			plugins: [vidyard()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.vidyard.issue_new_dek();
		await sdk.vidyard.keys.issue_new_dek();
		const setters = sdk.vidyard.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(await sdk.vidyard.api.roles.current({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
