import type { ConfigCatContext } from './index';
import { createConfigCatOperation } from './index';

const key = process.env.CONFIGCAT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping ConfigCat live test. Set CONFIGCAT_API_KEY.\n',
	);

(key ? describe : describe.skip)('ConfigCat live API', () => {
	const ctx = {
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	} as ConfigCatContext;

	it('reads the user the credentials belong to', async () => {
		const me = await createConfigCatOperation('me.get')(ctx, {});
		expect(typeof me.email).toBe('string');
	});

	it('lists the products the credentials can reach', async () => {
		const products = await createConfigCatOperation('products.list')(ctx, {});
		expect(products).toBeInstanceOf(Array);
	});
});
