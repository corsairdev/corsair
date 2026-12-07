import { createCorsair } from 'corsair/core';
import { chartmogul } from './index';

const key = process.env.CHARTMOGUL_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	it('reports missing live credentials', () => {
		console.warn('Skipping ChartMogul live tests. Set CHARTMOGUL_API_KEY.');
	});
}
live('ChartMogul authentication', () => {
	it('uses the published ping endpoint', async () => {
		const { api } = createCorsair({
			plugins: [chartmogul({ key })],
		}).chartmogul;
		await expect(api.account.ping({})).resolves.toEqual({ data: 'pong!' });
	});
});
