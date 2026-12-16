import { createCorsair } from 'corsair/core';
import { channel3 } from './index';

const key = process.env.CHANNEL3_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Channel3 live tests. Set CHANNEL3_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Channel3 live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [channel3({ key })] });
		const result = await corsair.channel3.api.products.search({
			query: 'steel insulated travel mug',
			limit: 2,
		});
		expect(result.products).toBeDefined();
	});
});
