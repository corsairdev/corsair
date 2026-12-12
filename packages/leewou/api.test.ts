import { createCorsair } from 'corsair/core';
import { leewou } from './index';

const key = process.env.LEEWOU_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Leewou live tests. Set LEEWOU_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Leewou live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [leewou({ key })] });
		const result = await corsair.leewou.api.account.getCredits({});
		expect(result.balance).toBeDefined();
	});
});
