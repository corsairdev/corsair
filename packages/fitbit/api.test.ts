// Live Google Health API reads. Needs FITBIT_ACCESS_TOKEN (a Google OAuth
// access token with the googlehealth read scopes, from your own Google Cloud
// OAuth client; it lasts an hour); skips with a warning without it.
import { createFitbitOperation } from './endpoints';
import type { FitbitContext } from './index';

const key = process.env.FITBIT_ACCESS_TOKEN;

if (!key) {
	process.stderr.write(
		'Skipping live Fitbit (Google Health API) integration test. Set FITBIT_ACCESS_TOKEN.\n',
	);
}

function context(): FitbitContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as FitbitContext;
}

(key ? it : it.skip)(
	"reads the user's identity, settings and a page of steps",
	async () => {
		const identity = await createFitbitOperation('identity.get')(context(), {
			user: 'me',
		});
		expect(typeof identity.healthUserId).toBe('string');
		await createFitbitOperation('settings.get')(context(), { user: 'me' });
		const steps = await createFitbitOperation('dataPoints.list')(context(), {
			user: 'me',
			dataType: 'steps',
			pageSize: 5,
		});
		expect(Array.isArray(steps.dataPoints ?? [])).toBe(true);
	},
	30_000,
);
