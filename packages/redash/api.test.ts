import { createCorsair } from 'corsair/core';
import { redash } from './index';

const baseUrl = process.env.REDASH_BASE_URL;
const key = process.env.REDASH_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Redash live check. Set REDASH_BASE_URL, REDASH_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [redash({ baseUrl, key })] });
		expect(await app.redash.api.account.get({})).toBeDefined();
	},
	65_000,
);
