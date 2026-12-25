import { createCorsair } from 'corsair/core';
import { manus } from './index';

const key = process.env.MANUS_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Manus live check. Set MANUS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [manus({ key })] });
		expect(await app.manus.api.account.getUser({})).toBeDefined();
	},
	65_000,
);
