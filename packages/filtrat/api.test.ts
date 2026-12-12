import { createCorsair } from 'corsair/core';
import { filtrat } from './index';

const key = process.env.FILTRAT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Filtrat live tests. Set FILTRAT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Filtrat live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [filtrat({ key })] });
		const result = await corsair.filtrat.api.credits.getBalance({});
		expect(result).toEqual(expect.any(Object));
	});
});
