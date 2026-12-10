import { createCorsair } from 'corsair/core';
import { beehiiv } from './index';

const key = process.env.BEEHIIV_API_KEY;
if (!key) {
	process.stderr.write(
		'Skipping beehiiv live tests. Set BEEHIIV_API_KEY to run them.\n',
	);
}

(key ? describe : describe.skip)('beehiiv live', () => {
	it('lists publications', async () => {
		const api = createCorsair({ plugins: [beehiiv({ key })] }).beehiiv.api;
		const result = await api.publications.list({ limit: 1 });
		expect(result).toBeDefined();
	});
});
