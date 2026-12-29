import { createCorsair } from 'corsair/core';
import { mealie } from './index';

const baseUrl = process.env.MEALIE_BASE_URL;
const key = process.env.MEALIE_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Mealie live check. Set MEALIE_BASE_URL, MEALIE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [mealie({ baseUrl, key })] });
		expect(await app.mealie.api.users.getMe({})).toBeDefined();
	},
	65_000,
);
