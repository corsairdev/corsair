import { createCorsair } from 'corsair/core';
import { dokploy } from './index';

const baseUrl = process.env.DOKPLOY_BASE_URL;
const key = process.env.DOKPLOY_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Dokploy live check. Set DOKPLOY_BASE_URL, DOKPLOY_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [dokploy({ baseUrl, key })] });
		expect(await app.dokploy.api.projects.list({})).toBeDefined();
	},
	65_000,
);
