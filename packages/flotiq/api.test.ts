import { createCorsair } from 'corsair/core';
import { flotiq } from './index';

const key = process.env.FLOTIQ_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Flotiq live tests. Set FLOTIQ_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Flotiq live API', () => {
	it('lists accessible content types', async () => {
		const corsair = createCorsair({ plugins: [flotiq({ key })] });
		await expect(
			corsair.flotiq.api.types.list({ limit: 1 }),
		).resolves.toHaveProperty('data');
	});
});
