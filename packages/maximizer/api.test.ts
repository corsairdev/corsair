import { createCorsair } from 'corsair/core';
import { maximizer } from './index';

const key = process.env.MAXIMIZER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Maximizer live tests. Set MAXIMIZER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Maximizer live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [maximizer({ key })] });
		const result = await corsair.maximizer.api.objects.read({
			entity: 'AbEntry',
			query: {
				Scope: { Fields: { Key: 1, CompanyName: 1 } },
				Criteria: { Top: 1 },
			},
		});
		expect(result.AbEntry).toBeDefined();
	});
});
