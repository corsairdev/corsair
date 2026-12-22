import { smoke } from './smoke';

const values = {
	key: process.env.KAJABI_API_KEY ?? '',
	clientId: process.env.KAJABI_CLIENT_ID ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Kajabi live test. Set KAJABI_API_KEY, KAJABI_CLIENT_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
