import { smoke } from './smoke';

const credentials = [
	process.env.CROWDSTRIKE_API_KEY,
	process.env.CROWDSTRIKE_CLIENT_ID,
	process.env.CROWDSTRIKE_REGION,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping CrowdStrike live test. Set CROWDSTRIKE_API_KEY, CROWDSTRIKE_CLIENT_ID, CROWDSTRIKE_REGION to enable it.\n',
	);
(enabled ? it : it.skip)(
	'reads with a temporary stored account',
	async () => {
		await expect(
			smoke(credentials[0]!, credentials[1]!, credentials[2]!),
		).resolves.toBeUndefined();
	},
	75000,
);
