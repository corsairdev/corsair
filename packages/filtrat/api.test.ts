import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { filtrat } from './index';

const key = process.env.FILTRAT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Filtrat live tests. Set FILTRAT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Filtrat live API', () => {
	it('returns documented data', async () => {
		if (!key) throw new Error('Missing Filtrat test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'filtrat');
			const { filtrat: account } = createCorsair({
				plugins: [filtrat()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const result = await account.api.credits.getBalance({});
			expect(result).toEqual(expect.any(Object));
		} finally {
			cleanup();
		}
	});
});
