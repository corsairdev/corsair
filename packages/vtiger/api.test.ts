import { smoke } from './smoke';

const values = {
	key: process.env.VTIGER_API_KEY ?? '',
	username: process.env.VTIGER_USERNAME ?? '',
	instanceUrl: process.env.VTIGER_INSTANCE_URL ?? '',
};
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Vtiger live test. Set VTIGER_API_KEY, VTIGER_USERNAME, VTIGER_INSTANCE_URL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
