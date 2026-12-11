import { createCorsair } from 'corsair/core';
import { pdfvector } from './index';

const key = process.env.PDFVECTOR_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping PDF Vector live tests. Set PDFVECTOR_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('PDF Vector live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [pdfvector({ key })] });
		const result = await corsair.pdfvector.api.academic.search({
			query: 'deep learning for natural language processing',
		});
		expect(result.results).toBeDefined();
	});
});
