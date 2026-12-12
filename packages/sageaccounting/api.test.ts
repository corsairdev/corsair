import { createCorsair } from 'corsair/core';
import { sageaccounting } from './index';

const key = process.env.SAGEACCOUNTING_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Sage Accounting live tests. Set SAGEACCOUNTING_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Sage Accounting live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [sageaccounting({ key })] });
		const result = await corsair.sageaccounting.api.businesses.list({});
		expect(result).toMatchObject({ $items: expect.any(Array) });
	});
});
