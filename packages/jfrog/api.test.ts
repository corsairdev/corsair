const field = process.env.JFROG_BASE_URL;

import { smoke } from './smoke';

const key = process.env.JFROG_API_KEY;
if (!key || !field)
	process.stderr.write(
		'Skipping JFrog live test. Set JFROG_API_KEY and JFROG_BASE_URL to enable it.\n',
	);
(key && field ? it : it.skip)(
	'reads from JFrog with a temporary stored account',
	async () => {
		if (!key || !field) throw new Error('Missing JFrog key');
		await expect(smoke(key, field)).resolves.toBeUndefined();
	},
	40000,
);
