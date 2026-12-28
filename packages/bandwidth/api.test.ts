import { createCorsair } from 'corsair/core';
import { bandwidth } from './index';

const key = process.env.BANDWIDTH_API_KEY;
const clientId = process.env.BANDWIDTH_CLIENT_ID;
const accountId = process.env.BANDWIDTH_ACCOUNT_ID;
if (!(key && clientId && accountId))
	process.stderr.write(
		'Skipping live Bandwidth check. Set BANDWIDTH_API_KEY and BANDWIDTH_CLIENT_ID and BANDWIDTH_ACCOUNT_ID to enable it.\n',
	);
(key && clientId && accountId ? it : it.skip)(
	'checks a key on one read',
	async () => {
		const app = createCorsair({
			plugins: [bandwidth({ key, clientId, accountId })],
		});
		expect(await app.bandwidth.api.account.get({})).toBeDefined();
	},
);
