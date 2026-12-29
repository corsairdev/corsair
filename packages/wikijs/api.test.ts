import { createCorsair } from 'corsair/core';
import { wikijs } from './index';

const baseUrl = process.env.WIKIJS_BASE_URL;
const key = process.env.WIKIJS_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Wiki.js live check. Set WIKIJS_BASE_URL, WIKIJS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [wikijs({ baseUrl, key })] });
		expect(await app.wikijs.api.profile.get({})).toBeDefined();
	},
	65_000,
);
