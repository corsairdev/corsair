import { createCorsair } from 'corsair/core';
import { wpforms } from './index';

const siteUrl = process.env.WPFORMS_SITE_URL;
const username = process.env.WPFORMS_USERNAME;
const key = process.env.WPFORMS_API_KEY;
const enabled = siteUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the WPForms live check. Set WPFORMS_SITE_URL, WPFORMS_USERNAME, WPFORMS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [wpforms({ siteUrl, username, key })],
		});
		expect(await app.wpforms.api.forms.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
