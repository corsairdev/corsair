import { createCorsair } from 'corsair/core';
import { cvent } from './index';

const clientId = process.env.CVENT_CLIENT_ID;
const clientSecret = process.env.CVENT_CLIENT_SECRET;
const region = process.env.CVENT_REGION;
const enabled = clientId && clientSecret;
if (!enabled)
	process.stderr.write(
		'Skipping the Cvent live check. Set CVENT_CLIENT_ID, CVENT_CLIENT_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [cvent({ clientId, clientSecret, region })],
		});
		expect(await app.cvent.api.account.getUsageTier({})).toBeDefined();
	},
	65_000,
);
