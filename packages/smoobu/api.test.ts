import { createCorsair } from 'corsair/core';
import { smoobu } from './index';

const key = process.env.SMOOBU_API_KEY;
const secret = process.env.SMOOBU_API_SECRET;
const enabled = key && secret;
if (!enabled)
	process.stderr.write(
		'Skipping the Smoobu live check. Set SMOOBU_API_KEY, SMOOBU_API_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [smoobu({ key, secret })] });
		expect(await app.smoobu.api.account.get({})).toBeDefined();
	},
	65_000,
);
