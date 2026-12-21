import { createCorsair } from 'corsair/core';
import { gravityforms } from './index';

const key = process.env.GRAVITYFORMS_CONSUMER_KEY;
const consumerSecret = process.env.GRAVITYFORMS_CONSUMER_SECRET;
const siteUrl = process.env.GRAVITYFORMS_SITE_URL;
const enabled =
	process.env.GRAVITYFORMS_LIVE === '1' && key && consumerSecret && siteUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Gravity Forms read. Set GRAVITYFORMS_LIVE=1, GRAVITYFORMS_SITE_URL, GRAVITYFORMS_CONSUMER_KEY and GRAVITYFORMS_CONSUMER_SECRET.\n',
	);
(enabled ? it : it.skip)('lists forms on a configured HTTPS site', async () => {
	const {
		gravityforms: { api },
	} = createCorsair({
		plugins: [gravityforms({ key, consumerSecret, siteUrl })],
	});
	const forms = await api.forms.list({});
	expect(typeof forms === 'object' && forms !== null).toBe(true);
});
