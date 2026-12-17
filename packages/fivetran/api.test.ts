const field = process.env.FIVETRAN_API_KEY_ID;

import { smoke } from './smoke';

const key = process.env.FIVETRAN_API_KEY;
if (!key || !field)
	process.stderr.write(
		'Skipping Fivetran live test. Set FIVETRAN_API_KEY and FIVETRAN_API_KEY_ID to enable it.\n',
	);
(key && field ? it : it.skip)(
	'reads from Fivetran with a temporary stored account',
	async () => {
		if (!key || !field) throw new Error('Missing Fivetran key');
		await expect(smoke(key, field)).resolves.toBeUndefined();
	},
	40000,
);
