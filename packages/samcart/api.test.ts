import { createCorsair } from 'corsair/core';
import { samcart } from './index';

// Runs one read against a real account when its credentials are set.
const credentials = { key: process.env.SAMCART_API_KEY };
const ready = Object.values(credentials).every(Boolean);
if (!ready)
	process.stderr.write(
		'Skipping the live SamCart read. Set SAMCART_API_KEY to run it.\n',
	);

(ready ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [samcart(credentials)] });
		expect(await app.samcart.api.products.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
