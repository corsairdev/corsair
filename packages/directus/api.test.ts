import { createCorsair } from 'corsair/core';
import { directus } from './index';

const baseUrl = process.env.DIRECTUS_BASE_URL;
const key = process.env.DIRECTUS_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Directus live check. Set DIRECTUS_BASE_URL, DIRECTUS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [directus({ baseUrl, key })] });
		expect(await app.directus.api.account.getMe({})).toBeDefined();
	},
	65_000,
);
