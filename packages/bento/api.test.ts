import { createCorsair } from 'corsair/core';
import { bento } from './index';

const publishableKey = process.env.BENTO_PUBLISHABLE_KEY;
const secretKey = process.env.BENTO_SECRET_KEY;
const siteUuid = process.env.BENTO_SITE_UUID;
const enabled = publishableKey && secretKey && siteUuid;
if (!enabled)
	process.stderr.write(
		'Skipping the Bento live check. Set BENTO_PUBLISHABLE_KEY, BENTO_SECRET_KEY, BENTO_SITE_UUID to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [bento({ publishableKey, secretKey, siteUuid })],
		});
		expect(await app.bento.api.tags.list({})).toBeDefined();
	},
	65_000,
);
