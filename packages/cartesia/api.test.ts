import { smoke } from './smoke';

const key = process.env.CARTESIA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Cartesia live test. Set CARTESIA_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Cartesia with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Cartesia key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
