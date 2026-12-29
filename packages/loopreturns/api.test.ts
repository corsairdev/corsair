import { smoke } from './smoke';

const key = process.env.LOOPRETURNS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping LoopReturns live test. Set LOOPRETURNS_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from LoopReturns with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing LoopReturns key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
