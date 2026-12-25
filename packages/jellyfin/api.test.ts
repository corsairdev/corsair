import { createCorsair } from 'corsair/core';
import { jellyfin } from './index';

const baseUrl = process.env.JELLYFIN_BASE_URL;
const key = process.env.JELLYFIN_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Jellyfin live check. Set JELLYFIN_BASE_URL, JELLYFIN_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [jellyfin({ baseUrl, key })] });
		expect(await app.jellyfin.api.server.getInfo({})).toBeDefined();
	},
	65_000,
);
