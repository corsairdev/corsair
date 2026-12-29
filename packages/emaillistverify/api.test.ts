import { smoke } from './smoke';

const key = process.env.EMAILLISTVERIFY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping EmailListVerify live test. Set EMAILLISTVERIFY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks the stored EmailListVerify connection',
	async () => {
		if (!key) throw new Error('Missing EmailListVerify credentials');
		await expect(smoke(key)).resolves.toBeDefined();
	},
	210000,
);
