import { createCorsair } from 'corsair/core';
import { wistia } from './index';

const key = process.env.WISTIA_API_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping Wistia live tests. Set WISTIA_API_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('Wistia live', () => {
	it('lists media', async () => {
		const api = createCorsair({ plugins: [wistia({ key })] }).wistia.api;
		const result = await api.media.list({ per_page: 1 });
		expect(result).toBeDefined();
	});
});
