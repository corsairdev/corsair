import { smoke } from './smoke';

const credentials = [
	process.env.TENABLE_API_KEY,
	process.env.TENABLE_ACCESS_KEY,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Tenable live test. Set TENABLE_API_KEY, TENABLE_ACCESS_KEY to enable it.\n',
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
