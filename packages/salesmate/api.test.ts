import { smoke } from './smoke';

const values = {
	key: process.env.SALESMATE_API_KEY ?? '',
	linkName: process.env.SALESMATE_LINK_NAME ?? '',
	sessionToken: process.env.SALESMATE_SESSION_TOKEN ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Salesmate live test. Set SALESMATE_API_KEY, SALESMATE_LINK_NAME, SALESMATE_SESSION_TOKEN to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
