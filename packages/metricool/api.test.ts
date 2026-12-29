import { createCorsair } from 'corsair/core';
import { metricool } from './index';

const key = process.env.METRICOOL_API_KEY;
const userId = process.env.METRICOOL_USER_ID;
const enabled = key && userId;
if (!enabled)
	process.stderr.write(
		'Skipping the Metricool live check. Set METRICOOL_API_KEY, METRICOOL_USER_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [metricool({ key, userId })] });
		expect(await app.metricool.api.brands.list({})).toBeDefined();
	},
	65_000,
);
