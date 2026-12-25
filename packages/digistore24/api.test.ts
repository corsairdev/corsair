import { createCorsair } from 'corsair/core';
import { digistore24 } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = { key: process.env.DIGISTORE24_API_KEY };
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live Digistore24 read. Set DIGISTORE24_API_KEY to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [digistore24(credentials)] });
		expect(await app.digistore24.api.account.me({})).toBeDefined();
	},
	65_000,
);
