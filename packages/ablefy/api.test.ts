import { createCorsair } from 'corsair/core';
import { ablefy } from './index';

const key = process.env.ABLEFY_API_KEY;
const secret = process.env.ABLEFY_API_SECRET;
const clientId = process.env.ABLEFY_CLIENT_ID;
const clientSecret = process.env.ABLEFY_CLIENT_SECRET;
const sellerId = process.env.ABLEFY_SELLER_ID;
const enabled = key && secret;
if (!enabled)
	process.stderr.write(
		'Skipping the ablefy live check. Set ABLEFY_API_KEY, ABLEFY_API_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [ablefy({ key, secret, clientId, clientSecret, sellerId })],
		});
		expect(await app.ablefy.api.account.get({})).toBeDefined();
	},
	65_000,
);
