import { smoke } from './smoke';

const credentials = [
	process.env.KNOWBE4_API_KEY,
	process.env.KNOWBE4_REGION,
] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping KnowBe4 live test. Set KNOWBE4_API_KEY, KNOWBE4_REGION to enable it.\n',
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
