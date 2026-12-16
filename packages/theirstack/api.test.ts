import { createCorsair } from 'corsair/core';
import { theirstack } from './index';

const key = process.env.THEIRSTACK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping TheirStack live tests. Set THEIRSTACK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('TheirStack live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [theirstack({ key })] });
		const result = await corsair.theirstack.api.billing.getBalance({});
		expect(result.credits_left).toBeDefined();
	});
});
