import { createCorsair } from 'corsair/core';
import { gem } from './index';

const key = process.env.GEM_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Gem live tests. Set GEM_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Gem live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [gem({ key })] });
		const result = await corsair.gem.api.users.list({ page: 2, page_size: 10 });
		expect(result.items).toBeDefined();
	});
});
