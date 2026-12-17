import { smoke } from './smoke';

const clientId = process.env.COMMERCETOOLS_CLIENT_ID;
const region = process.env.COMMERCETOOLS_REGION;
const projectKey = process.env.COMMERCETOOLS_PROJECT_KEY;
const key = process.env.COMMERCETOOLS_API_KEY;
if (!key || !clientId || !region || !projectKey)
	process.stderr.write(
		'Skipping Commercetools live test. Set COMMERCETOOLS_API_KEY and COMMERCETOOLS_CLIENT_ID, COMMERCETOOLS_REGION, COMMERCETOOLS_PROJECT_KEY to enable it.\n',
	);
(key && clientId && region && projectKey ? it : it.skip)(
	'reads from Commercetools with a temporary stored account',
	async () => {
		if (!key || !clientId || !region || !projectKey)
			throw new Error('Missing Commercetools key');
		await expect(
			smoke(key, clientId, region, projectKey),
		).resolves.toBeUndefined();
	},
	40000,
);
