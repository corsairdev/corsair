import { smoke } from './smoke';

const credentials = [
	process.env.KANDJI_API_KEY,
	process.env.KANDJI_BASE_URL,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Kandji live test. Set KANDJI_API_KEY, KANDJI_BASE_URL to enable it.\n',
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
