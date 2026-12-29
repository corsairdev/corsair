import { smoke } from './smoke';

const values = {
	key: process.env.MARKETO_API_KEY ?? '',
	clientId: process.env.MARKETO_CLIENT_ID ?? '',
	munchkinId: process.env.MARKETO_MUNCHKIN_ID ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Marketo live test. Set MARKETO_API_KEY, MARKETO_CLIENT_ID, MARKETO_MUNCHKIN_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
