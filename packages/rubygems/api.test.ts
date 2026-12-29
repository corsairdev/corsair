import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { rubygems } from './index';

const key = process.env.RUBYGEMS_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping RubyGems account tests. Set RUBYGEMS_API_KEY to run them.\n',
	);
const receiver = process.env.RUBYGEMS_TEST_RECEIVER?.trim();

(key ? describe : describe.skip)('RubyGems account', () => {
	it('reads owned gems and webhook failure counts with a temporary stored key', async () => {
		if (!key) throw new Error('Missing RubyGems test key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'rubygems');
			const { rubygems: account } = createCorsair({
				plugins: [rubygems()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			expect(Array.isArray(await account.api.gems.mine({}))).toBe(true);
			const hooks = await account.api.subscriptions.list({});
			expect(Object.values(hooks).every(Array.isArray)).toBe(true);
		} finally {
			cleanup();
		}
	}, 120000);

	// A real delivery is sent only when this additional variable is set.
	(receiver ? it : it.skip)(
		'fires one test delivery at the dedicated receiver',
		async () => {
			if (!receiver || !key)
				throw new Error('Missing RubyGems test configuration');
			const { rubygems: account } = createCorsair({
				plugins: [rubygems({ key, permissions: { mode: 'open' } })],
			});
			const receipt = await account.api.subscriptions.fire({
				gem_name: 'rake',
				url: receiver,
			});
			expect(receipt.action).toBe('deployed');
		},
		60000,
	);
});
