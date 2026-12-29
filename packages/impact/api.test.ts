import { createCorsair } from 'corsair/core';
import { impact } from './index';

const key = process.env.IMPACT_API_KEY;
const accountSid = process.env.IMPACT_ACCOUNT_SID;
const accountType = process.env.IMPACT_ACCOUNT_TYPE;
if (!(key && accountSid && accountType))
	process.stderr.write(
		'Skipping live impact.com check. Set IMPACT_API_KEY and IMPACT_ACCOUNT_SID and IMPACT_ACCOUNT_TYPE to enable it.\n',
	);
(key && accountSid && accountType ? it : it.skip)(
	'checks a key on one read',
	async () => {
		const app = createCorsair({
			plugins: [impact({ key, accountSid, accountType })],
		});
		expect(
			await app.impact.api.jobs.list({ CreatedAfter: '2027-01-01', Page: 1 }),
		).toBeDefined();
	},
);
