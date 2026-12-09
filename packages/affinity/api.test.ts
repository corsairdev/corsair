// Live Affinity API v2 reads. Needs AFFINITY_API_KEY (an API key from Settings > Manage Apps
// on a plan with API access); skips with a warning without it.
import { createAffinityOperation } from './endpoints';
import type { AffinityContext } from './index';

const key = process.env.AFFINITY_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Affinity integration test. Set AFFINITY_API_KEY.\n',
	);
}

function context(): AffinityContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as AffinityContext;
}

(key ? it : it.skip)(
	'reads the key owner and one page of persons',
	async () => {
		const me = await createAffinityOperation('auth.getCurrentUser')(
			context(),
			{},
		);
		expect(me.user?.id).toEqual(expect.any(Number));
		const page = await createAffinityOperation('persons.list')(context(), {
			limit: 1,
		});
		expect(Array.isArray(page.data)).toBe(true);
	},
	30_000,
);
