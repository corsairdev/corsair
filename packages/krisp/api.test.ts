import { createCorsair } from 'corsair/core';
import { krisp } from './index';

const key = process.env.KRISP_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Krisp live check. Set KRISP_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [krisp({ key })] });
		expect(await app.krisp.api.account.get({})).toBeDefined();
	},
	65_000,
);
