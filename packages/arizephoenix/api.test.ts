import { createCorsair } from 'corsair/core';
import { arizephoenix } from './index';

const baseUrl = process.env.ARIZEPHOENIX_BASE_URL;
const key = process.env.ARIZEPHOENIX_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Arize Phoenix live check. Set ARIZEPHOENIX_BASE_URL, ARIZEPHOENIX_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [arizephoenix({ baseUrl, key })] });
		expect(await app.arizephoenix.api.account.get({})).toBeDefined();
	},
	65_000,
);
