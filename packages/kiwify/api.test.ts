import { createCorsair } from 'corsair/core';
import { kiwify } from './index';

const clientId = process.env.KIWIFY_CLIENT_ID;
const clientSecret = process.env.KIWIFY_CLIENT_SECRET;
const accountId = process.env.KIWIFY_ACCOUNT_ID;
const enabled = clientId && clientSecret && accountId;
if (!enabled)
	process.stderr.write(
		'Skipping the Kiwify live check. Set KIWIFY_CLIENT_ID, KIWIFY_CLIENT_SECRET, KIWIFY_ACCOUNT_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [kiwify({ clientId, clientSecret, accountId })],
		});
		expect(await app.kiwify.api.account.get({})).toBeDefined();
	},
	65_000,
);
