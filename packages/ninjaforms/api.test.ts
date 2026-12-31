import { createCorsair } from 'corsair/core';
import { ninjaforms } from './index';

const siteUrl = process.env.NINJAFORMS_SITE_URL;
const username = process.env.NINJAFORMS_USERNAME;
const key = process.env.NINJAFORMS_API_KEY;
const enabled = siteUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Ninja Forms live check. Set NINJAFORMS_SITE_URL, NINJAFORMS_USERNAME, NINJAFORMS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [ninjaforms({ siteUrl, username, key })],
		});
		expect(await app.ninjaforms.api.forms.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
