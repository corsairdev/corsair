import { createCorsair } from 'corsair/core';
import { atera } from './index';

const key = process.env.ATERA_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Atera live check. Set ATERA_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [atera({ key })] });
		expect(await app.atera.api.account.get({})).toBeDefined();
	},
	65_000,
);
