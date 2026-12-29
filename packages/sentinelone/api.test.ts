import { smoke } from './smoke';

const credentials = [
	process.env.SENTINELONE_API_KEY,
	process.env.SENTINELONE_BASE_URL,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping SentinelOne live test. Set SENTINELONE_API_KEY, SENTINELONE_BASE_URL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'reads with a temporary stored account',
	async () => {
		await expect(
			smoke(credentials[0]!, credentials[1]!),
		).resolves.toBeUndefined();
	},
	75000,
);
