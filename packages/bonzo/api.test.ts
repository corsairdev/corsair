import { createCorsair } from 'corsair/core';
import { bonzo } from './index';

const key = process.env.BONZO_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Bonzo live check. Set BONZO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [bonzo({ key })] });
		expect(await app.bonzo.api.account.get({})).toBeDefined();
	},
	65_000,
);
