import { createCorsair } from 'corsair/core';
import { karakeep } from './index';

const baseUrl = process.env.KARAKEEP_BASE_URL;
const key = process.env.KARAKEEP_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Karakeep live check. Set KARAKEEP_BASE_URL, KARAKEEP_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [karakeep({ baseUrl, key })] });
		expect(await app.karakeep.api.user.checkKey({})).toBeDefined();
	},
	65_000,
);
