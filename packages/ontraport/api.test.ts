import { createCorsair } from 'corsair/core';
import { ontraport } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = {
	key: process.env.ONTRAPORT_API_KEY,
	appId: process.env.ONTRAPORT_APP_ID,
};
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live Ontraport read. Set ONTRAPORT_API_KEY and ONTRAPORT_APP_ID to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [ontraport(credentials)] });
		expect(await app.ontraport.api.tags.list({ range: 1 })).toBeDefined();
	},
	65_000,
);
