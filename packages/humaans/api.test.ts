import { createCorsair } from 'corsair/core';
import { humaans } from './index';

const key = process.env.HUMAANS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Humaans live tests. Set HUMAANS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Humaans live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [humaans({ key })] });
		const result = await corsair.humaans.api.companies.list({});
		expect(result.data).toBeDefined();
	});
});
