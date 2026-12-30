import { smoke } from './smoke';

const key = process.env.BLACKFORESTLABS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping BlackForestLabs live test. Set BLACKFORESTLABS_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from BlackForestLabs with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing BlackForestLabs key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
