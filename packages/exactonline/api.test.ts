import { createCorsair } from 'corsair/core';
import { exactonline } from './index';

const key = process.env.EXACTONLINE_API_KEY;
const division = Number(process.env.EXACTONLINE_DIVISION);

if (!key || !division)
	process.stderr.write(
		'Skipping Exact Online live tests. Set EXACTONLINE_API_KEY and EXACTONLINE_DIVISION to enable them.\n',
	);

(key && division ? describe : describe.skip)('Exact Online live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [exactonline({ key })] });
		const result = await corsair.exactonline.api.accounts.list({
			division,
			top: 10,
			filter: "Code eq '1000'",
		});
		expect(result).toHaveProperty('items');
	});
});
