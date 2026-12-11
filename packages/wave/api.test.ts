import { createCorsair } from 'corsair/core';
import { wave } from './index';

const key = process.env.WAVE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Wave live tests. Set WAVE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Wave live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [wave({ key })] });
		const result = await corsair.wave.api.businesses.list({
			page: 1,
			pageSize: 2,
		});
		expect(result).toHaveProperty('edges');
	});
});
