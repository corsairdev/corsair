import { createCorsair } from 'corsair/core';
import { stirlingpdf } from './index';

const baseUrl = process.env.STIRLINGPDF_BASE_URL;
const key = process.env.STIRLINGPDF_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Stirling PDF live check. Set STIRLINGPDF_BASE_URL, STIRLINGPDF_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [stirlingpdf({ baseUrl, key })] });
		expect(await app.stirlingpdf.api.account.get({})).toBeDefined();
	},
	65_000,
);
