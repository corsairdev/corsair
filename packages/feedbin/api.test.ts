import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { feedbin } from './index';

const key = process.env.FEEDBIN_PASSWORD;
const email = process.env.FEEDBIN_EMAIL;
if (!key || !email)
	process.stderr.write(
		'Skipping Feedbin live tests. Set FEEDBIN_EMAIL and FEEDBIN_PASSWORD to enable them.\n',
	);

(key && email ? describe : describe.skip)('Feedbin live API', () => {
	it('verifies the configured Feedbin account', async () => {
		if (!key || !email) throw new Error('Missing Feedbin test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'feedbin');
			const { feedbin: account } = createCorsair({
				plugins: [feedbin()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_email(email);
			await account.keys.set_api_key(key);
			await expect(account.api.account.verify({})).resolves.toEqual({
				ok: true,
				status: 200,
			});
		} finally {
			cleanup();
		}
	}, 35_000);
});
