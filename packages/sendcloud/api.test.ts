import { smoke } from './smoke';

const publicKey = process.env.SENDCLOUD_PUBLIC_KEY;
const key = process.env.SENDCLOUD_API_KEY;
if (!key || !publicKey)
	process.stderr.write(
		'Skipping Sendcloud live test. Set SENDCLOUD_API_KEY and SENDCLOUD_PUBLIC_KEY to enable it.\n',
	);
(key && publicKey ? it : it.skip)(
	'reads from Sendcloud with a temporary stored account',
	async () => {
		if (!key || !publicKey) throw new Error('Missing Sendcloud key');
		await expect(smoke(key, publicKey)).resolves.toBeUndefined();
	},
	40000,
);
