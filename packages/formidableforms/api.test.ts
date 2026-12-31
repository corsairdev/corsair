import { createCorsair } from 'corsair/core';
import { formidableforms } from './index';

const siteUrl = process.env.FORMIDABLEFORMS_SITE_URL;
const username = process.env.FORMIDABLEFORMS_USERNAME;
const key = process.env.FORMIDABLEFORMS_API_KEY;
const enabled = siteUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Formidable Forms live check. Set FORMIDABLEFORMS_SITE_URL, FORMIDABLEFORMS_USERNAME, FORMIDABLEFORMS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [formidableforms({ siteUrl, username, key })],
		});
		expect(
			await app.formidableforms.api.forms.list({ page_size: 1 }),
		).toBeDefined();
	},
	65_000,
);
