import { createCorsair } from 'corsair/core';
import { remotecom } from './index';

const key = process.env.REMOTECOM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Remote check. Set REMOTECOM_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [remotecom({ key })] });
	expect(await app.remotecom.api.account.get({})).toBeDefined();
});
