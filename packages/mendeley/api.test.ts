import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mendeley } from './index';

const token = process.env.MENDELEY_ACCESS_TOKEN;
const live =
	process.env.MENDELEY_LIVE === '1' &&
	token &&
	process.env.MENDELEY_CLIENT_ID &&
	process.env.MENDELEY_CLIENT_SECRET;
if (!live)
	process.stderr.write(
		'Skipping Mendeley live read. Set MENDELEY_LIVE=1 and MENDELEY_ACCESS_TOKEN with the matching client ID and secret to enable.\n',
	);
(live ? it : it.skip)('reads the connected profile', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mendeley', 'default');
		const sdk = createCorsair({
			plugins: [mendeley()],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.mendeley.issue_new_dek();
		await sdk.keys.mendeley.set_client_id(process.env.MENDELEY_CLIENT_ID!);
		await sdk.keys.mendeley.set_client_secret(
			process.env.MENDELEY_CLIENT_SECRET!,
		);
		await sdk.mendeley.keys.issue_new_dek();
		await sdk.mendeley.keys.set_access_token(token!);
		expect(await sdk.mendeley.api.profiles.me({})).toBeDefined();
	} finally {
		cleanup();
	}
});
