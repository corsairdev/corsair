import { smoke } from './smoke';

const key = process.env.BOUNCIFY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Bouncify live test. Set BOUNCIFY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks the stored Bouncify connection',
	async () => {
		if (!key) throw new Error('Missing Bouncify credentials');
		await expect(smoke(key)).resolves.toBeDefined();
	},
	210000,
);
