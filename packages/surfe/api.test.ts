import { createCorsair } from 'corsair/core';
import { surfe } from './index';

const key = process.env.SURFE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Surfe live tests. Set SURFE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Surfe live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [surfe({ key })] });
		const result = await corsair.surfe.api.credits.getBalance({});
		expect(result.totalEmail).toBeDefined();
	});
});
