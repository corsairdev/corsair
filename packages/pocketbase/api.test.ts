import { createCorsair } from 'corsair/core';
import { pocketbase } from './index';

const baseUrl = process.env.POCKETBASE_BASE_URL;
const key = process.env.POCKETBASE_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the PocketBase live check. Set POCKETBASE_BASE_URL, POCKETBASE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [pocketbase({ baseUrl, key })] });
		expect(
			await app.pocketbase.api.collections.list({ perPage: 1 }),
		).toBeDefined();
	},
	65_000,
);
