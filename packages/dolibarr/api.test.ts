import { createCorsair } from 'corsair/core';
import { dolibarr } from './index';

const baseUrl = process.env.DOLIBARR_BASE_URL;
const key = process.env.DOLIBARR_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Dolibarr live check. Set DOLIBARR_BASE_URL, DOLIBARR_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [dolibarr({ baseUrl, key })] });
		expect(await app.dolibarr.api.setup.getVersion({})).toBeDefined();
	},
	65_000,
);
