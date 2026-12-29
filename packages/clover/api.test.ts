import { createCorsair } from 'corsair/core';
import { clover } from './index';

const key = process.env.CLOVER_API_TOKEN;
const merchant = process.env.CLOVER_MERCHANT_ID;
const live = key && merchant ? describe : describe.skip;

if (!key || !merchant) {
	it('reports why the live API case is skipped', () => {
		console.warn(
			'Skipping Clover live tests. Set CLOVER_API_TOKEN and CLOVER_MERCHANT_ID.',
		);
	});
}

live('Clover sandbox merchant', () => {
	it('reads the connected merchant', async () => {
		const { api } = createCorsair({
			plugins: [clover({ key, sandbox: true })],
		}).clover;
		await expect(
			api.merchants.get({ mId: merchant ?? '' }),
		).resolves.toMatchObject({ id: merchant });
	});
});
