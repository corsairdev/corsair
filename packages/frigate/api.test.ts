import { createCorsair } from 'corsair/core';
import { frigate } from './index';

const baseUrl = process.env.FRIGATE_BASE_URL;
const username = process.env.FRIGATE_USERNAME;
const key = process.env.FRIGATE_API_KEY;
const enabled = baseUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Frigate live check. Set FRIGATE_BASE_URL, FRIGATE_USERNAME, FRIGATE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [frigate({ baseUrl, username, key })],
		});
		expect(await app.frigate.api.account.get({})).toBeDefined();
	},
	65_000,
);
