import { smoke } from './smoke';

const values = {
	key: process.env.KUSTOMER_API_KEY ?? '',
	organization: process.env.KUSTOMER_ORGANIZATION ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Kustomer live test. Set KUSTOMER_API_KEY, KUSTOMER_ORGANIZATION to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
