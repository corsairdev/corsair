import { createCorsair } from 'corsair/core';
import { commas } from './index';

const key = process.env.COMMAS_API_KEY;
const environment = process.env.COMMAS_ENVIRONMENT;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Commas live check. Set COMMAS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [commas({ key, environment })] });
		expect(await app.commas.api.products.list({ per_page: 1 })).toBeDefined();
	},
	65_000,
);
