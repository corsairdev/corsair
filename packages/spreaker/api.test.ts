import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { spreaker } from './index';

const token = process.env.SPREAKER_ACCESS_TOKEN;
const live =
	process.env.SPREAKER_LIVE === '1' &&
	token &&
	process.env.SPREAKER_CLIENT_ID &&
	process.env.SPREAKER_CLIENT_SECRET;
if (!live)
	process.stderr.write(
		'Skipping Spreaker live read. Set SPREAKER_LIVE=1 and SPREAKER_ACCESS_TOKEN with the matching client ID and secret to enable.\n',
	);
(live ? it : it.skip)('reads the connected profile', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'spreaker', 'default');
		const sdk = createCorsair({
			plugins: [spreaker()],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		await sdk.keys.spreaker.issue_new_dek();
		await sdk.keys.spreaker.set_client_id(process.env.SPREAKER_CLIENT_ID!);
		await sdk.keys.spreaker.set_client_secret(
			process.env.SPREAKER_CLIENT_SECRET!,
		);
		await sdk.spreaker.keys.issue_new_dek();
		await sdk.spreaker.keys.set_access_token(token!);
		expect(await sdk.spreaker.api.users.me({})).toBeDefined();
	} finally {
		cleanup();
	}
});
