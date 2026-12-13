import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { trackingmore } from './index';

const key = process.env.TRACKINGMORE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping TrackingMore live tests. Set TRACKINGMORE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('TrackingMore live API', () => {
	it('verifies the configured TrackingMore account', async () => {
		if (!key) throw new Error('Missing TrackingMore test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'trackingmore');
			const { trackingmore: account } = createCorsair({
				plugins: [trackingmore()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.couriers.list({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
