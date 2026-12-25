import { createCorsair } from 'corsair/core';
import { matomo } from './index';

const baseUrl = process.env.MATOMO_BASE_URL;
const key = process.env.MATOMO_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Matomo live check. Set MATOMO_BASE_URL, MATOMO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [matomo({ baseUrl, key })] });
		expect(await app.matomo.api.server.getVersion({})).toBeDefined();
	},
	65_000,
);
