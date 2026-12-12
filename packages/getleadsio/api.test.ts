import { createCorsair } from 'corsair/core';
import { getleadsio } from './index';

const key = process.env.GETLEADSIO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping GetLeads.io live tests. Set GETLEADSIO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('GetLeads.io live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [getleadsio({ key })] });
		const result = await corsair.getleadsio.api.usage.getFairUse({});
		expect(result.applies).toBeDefined();
	});
});
