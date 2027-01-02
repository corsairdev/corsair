import { createCorsair } from 'corsair/core';
import { yotpo } from './index';

const key = process.env.YOTPO_API_KEY;
const storeId = process.env.YOTPO_STORE_ID;
if (!(key && storeId))
	process.stderr.write(
		'Skipping live Yotpo check. Set YOTPO_API_KEY and YOTPO_STORE_ID to enable it.\n',
	);
(key && storeId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [yotpo({ key, storeId })] });
	expect(await app.yotpo.api.products.list({ limit: 50 })).toBeDefined();
});
