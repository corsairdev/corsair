import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { transistor } from './index';

const fields = { api_key: process.env.TRANSISTOR_API_KEY };
const live =
	process.env.TRANSISTOR_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping Transistor live check. Set TRANSISTOR_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'transistor', 'default');
		const sdk = createCorsair({
			plugins: [transistor()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.transistor.issue_new_dek();
		await sdk.transistor.keys.issue_new_dek();
		const setters = sdk.transistor.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(await sdk.transistor.api.account.get({})).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
