import { createCorsair } from 'corsair/core';
import { wise } from './index';

const key = process.env.WISE_API_TOKEN;
const live = key ? describe : describe.skip;
if (!key) {
	it('reports missing live credentials', () => {
		console.warn('Skipping Wise live tests. Set WISE_API_TOKEN.');
	});
}
live('Wise profile API', () => {
	it('lists profiles associated with the personal token', async () => {
		const { api } = createCorsair({
			plugins: [wise({ key, sandbox: process.env.WISE_SANDBOX === '1' })],
		}).wise;
		await expect(api.profiles.list({})).resolves.toEqual(expect.any(Array));
	});
});
