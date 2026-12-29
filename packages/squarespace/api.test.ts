import { createCorsair } from 'corsair/core';
import { squarespace } from './index';

const key = process.env.SQUARESPACE_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	it('reports why the live API cases are skipped', () => {
		console.warn('Skipping Squarespace live tests. Set SQUARESPACE_API_KEY.');
	});
}

live('Squarespace site API', () => {
	const api = createCorsair({ plugins: [squarespace({ key })] }).squarespace
		.api;

	it('reads the site associated with the key', async () => {
		await expect(api.websites.get({})).resolves.toEqual(expect.any(Object));
	});
});
