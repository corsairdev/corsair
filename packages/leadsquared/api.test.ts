import { createCorsair } from 'corsair/core';
import { leadsquared } from './index';

const key = process.env.LEADSQUARED_API_KEY;
const secretKey = process.env.LEADSQUARED_SECRET_KEY;
const apiHost = process.env.LEADSQUARED_API_HOST;
if (!(key && secretKey && apiHost))
	process.stderr.write(
		'Skipping live LeadSquared check. Set LEADSQUARED_API_KEY, LEADSQUARED_SECRET_KEY and LEADSQUARED_API_HOST to enable it.\n',
	);
(key && secretKey && apiHost ? it : it.skip)(
	'checks a key on one read',
	async () => {
		const app = createCorsair({
			plugins: [leadsquared({ key, secretKey, apiHost })],
		});
		expect(await app.leadsquared.api.account.countDueTasks({})).toBeDefined();
	},
);
