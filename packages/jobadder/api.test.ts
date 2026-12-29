import { createCorsair } from 'corsair/core';
import { jobadder } from './index';

const key = process.env.JOBADDER_ACCESS_TOKEN;

if (!key)
	process.stderr.write(
		'Skipping JobAdder live tests. Set JOBADDER_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('JobAdder live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [jobadder({ key, baseUrl: process.env.JOBADDER_API_BASE_URL })],
		});
		const result = await corsair.jobadder.api.jobs.list({ Limit: 2 });
		expect(result.totalCount).toEqual(expect.any(Number));
	});
});
