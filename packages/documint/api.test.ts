import { createCorsair } from 'corsair/core';
import { documint } from './index';

const key = process.env.DOCUMINT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Documint live tests. Set DOCUMINT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Documint live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [documint({ key })] });
		const result = await corsair.documint.api.templates.list({});
		expect(result.result).toBeDefined();
	});
});
