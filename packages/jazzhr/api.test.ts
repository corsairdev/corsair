import { createCorsair } from 'corsair/core';
import { jazzhr } from './index';

const key = process.env.JAZZHR_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping JazzHR live tests. Set JAZZHR_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('JazzHR live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [jazzhr({ key })] });
		const result = await corsair.jazzhr.api.workflows.list({ page: 1 });
		expect(Array.isArray(result)).toBe(true);
	});
});
