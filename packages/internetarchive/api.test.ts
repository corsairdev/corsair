import { createCorsair } from 'corsair/core';
import { internetarchive } from './index';

const key = process.env.INTERNETARCHIVE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Internet Archive check. Set INTERNETARCHIVE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [internetarchive({ key })] });
	expect(await app.internetarchive.api.account.get({})).toBeDefined();
});
