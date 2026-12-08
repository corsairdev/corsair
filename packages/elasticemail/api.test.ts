import { createElasticEmailOperation } from './endpoints';
import type { ElasticEmailContext } from './index';

const key = process.env.ELASTICEMAIL_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Elastic Email live test. Set ELASTICEMAIL_API_KEY.\n',
	);

(key ? it : it.skip)('reads configured domains with the v5 API', async () => {
	const result = await createElasticEmailOperation('domains.list')(
		{
			key,
			options: {},
			$getAccountId: async () => 'live-test',
		} as ElasticEmailContext,
		{},
	);
	expect(Array.isArray(result.data)).toBe(true);
});
