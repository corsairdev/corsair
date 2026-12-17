import { smoke } from './smoke';

const values = { key: process.env.GITBOOK_API_KEY ?? '' };
const enabled = Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping GitBook live test. Set GITBOOK_API_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(smoke(values)).resolves.toBeUndefined();
	},
	150000,
);
