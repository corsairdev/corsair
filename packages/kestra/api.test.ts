import { createCorsair } from 'corsair/core';
import { kestra } from './index';

const baseUrl = process.env.KESTRA_BASE_URL;
const tenant = process.env.KESTRA_TENANT;
const username = process.env.KESTRA_USERNAME;
const key = process.env.KESTRA_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Kestra live check. Set KESTRA_BASE_URL, KESTRA_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [kestra({ baseUrl, tenant, username, key })],
		});
		expect(await app.kestra.api.flows.search({ size: 1 })).toBeDefined();
	},
	65_000,
);
