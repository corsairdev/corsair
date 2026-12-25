import { createCorsair } from 'corsair/core';
import { rezdy } from './index';

const key = process.env.REZDY_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Rezdy live check. Set REZDY_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [rezdy({ key })] });
		expect(await app.rezdy.api.categories.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
