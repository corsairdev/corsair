import { createCorsair } from 'corsair/core';
import { onfleet } from './index';

const key = process.env.ONFLEET_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Onfleet live check. Set ONFLEET_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [onfleet({ key })] });
		expect(await app.onfleet.api.auth.test({})).toBeDefined();
	},
	65_000,
);
