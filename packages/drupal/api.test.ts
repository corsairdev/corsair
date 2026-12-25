import { createCorsair } from 'corsair/core';
import { drupal } from './index';

const {
	DRUPAL_LIVE_TEST,
	DRUPAL_SERVER_URL: serverUrl,
	DRUPAL_USERNAME: username,
	DRUPAL_PASSWORD: key,
} = process.env;
const live = DRUPAL_LIVE_TEST === '1' && username && key && serverUrl;
if (!live)
	process.stderr.write(
		'Skipping Drupal live read. Set DRUPAL_LIVE_TEST=1, DRUPAL_SERVER_URL and DRUPAL_USERNAME and DRUPAL_PASSWORD.\n',
	);
(live ? it : it.skip)(
	'reads the current Drupal profile',
	async () => {
		const account = createCorsair({
			plugins: [drupal({ serverUrl, username, key })],
		}).drupal;
		expect((await account.api.site.discover({})).meta.links.me).toBeDefined();
	},
	35000,
);
