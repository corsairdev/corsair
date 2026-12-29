import { smoke } from './smoke';

const key = process.env.IDEOGRAM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Ideogram live test. Set IDEOGRAM_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Ideogram with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Ideogram key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
