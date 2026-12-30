// Live Reddit Ads reads. Needs REDDIT_ADS_ACCESS_TOKEN (an OAuth access token
// with the adsread scope from your own Reddit app; it lasts an hour) and
// optionally REDDIT_ADS_USER_AGENT; skips with a warning without the token.
import { createRedditAdsOperation } from './endpoints';
import type { RedditAdsContext } from './index';

const key = process.env.REDDIT_ADS_ACCESS_TOKEN;

if (!key) {
	process.stderr.write(
		'Skipping live Reddit Ads integration test. Set REDDIT_ADS_ACCESS_TOKEN.\n',
	);
}

function context(): RedditAdsContext {
	return {
		key: key as string,
		options: { userAgent: process.env.REDDIT_ADS_USER_AGENT },
		db: {},
		$getAccountId: async () => '',
	} as unknown as RedditAdsContext;
}

(key ? it : it.skip)(
	'reads the signed-in member, its businesses and one page of time zones',
	async () => {
		const me = await createRedditAdsOperation('me.get')(context(), {});
		expect(typeof me.data?.id).toBe('string');
		const businesses = await createRedditAdsOperation('businesses.listMine')(
			context(),
			{ page_size: 5 },
		);
		expect(Array.isArray(businesses.data)).toBe(true);
		const zones = await createRedditAdsOperation('timeZones.list')(context(), {
			page_size: 5,
		});
		expect(Array.isArray(zones.data)).toBe(true);
	},
	30_000,
);
