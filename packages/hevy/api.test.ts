import { createCorsair } from 'corsair/core';
import { hevy } from './index';

const key = process.env.HEVY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Hevy live tests. Set HEVY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Hevy live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [hevy({ key })] });
		const result = await corsair.hevy.api.workouts.list({
			page: 1,
			pageSize: 5,
		});
		expect(result.workouts).toBeDefined();
	});
});
