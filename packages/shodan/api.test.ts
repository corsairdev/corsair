import { smoke } from './smoke';

const credentials = [process.env.SHODAN_API_KEY] as const;
const enabled = credentials.every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Shodan live test. Set SHODAN_API_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'reads with a temporary stored account',
	async () => {
		await expect(smoke(credentials[0]!)).resolves.toBeUndefined();
	},
	75000,
);
