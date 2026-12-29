import { createCorsair } from 'corsair/core';
import { etsy } from './index';

const key = process.env.ETSY_API_KEY;
if (!key) {
	process.stderr.write(
		'Skipping Etsy live tests. Set ETSY_API_KEY to run them.\n',
	);
}

(key ? describe : describe.skip)('Etsy live', () => {
	it('pings the API with the app key', async () => {
		const api = createCorsair({ plugins: [etsy({ key })] }).etsy.api;
		const result = await api.app.ping({});
		expect(result).toBeDefined();
	});
});
