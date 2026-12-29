import { createCorsair } from 'corsair/core';
import { plugandpay } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = { key: process.env.PLUGANDPAY_ACCESS_TOKEN };
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live Plug&Pay read. Set PLUGANDPAY_ACCESS_TOKEN to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [plugandpay(credentials)] });
		expect(await app.plugandpay.api.taxRates.list({})).toBeDefined();
	},
	65_000,
);
