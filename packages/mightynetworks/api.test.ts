import { createCorsair } from 'corsair/core';
import { mightynetworks } from './index';

const key = process.env.MIGHTYNETWORKS_API_KEY;
const network = process.env.MIGHTYNETWORKS_NETWORK;
if (!(key && network))
	process.stderr.write(
		'Skipping live Mighty Networks check. Set MIGHTYNETWORKS_API_KEY and MIGHTYNETWORKS_NETWORK to enable it.\n',
	);
(key && network ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [mightynetworks({ key, network })] });
	expect(await app.mightynetworks.api.me.get({})).toBeDefined();
});
