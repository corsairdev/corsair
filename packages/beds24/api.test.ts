import { createCorsair } from 'corsair/core';
import { beds24 } from './index';

const key = process.env.BEDS24_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Beds24 live check. Set BEDS24_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [beds24({ key })] });
		expect(await app.beds24.api.account.get({})).toBeDefined();
	},
	65_000,
);
