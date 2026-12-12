import { createCorsair } from 'corsair/core';
import { autobound } from './index';

const key = process.env.AUTOBOUND_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Autobound live tests. Set AUTOBOUND_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Autobound live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [autobound({ key })] });
		const result = await corsair.autobound.api.account.get({});
		expect(result.customer_id).toBeDefined();
	});
});
