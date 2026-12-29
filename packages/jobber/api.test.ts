import type { JobberContext } from './index';
import { createJobberOperation } from './index';

const key = process.env.JOBBER_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping the live Jobber suite. Set JOBBER_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Jobber live read', () => {
	it('loads the account identity', async () => {
		const result = await createJobberOperation('accounts.get')(
			{
				key,
				options: { authType: 'api_key' },
				$getAccountId: async () => 'jobber-live',
			} as JobberContext,
			{},
		);
		expect(result.id).toEqual(expect.any(String));
	});
});
