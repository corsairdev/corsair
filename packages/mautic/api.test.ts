import { createCorsair } from 'corsair/core';
import { mautic } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = {
	server: process.env.MAUTIC_SERVER,
	clientId: process.env.MAUTIC_CLIENT_ID,
	key: process.env.MAUTIC_CLIENT_SECRET,
};
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live Mautic read. Set MAUTIC_SERVER, MAUTIC_CLIENT_ID and MAUTIC_CLIENT_SECRET to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [mautic(credentials)] });
		expect(await app.mautic.api.tags.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
