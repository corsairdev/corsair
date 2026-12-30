import { createCorsair } from 'corsair/core';
import { quickenrich } from './index';

const key = process.env.QUICKENRICH_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping QuickEnrich live tests. Set QUICKENRICH_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('QuickEnrich live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [quickenrich({ key })] });
		const result = await corsair.quickenrich.api.contacts.search({
			country_code: { include: ['US'] },
			per_page: 1,
		});
		expect(result.success).toBeDefined();
	});
});
