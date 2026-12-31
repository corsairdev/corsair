import { createCorsair } from 'corsair/core';
import { nginxproxymanager } from './index';

const baseUrl = process.env.NGINXPROXYMANAGER_BASE_URL;
const username = process.env.NGINXPROXYMANAGER_USERNAME;
const key = process.env.NGINXPROXYMANAGER_API_KEY;
const enabled = baseUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Nginx Proxy Manager live check. Set NGINXPROXYMANAGER_BASE_URL, NGINXPROXYMANAGER_USERNAME, NGINXPROXYMANAGER_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [nginxproxymanager({ baseUrl, username, key })],
		});
		expect(await app.nginxproxymanager.api.account.get({})).toBeDefined();
	},
	65_000,
);
