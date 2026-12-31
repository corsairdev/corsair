import { createCorsair } from 'corsair/core';
import { hasura } from './index';

const baseUrl = process.env.HASURA_BASE_URL;
const key = process.env.HASURA_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Hasura live check. Set HASURA_BASE_URL, HASURA_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [hasura({ baseUrl, key })] });
		expect(await app.hasura.api.server.getInfo({})).toBeDefined();
	},
	65_000,
);
