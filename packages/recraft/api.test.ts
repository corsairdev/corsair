import { smoke } from './smoke';

const key = process.env.RECRAFT_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Recraft live test. Set RECRAFT_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Recraft with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Recraft key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
