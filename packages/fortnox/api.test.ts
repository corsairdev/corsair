import { createCorsair } from 'corsair/core';
import { fortnox } from './index';

const key = process.env.FORTNOX_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Fortnox live tests. Set FORTNOX_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Fortnox live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [fortnox({ key })] });
		const result = await corsair.fortnox.api.customers.list({ page: 1 });
		expect(result).toHaveProperty('Customers');
	});
});
