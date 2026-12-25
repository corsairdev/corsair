import { createCorsair } from 'corsair/core';
import { swoogo } from './index';

const consumerKey = process.env.SWOOGO_CONSUMER_KEY;
const consumerSecret = process.env.SWOOGO_CONSUMER_SECRET;
const enabled = consumerKey && consumerSecret;
if (!enabled)
	process.stderr.write(
		'Skipping the Swoogo live check. Set SWOOGO_CONSUMER_KEY, SWOOGO_CONSUMER_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [swoogo({ consumerKey, consumerSecret })],
		});
		expect(await app.swoogo.api.events.list({ per_page: 1 })).toBeDefined();
	},
	65_000,
);
