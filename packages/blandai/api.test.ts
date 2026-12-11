import { createCorsair } from 'corsair/core';
import { blandai } from './index';

const key = process.env.BLANDAI_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Bland AI live tests. Set BLANDAI_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Bland AI live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [blandai({ key })] });
		const result = await corsair.blandai.api.numbers.list({});
		expect(result.inbound_numbers).toBeDefined();
	});
});
