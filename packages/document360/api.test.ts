import { smoke } from './smoke';

const values = {
	key: process.env.DOCUMENT360_API_KEY ?? '',
	region: process.env.DOCUMENT360_REGION ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Document360 live test. Set DOCUMENT360_API_KEY, DOCUMENT360_REGION to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
