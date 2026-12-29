import { createCorsair } from 'corsair/core';
import { aimfox } from './index';

const key = process.env.AIMFOX_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Aimfox live tests. Set AIMFOX_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Aimfox live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [aimfox({ key })] });
		const result = await corsair.aimfox.api.accounts.list({});
		expect(result.accounts).toBeDefined();
	});
});
