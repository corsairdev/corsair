import type { LucidContext } from './index';
import { createLucidOperation } from './index';

const key = process.env.LUCID_API_KEY;
if (!key)
	process.stderr.write('Skipping the live Lucid suite. Set LUCID_API_KEY.\n');

(key ? describe : describe.skip)('Lucid live API', () => {
	it('reads the current user profile', async () => {
		const result = await createLucidOperation('users.getProfile')(
			{
				key,
				options: {},
				$getAccountId: async () => 'live-account',
			} as LucidContext,
			{},
		);
		expect(result?.id).toBeDefined();
	});
});
