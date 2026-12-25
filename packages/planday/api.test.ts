import { createCorsair } from 'corsair/core';
import { planday } from './index';

const key = process.env.PLANDAY_API_KEY;
const appId = process.env.PLANDAY_APP_ID;
const enabled = key && appId;
if (!enabled)
	process.stderr.write(
		'Skipping the Planday live check. Set PLANDAY_API_KEY, PLANDAY_APP_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [planday({ key, appId })] });
		expect(await app.planday.api.portal.get({})).toBeDefined();
	},
	65_000,
);
