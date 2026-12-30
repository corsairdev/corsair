import { smoke } from './smoke';

const other = process.env.OKENDO_USER_ID;
const key = process.env.OKENDO_API_KEY;
if (!key || !other)
	process.stderr.write(
		'Skipping Okendo live test. Set OKENDO_API_KEY and OKENDO_USER_ID to enable it.\n',
	);
(key && other ? it : it.skip)(
	'reads from Okendo with a temporary stored account',
	async () => {
		if (!key || !other) throw new Error('Missing Okendo key');
		await expect(smoke(key, other)).resolves.toBeUndefined();
	},
	40000,
);
