import { createCorsair } from 'corsair/core';
import { pennylane } from './index';

const key = process.env.PENNYLANE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Pennylane live tests. Set PENNYLANE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Pennylane live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [pennylane({ key })] });
		const result = await corsair.pennylane.api.customers.list({ limit: 2 });
		expect(result).toHaveProperty('items');
	});
});
