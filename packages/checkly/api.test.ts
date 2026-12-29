import { createCorsair } from 'corsair/core';
import { checkly } from './index.js';

const key = process.env.CHECKLY_API_KEY?.trim();
const accountId = process.env.CHECKLY_ACCOUNT_ID?.trim();
const enabled = key && accountId;
if (!enabled)
	process.stderr.write(
		'Skipping Checkly live read. Set CHECKLY_API_KEY and CHECKLY_ACCOUNT_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const client = createCorsair({ plugins: [checkly({ key, accountId })] });
		const value = await client.checkly.api.accounts.current({});
		expect(typeof value.id === 'string').toBe(true);
	},
	65000,
);
