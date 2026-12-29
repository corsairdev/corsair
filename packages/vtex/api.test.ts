import { smoke } from './smoke';

const appKey = process.env.VTEX_APP_KEY;
const accountName = process.env.VTEX_ACCOUNT_NAME;
const environment = process.env.VTEX_ENVIRONMENT;
const key = process.env.VTEX_API_KEY;
if (!key || !appKey || !accountName || !environment)
	process.stderr.write(
		'Skipping VTEX live test. Set VTEX_API_KEY and VTEX_APP_KEY, VTEX_ACCOUNT_NAME, VTEX_ENVIRONMENT to enable it.\n',
	);
(key && appKey && accountName && environment ? it : it.skip)(
	'reads from VTEX with a temporary stored account',
	async () => {
		if (!key || !appKey || !accountName || !environment)
			throw new Error('Missing VTEX key');
		await expect(
			smoke(key, appKey, accountName, environment),
		).resolves.toBeUndefined();
	},
	40000,
);
