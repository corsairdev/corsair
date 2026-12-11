import type { StatsigContext } from './index';
import { createStatsigOperation } from './index';

const key = process.env.STATSIG_CONSOLE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Statsig live test. Set STATSIG_CONSOLE_API_KEY.\n',
	);

(key ? describe : describe.skip)('Statsig Console API', () => {
	it('reads one feature gate page', async () => {
		const result = await createStatsigOperation('gates.list')(
			{
				key,
				options: {},
				$getAccountId: async () => 'test-account',
			} as StatsigContext,
			{ limit: 1, page: 1 },
		);
		expect(result?.data).toBeInstanceOf(Array);
	});
});
