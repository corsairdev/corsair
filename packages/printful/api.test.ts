import { createCorsair } from 'corsair/core';
import { printful } from './index';

const key = process.env.PRINTFUL_API_TOKEN;
const live = key ? describe : describe.skip;
if (!key) {
	it('reports why the live API cases are skipped', () => {
		console.warn('Skipping Printful live tests. Set PRINTFUL_API_TOKEN.');
	});
}

live('Printful site API', () => {
	const api = createCorsair({ plugins: [printful({ key })] }).printful.api;

	it('reads the stores accessible to the token', async () => {
		await expect(api.legacyStores.list({})).resolves.toEqual(
			expect.any(Object),
		);
	});
});
