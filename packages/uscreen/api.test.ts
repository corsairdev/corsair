import { createCorsair } from 'corsair/core';
import { uscreen } from './index';

const key = process.env.USCREEN_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Uscreen check. Set USCREEN_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [uscreen({ key })] });
	expect(await app.uscreen.api.offers.list({ page: 1 })).toBeDefined();
});
