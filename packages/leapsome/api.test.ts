import { createCorsair } from 'corsair/core';
import { leapsome } from './index';

const key = process.env.LEAPSOME_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Leapsome live tests. Set LEAPSOME_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Leapsome live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [leapsome({ key })] });
		const result = await corsair.leapsome.api.employees.list({
			page: 1,
			pageSize: 10,
		});
		expect(result).toBeDefined();
	});
});
