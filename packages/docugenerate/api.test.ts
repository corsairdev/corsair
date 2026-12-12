import { createCorsair } from 'corsair/core';
import { docugenerate } from './index';

const key = process.env.DOCUGENERATE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping DocuGenerate live tests. Set DOCUGENERATE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('DocuGenerate live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [docugenerate({ key })] });
		const result = await corsair.docugenerate.api.templates.list({});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
