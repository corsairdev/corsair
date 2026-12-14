import { smoke } from './smoke';

const key = process.env.FASHN_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping FASHN live test. Set FASHN_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from FASHN with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing FASHN key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
