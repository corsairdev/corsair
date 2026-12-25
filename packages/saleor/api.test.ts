import { createCorsair } from 'corsair/core';
import { saleor } from './index';

const baseUrl = process.env.SALEOR_BASE_URL;
const key = process.env.SALEOR_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Saleor live check. Set SALEOR_BASE_URL, SALEOR_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [saleor({ baseUrl, key })] });
		expect(await app.saleor.api.apps.getCurrent({})).toBeDefined();
	},
	65_000,
);
