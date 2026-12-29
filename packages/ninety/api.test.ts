import { createCorsair } from 'corsair/core';
import { ninety } from './index';

const key = process.env.NINETY_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Ninety live check. Set NINETY_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [ninety({ key })] });
		expect(await app.ninety.api.teams.list({})).toBeDefined();
	},
	65_000,
);
