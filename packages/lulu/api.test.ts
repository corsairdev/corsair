import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lulu } from './index';

const key = process.env.LULU_CLIENT_SECRET;
const clientId = process.env.LULU_CLIENT_KEY;
if (!key || !clientId)
	process.stderr.write(
		'Skipping Lulu live tests. Set LULU_CLIENT_KEY and LULU_CLIENT_SECRET of a sandbox account to enable them.\n',
	);

const podPackageId = '0600X0900.BW.STD.PB.060UW444.MXX';
(key && clientId ? describe : describe.skip)('Lulu sandbox', () => {
	it('reads the account and prices a book', async () => {
		if (!key || !clientId) throw new Error('Missing Lulu test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'lulu');
			const { lulu: account } = createCorsair({
				plugins: [lulu()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_client_id(clientId);
			await account.keys.set_api_key(key);
			await account.keys.set_environment('sandbox');
			const { api } = account;
			expect(
				(await api.printJobs.list({ page_size: 5 })).results,
			).toBeDefined();
			expect((await api.webhooks.list({})).results).toBeDefined();
			expect(
				await api.files.calculateCoverDimensions({
					pod_package_id: podPackageId,
					interior_page_count: 210,
				}),
			).toMatchObject({ unit: 'pt' });
		} finally {
			cleanup();
		}
	}, 60_000);
});
