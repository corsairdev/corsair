import { createCorsair } from 'corsair/core';
import { wetravel } from './index';

const key = process.env.WETRAVEL_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the WeTravel live check. Set WETRAVEL_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [wetravel({ key })] });
		expect(await app.wetravel.api.trips.list({ per_page: 1 })).toBeDefined();
	},
	65_000,
);
