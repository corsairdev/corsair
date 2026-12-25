import { createCorsair } from 'corsair/core';
import { budibase } from './index';

const baseUrl = process.env.BUDIBASE_BASE_URL;
const key = process.env.BUDIBASE_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Budibase live check. Set BUDIBASE_BASE_URL, BUDIBASE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [budibase({ baseUrl, key })] });
		expect(await app.budibase.api.workspaces.search({})).toBeDefined();
	},
	65_000,
);
