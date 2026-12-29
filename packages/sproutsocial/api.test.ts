import { smoke } from './smoke';

const values = {
	key: process.env.SPROUTSOCIAL_API_KEY ?? '',
	customerId: process.env.SPROUTSOCIAL_CUSTOMER_ID ?? '',
	clientId: process.env.SPROUTSOCIAL_CLIENT_ID ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping SproutSocial live test. Set SPROUTSOCIAL_API_KEY, SPROUTSOCIAL_CUSTOMER_ID, SPROUTSOCIAL_CLIENT_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
