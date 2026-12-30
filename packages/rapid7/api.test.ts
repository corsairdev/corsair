import { smoke } from './smoke';

const credentials = [
	process.env.RAPID7_API_KEY,
	process.env.RAPID7_REGION,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Rapid7 live test. Set RAPID7_API_KEY, RAPID7_REGION to enable it.\n',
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
