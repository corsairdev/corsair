const field = process.env.DESCOPE_PROJECT_ID;

import { smoke } from './smoke';

const key = process.env.DESCOPE_API_KEY;
if (!key || !field)
	process.stderr.write(
		'Skipping Descope live test. Set DESCOPE_API_KEY and DESCOPE_PROJECT_ID to enable it.\n',
	);
(key && field ? it : it.skip)(
	'reads from Descope with a temporary stored account',
	async () => {
		if (!key || !field) throw new Error('Missing Descope key');
		await expect(smoke(key, field)).resolves.toBeUndefined();
	},
	40000,
);
