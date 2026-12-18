import { smoke } from './smoke';

const values = {
	key: process.env.INSIGHTLY_API_KEY ?? '',
	pod: process.env.INSIGHTLY_POD ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Insightly live test. Set INSIGHTLY_API_KEY, INSIGHTLY_POD to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
