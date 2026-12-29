import { createCorsair } from 'corsair/core';
import { judgeme } from './index';

const key = process.env.JUDGEME_API_TOKEN;
const shopDomain = process.env.JUDGEME_SHOP_DOMAIN;
const live = key && shopDomain ? describe : describe.skip;
if (!key || !shopDomain) {
	it('reports missing live credentials', () => {
		console.warn(
			'Skipping Judge.me live tests. Set JUDGEME_API_TOKEN and JUDGEME_SHOP_DOMAIN.',
		);
	});
}
live('Judge.me store API', () => {
	it('lists the first page of reviews', async () => {
		const { api } = createCorsair({
			plugins: [judgeme({ key, shopDomain })],
		}).judgeme;
		await expect(
			api.reviews.list({ page: 1, per_page: 1 }),
		).resolves.toMatchObject({ reviews: expect.any(Array) });
	});
});
