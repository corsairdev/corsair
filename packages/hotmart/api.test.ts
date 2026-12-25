import { createCorsair } from 'corsair/core';
import { hotmart } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = {
	key: process.env.HOTMART_CLIENT_SECRET,
	clientId: process.env.HOTMART_CLIENT_ID,
};
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live Hotmart read. Set HOTMART_CLIENT_ID and HOTMART_CLIENT_SECRET to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [hotmart(credentials)] });
		expect(await app.hotmart.api.account.me({})).toBeDefined();
	},
	65_000,
);
