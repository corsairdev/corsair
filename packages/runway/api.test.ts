import { smoke } from './smoke';

const key = process.env.RUNWAY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Runway live test. Set RUNWAY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from Runway with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing Runway key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
