import { createCorsair } from 'corsair/core';
import { braze } from './index';

const key = process.env.BRAZE_API_KEY;
const baseUrl = process.env.BRAZE_BASE_URL;
if (!key || !baseUrl) {
	process.stderr.write(
		'Skipping Braze live tests. Set BRAZE_API_KEY and BRAZE_BASE_URL to run them.\n',
	);
}

(key && baseUrl ? describe : describe.skip)('Braze live', () => {
	it('lists campaigns', async () => {
		const api = createCorsair({ plugins: [braze({ key, baseUrl })] }).braze.api;
		const result = await api.campaigns.list({});
		expect(result).toBeDefined();
	});
});
