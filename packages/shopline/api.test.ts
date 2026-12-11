import { createCorsair } from 'corsair/core';
import { shopline } from './index';

const key = process.env.SHOPLINE_API_KEY;
const shopHandle = process.env.SHOPLINE_SHOP_HANDLE;

if (!key)
	process.stderr.write(
		'Skipping SHOPLINE live tests. Set SHOPLINE_API_KEY to enable them.\n',
	);

(key && shopHandle ? describe : describe.skip)('SHOPLINE live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [shopline({ key, shopHandle })] });
		const result = await corsair.shopline.api.store.get({});
		expect('data' in result && result.data).toBeDefined();
	});
});
