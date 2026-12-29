import { createCorsair } from 'corsair/core';
import { hostaway } from './index';

const key = process.env.HOSTAWAY_API_KEY;
const accountId = process.env.HOSTAWAY_ACCOUNT_ID;
const enabled = key && accountId;
if (!enabled)
	process.stderr.write(
		'Skipping Hostaway live read. Set HOSTAWAY_API_KEY, HOSTAWAY_ACCOUNT_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [hostaway({ key, accountId })] });
		expect(await app.hostaway.api.listings.list({ limit: 1 })).toBeDefined();
	},
	65000,
);
