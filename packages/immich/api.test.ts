import { createCorsair } from 'corsair/core';
import { immich } from './index';

const baseUrl = process.env.IMMICH_BASE_URL;
const key = process.env.IMMICH_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Immich live check. Set IMMICH_BASE_URL, IMMICH_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [immich({ baseUrl, key })] });
		expect(await app.immich.api.apiKeys.getCurrent({})).toBeDefined();
	},
	65_000,
);
