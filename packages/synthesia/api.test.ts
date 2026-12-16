import { smoke } from './smoke';

const key = process.env.SYNTHESIA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Synthesia live test. Set SYNTHESIA_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Synthesia with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Synthesia key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
