import { createCorsair } from 'corsair/core';
import { adguardhome } from './index';

const baseUrl = process.env.ADGUARDHOME_BASE_URL;
const username = process.env.ADGUARDHOME_USERNAME;
const key = process.env.ADGUARDHOME_API_KEY;
const enabled = baseUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the AdGuard Home live check. Set ADGUARDHOME_BASE_URL, ADGUARDHOME_USERNAME, ADGUARDHOME_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [adguardhome({ baseUrl, username, key })],
		});
		expect(await app.adguardhome.api.server.getStatus({})).toBeDefined();
	},
	65_000,
);
