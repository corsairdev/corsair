const field = process.env.WORKATO_BASE_URL;

import { smoke } from './smoke';

const key = process.env.WORKATO_API_KEY;
if (!key || !field)
	process.stderr.write(
		'Skipping Workato live test. Set WORKATO_API_KEY and WORKATO_BASE_URL to enable it.\n',
	);
(key && field ? it : it.skip)(
	'reads from Workato with a temporary stored account',
	async () => {
		if (!key || !field) throw new Error('Missing Workato key');
		await expect(smoke(key, field)).resolves.toBeUndefined();
	},
	40000,
);
