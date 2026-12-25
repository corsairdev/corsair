import { createCorsair } from 'corsair/core';
import { dotdigital } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = {
	key: process.env.DOTDIGITAL_API_PASSWORD,
	username: process.env.DOTDIGITAL_API_USER,
	region: process.env.DOTDIGITAL_REGION,
};
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live Dotdigital read. Set DOTDIGITAL_API_USER, DOTDIGITAL_API_PASSWORD and DOTDIGITAL_REGION to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [dotdigital(credentials)] });
		expect(await app.dotdigital.api.account.get({})).toBeDefined();
	},
	65_000,
);
