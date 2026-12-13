import { smoke } from './smoke';

const key = process.env.SPEECHMATICS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Speechmatics live test. Set SPEECHMATICS_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Speechmatics with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Speechmatics key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
