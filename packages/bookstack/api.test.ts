import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bookstack } from './index';

const fields = {
	api_key: process.env.BOOKSTACK_API_KEY,
	server: process.env.BOOKSTACK_SERVER,
	token_id: process.env.BOOKSTACK_TOKEN_ID,
};
const live =
	process.env.BOOKSTACK_LIVE === '1' && Object.values(fields).every(Boolean);
if (!live)
	process.stderr.write(
		'Skipping BookStack live check. Set BOOKSTACK_LIVE=1 and the account fields in the README.\n',
	);
(live ? it : it.skip)('reads the connected account', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'bookstack', 'default');
		const sdk = createCorsair({
			plugins: [bookstack()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await sdk.keys.bookstack.issue_new_dek();
		await sdk.bookstack.keys.issue_new_dek();
		const setters = sdk.bookstack.keys as unknown as Record<
			string,
			(v: string) => Promise<void>
		>;
		for (const [field, v] of Object.entries(fields))
			await setters['set_' + field]!(v!);
		expect(
			await sdk.bookstack.api.books.list({ count: 5, offset: 0 }),
		).toBeDefined();
	} finally {
		await db.db.destroy();
	}
});
