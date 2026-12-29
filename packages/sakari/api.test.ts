import { createCorsair } from 'corsair/core';
import { sakari } from './index';

const key = process.env.SAKARI_API_KEY;
const clientId = process.env.SAKARI_CLIENT_ID;
const accountId = process.env.SAKARI_ACCOUNT_ID;
const enabled = key && clientId;
if (!enabled)
	process.stderr.write(
		'Skipping the Sakari live check. Set SAKARI_API_KEY, SAKARI_CLIENT_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [sakari({ key, clientId, accountId })],
		});
		expect(await app.sakari.api.accounts.getBalance({})).toBeDefined();
	},
	65_000,
);
