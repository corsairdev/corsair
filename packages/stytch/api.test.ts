const field = process.env.STYTCH_PROJECT_ID;

import { smoke } from './smoke';

const key = process.env.STYTCH_API_KEY;
if (!key || !field)
	process.stderr.write(
		'Skipping Stytch live test. Set STYTCH_API_KEY and STYTCH_PROJECT_ID to enable it.\n',
	);
(key && field ? it : it.skip)(
	'reads from Stytch with a temporary stored account',
	async () => {
		if (!key || !field) throw new Error('Missing Stytch key');
		await expect(smoke(key, field)).resolves.toBeUndefined();
	},
	40000,
);
