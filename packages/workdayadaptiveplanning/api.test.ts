import { createCorsair } from 'corsair/core';
import { workdayadaptiveplanning } from './index';

const key = process.env.WORKDAYADAPTIVEPLANNING_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Workday Adaptive Planning live tests. Set WORKDAYADAPTIVEPLANNING_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Workday Adaptive Planning live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [workdayadaptiveplanning({ key })],
		});
		const result = await corsair.workdayadaptiveplanning.api.versions.list({});
		expect(result.output).toBeDefined();
	});
});
