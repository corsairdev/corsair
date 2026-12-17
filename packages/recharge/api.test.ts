import { smoke } from './smoke';

const key = process.env.RECHARGE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Recharge live test. Set RECHARGE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Recharge with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Recharge key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
