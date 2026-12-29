import { createCorsair } from 'corsair/core';
import { planningcenteronline } from './index';

const key = process.env.PLANNINGCENTERONLINE_ACCESS_TOKEN;

if (!key)
	process.stderr.write(
		'Skipping Planning Center Online live tests. Set PLANNINGCENTERONLINE_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Planning Center Online live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [planningcenteronline({ key })] });
		const result = await corsair.planningcenteronline.api.current.person.list(
			{},
		);
		expect(result.data).toBeDefined();
	});
});
