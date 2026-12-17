import { smoke } from './smoke';

const key = process.env.SKIO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Skio live test. Set SKIO_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Skio with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Skio key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
