import { createCorsair } from 'corsair/core';
import { campaignmonitor } from './index';

const enabled = process.env.CAMPAIGNMONITOR_LIVE_READ === '1';
const key = enabled ? process.env.CAMPAIGNMONITOR_API_KEY?.trim() : undefined;

const ready = Boolean(key);
if (!ready)
	process.stderr.write(
		'Skipping Campaign Monitor live read. Set CAMPAIGNMONITOR_LIVE_READ=1 and CAMPAIGNMONITOR_API_KEY to enable.\n',
	);
(ready ? it : it.skip)(
	'checks an authenticated read without printing customer data',
	async () => {
		const result = await createCorsair({
			plugins: [campaignmonitor({ key })],
		}).campaignmonitor.api.clients.list({});
		expect(Array.isArray(result)).toBe(true);
	},
	45000,
);
