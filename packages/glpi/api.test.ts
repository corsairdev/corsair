import { createCorsair } from 'corsair/core';
import { glpi } from './index';

const baseUrl = process.env.GLPI_BASE_URL;
const clientId = process.env.GLPI_CLIENT_ID;
const clientSecret = process.env.GLPI_CLIENT_SECRET;
const username = process.env.GLPI_USERNAME;
const key = process.env.GLPI_API_KEY;
const enabled = baseUrl && clientId && clientSecret && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the GLPI live check. Set GLPI_BASE_URL, GLPI_CLIENT_ID, GLPI_CLIENT_SECRET, GLPI_USERNAME, GLPI_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [glpi({ baseUrl, clientId, clientSecret, username, key })],
		});
		expect(await app.glpi.api.session.get({})).toBeDefined();
	},
	65_000,
);
