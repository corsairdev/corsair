import { createCorsair } from 'corsair/core';
import { sumble } from './index';

const testKey = process.env.SUMBLE_API_KEY;
if (!testKey)
	process.stderr.write('Skipping Sumble live test: SUMBLE_API_KEY is unset\n');
(testKey ? it : it.skip)(
	'runs a free live Sumble documentation search',
	async () => {
		const live = createCorsair({ plugins: [sumble({ key: testKey })] }).sumble;
		await expect(
			live.api.documentation.search({
				query: 'organization filters',
				limit: 1,
			}),
		).resolves.toHaveProperty('results');
	},
);
