import { createCorsair } from 'corsair/core';
import { propertyradar } from './index';

const key = process.env.PROPERTYRADAR_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the PropertyRadar live check. Set PROPERTYRADAR_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [propertyradar({ key })] });
		expect(
			await app.propertyradar.api.account.listStatusLevels({}),
		).toBeDefined();
	},
	65_000,
);
