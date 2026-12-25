import { createCorsair } from 'corsair/core';
import { adapty } from './index';

const key = process.env.ADAPTY_API_KEY;
const mailKey = process.env.ADAPTY_MAIL_KEY;
const publicKey = process.env.ADAPTY_PUBLIC_KEY;
const region = process.env.ADAPTY_REGION;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Adapty live check. Set ADAPTY_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [adapty({ key, mailKey, publicKey, region })],
		});
		expect(
			await app.adapty.api.paywalls.list({ page: 1, page_size: 1 }),
		).toBeDefined();
	},
	65_000,
);
