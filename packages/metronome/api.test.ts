import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { metronome } from './index';

const key = process.env.METRONOME_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Metronome live tests. Set METRONOME_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Metronome live API', () => {
	it('verifies the configured Metronome account', async () => {
		if (!key) throw new Error('Missing Metronome test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'metronome');
			const { metronome: account } = createCorsair({
				plugins: [metronome()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(key);
			const result = await account.api.customers.listCustomersV1({ limit: 1 });
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 190_000);
});
