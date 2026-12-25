import { createCorsair } from 'corsair/core';
import { appsflyer } from './index';

const key = process.env.APPSFLYER_API_KEY;
const onelinkKey = process.env.APPSFLYER_ONELINK_KEY;
const devKey = process.env.APPSFLYER_DEV_KEY;
const s2sKey = process.env.APPSFLYER_S2S_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the AppsFlyer live check. Set APPSFLYER_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [appsflyer({ key, onelinkKey, devKey, s2sKey })],
		});
		expect(await app.appsflyer.api.apps.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
