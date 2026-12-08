import { createCorsair } from 'corsair/core';
import { creatomate } from './index';

const key = process.env.CREATOMATE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Creatomate live tests. Set CREATOMATE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Creatomate live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [creatomate({ key })] });
		const result = await corsair.creatomate.api.templates.list({});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
