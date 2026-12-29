import { smoke } from './smoke';

const credentials = [
	process.env.HUNTRESS_API_KEY,
	process.env.HUNTRESS_API_SECRET,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Huntress live test. Set HUNTRESS_API_KEY, HUNTRESS_API_SECRET to enable it.\n',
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
