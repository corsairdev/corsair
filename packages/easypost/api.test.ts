import { smoke } from './smoke';

const key = process.env.EASYPOST_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping EasyPost live test. Set EASYPOST_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from EasyPost with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing EasyPost key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
