import { createCorsair } from 'corsair/core';
import { lightspeedretail } from './index';

const key = process.env.LIGHTSPEED_RETAIL_API_TOKEN;
const store = process.env.LIGHTSPEED_RETAIL_STORE;
const live = key && store ? describe : describe.skip;
if (!key || !store) {
	it('reports missing live credentials', () => {
		console.warn(
			'Skipping Lightspeed Retail live tests. Set LIGHTSPEED_RETAIL_API_TOKEN and LIGHTSPEED_RETAIL_STORE.',
		);
	});
}
live('Lightspeed Retail X-Series', () => {
	it('reads the retailer', async () => {
		const { api } = createCorsair({
			plugins: [lightspeedretail({ key, store })],
		}).lightspeedretail;
		await expect(api.retailer.get({})).resolves.toEqual(expect.any(Object));
	});
});
