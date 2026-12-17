import { smoke } from './smoke';

const key = process.env.JFROG_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping JFrog live test. Set JFROG_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from JFrog with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing JFrog key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
