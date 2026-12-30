import { smoke } from './smoke';

const key = process.env.DEBOUNCE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping DeBounce live test. Set DEBOUNCE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks the stored DeBounce connection',
	async () => {
		if (!key) throw new Error('Missing DeBounce credentials');
		await expect(smoke(key)).resolves.toBeDefined();
	},
	130000,
);
