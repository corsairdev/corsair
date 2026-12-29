import { createCorsair } from 'corsair/core';
import { feathery } from './index';

const key = process.env.FEATHERY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Feathery live tests. Set FEATHERY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Feathery live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [feathery({ key })] });
		const result = await corsair.feathery.api.forms.list({ active: true });
		expect(Array.isArray(result)).toBe(true);
	});
});
