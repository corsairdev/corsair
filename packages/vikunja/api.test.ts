import { createCorsair } from 'corsair/core';
import { vikunja } from './index';

const baseUrl = process.env.VIKUNJA_BASE_URL;
const key = process.env.VIKUNJA_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Vikunja live check. Set VIKUNJA_BASE_URL, VIKUNJA_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [vikunja({ baseUrl, key })] });
		expect(await app.vikunja.api.user.getTokenPermissions({})).toBeDefined();
	},
	65_000,
);
