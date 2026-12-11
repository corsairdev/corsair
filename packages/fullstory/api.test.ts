import { createFullstoryOperation } from './endpoints';
import type { FullstoryContext } from './index';

const key = process.env.FULLSTORY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Fullstory live suite. Set FULLSTORY_API_KEY.\n',
	);
const live = key ? describe : describe.skip;
live('Fullstory read-only smoke', () => {
	it('reads the key account', async () => {
		const ctx = {
			key,
			options: {},
			$getAccountId: async () => 'test-account',
		} as FullstoryContext;
		expect(
			await createFullstoryOperation('account.get')(ctx, {}),
		).toBeDefined();
	});
});
