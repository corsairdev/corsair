import { smoke } from './smoke';

const key = process.env.BOUNCEBAN_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping BounceBan live test. Set BOUNCEBAN_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks the stored BounceBan connection',
	async () => {
		if (!key) throw new Error('Missing BounceBan credentials');
		await expect(smoke(key)).resolves.toBeDefined();
	},
	210000,
);
