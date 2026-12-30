import { createCorsair } from 'corsair/core';
import { facebookleadads } from './index';

const enabled = process.env.FACEBOOKLEADADS_LIVE_READ === '1';
const key = enabled
	? process.env.FACEBOOKLEADADS_PAGE_ACCESS_TOKEN?.trim()
	: undefined;

const ready = Boolean(key);
if (!ready)
	process.stderr.write(
		'Skipping Facebook Lead Ads live read. Set FACEBOOKLEADADS_LIVE_READ=1 and FACEBOOKLEADADS_PAGE_ACCESS_TOKEN to enable.\n',
	);
(ready ? it : it.skip)(
	'checks an authenticated read without printing customer data',
	async () => {
		const result = await createCorsair({
			plugins: [facebookleadads({ key })],
		}).facebookleadads.api.connection.get({});
		expect(Boolean(result.id)).toBe(true);
	},
	45000,
);
