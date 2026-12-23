import { createCorsair } from 'corsair/core';
import { strale } from './index';

const key = process.env.STRALE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Strale live tests. Set STRALE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Strale live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [strale({ key })] });
		const result = await corsair.strale.api.wallet.getBalance({});
		expect(result.balance_cents).toBeDefined();
	});
});
