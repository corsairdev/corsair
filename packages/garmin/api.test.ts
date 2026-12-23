// Live Garmin Connect Personal API reads. Needs GARMIN_PERSONAL_API_KEY (a key
// from Garmin Connect web > Settings > Personal API Key; the same variable
// Garmin's own client reads) and GARMIN_REGION=china for a China account;
// skips with a warning without the key.
import { createGarminOperation } from './endpoints';
import type { GarminContext } from './index';

const key = process.env.GARMIN_PERSONAL_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Garmin integration test. Set GARMIN_PERSONAL_API_KEY.\n',
	);
}

function context(): GarminContext {
	return {
		key: key as string,
		options: {
			region: process.env.GARMIN_REGION === 'china' ? 'china' : 'global',
		},
		db: {},
		$getAccountId: async () => '',
	} as unknown as GarminContext;
}

(key ? it : it.skip)(
	"reads the user's settings, activity types and a page of activities",
	async () => {
		await createGarminOperation('userSettings.get')(context(), {});
		const types = await createGarminOperation('activityTypes.list')(
			context(),
			{},
		);
		expect(Array.isArray(types)).toBe(true);
		const activities = await createGarminOperation('activities.search')(
			context(),
			{
				start: 0,
				limit: 5,
			},
		);
		expect(Array.isArray(activities)).toBe(true);
	},
	60_000,
);
