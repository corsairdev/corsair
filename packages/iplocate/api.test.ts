import { createCorsair } from 'corsair/core';
import { iplocate } from './index';

const key = process.env.IPLOCATE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping IPLocate live tests. Set IPLOCATE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('IPLocate live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [iplocate({ key })] });
		const result = await corsair.iplocate.api.ip.lookup({ ip: '8.8.8.8' });
		expect(result.ip).toBeDefined();
	});
});
