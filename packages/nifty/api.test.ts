import { createCorsair } from 'corsair/core';
import { nifty } from './index';

const key = process.env.NIFTY_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Nifty live check. Set NIFTY_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [nifty({ key })] });
		expect(await app.nifty.api.members.me({})).toBeDefined();
	},
	65_000,
);
