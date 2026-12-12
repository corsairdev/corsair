import { createCorsair } from 'corsair/core';
import { censusdata } from './index';

const key = process.env.CENSUSDATA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping CensusData live tests. Set CENSUSDATA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('CensusData live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [censusdata({ key })] });
		const result = await corsair.censusdata.api.queries.run({
			query: 'What was the total population of Utah in 2022?',
		});
		expect(result.summary).toBeDefined();
	}, 200_000);
});
