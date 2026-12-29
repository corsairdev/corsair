const email = process.env.TESTRAIL_API_EMAIL;
const field = process.env.TESTRAIL_BASE_URL;

import { smoke } from './smoke';

const key = process.env.TESTRAIL_API_KEY;
if (!email || !key || !field)
	process.stderr.write(
		'Skipping TestRail live test. Set TESTRAIL_API_KEY and TESTRAIL_BASE_URL and TESTRAIL_API_EMAIL to enable it.\n',
	);
(email && key && field ? it : it.skip)(
	'reads from TestRail with a temporary stored account',
	async () => {
		if (!email || !key || !field) throw new Error('Missing TestRail key');
		await expect(smoke(key, field, email)).resolves.toBeUndefined();
	},
	40000,
);
