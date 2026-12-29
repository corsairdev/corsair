import { smoke } from './smoke';

const key = process.env.XAI_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping xAI live test. Set XAI_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from xAI with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing xAI key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
