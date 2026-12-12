import { createCorsair } from 'corsair/core';
import { documentero } from './index';

const key = process.env.DOCUMENTERO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Documentero live tests. Set DOCUMENTERO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Documentero live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [documentero({ key })] });
		const result = await corsair.documentero.api.templates.list({});
		expect(
			Array.isArray(result) ||
				(result && typeof result === 'object' && 'data' in result),
		).toBe(true);
	});
});
