import { createCorsair } from 'corsair/core';
import { amazingmarvin } from './index';

const key = process.env.AMAZINGMARVIN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Amazing Marvin live tests. Set AMAZINGMARVIN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Amazing Marvin live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [amazingmarvin({ key })] });
		const result = await corsair.amazingmarvin.api.items.listScheduled({});
		expect(Array.isArray(result)).toBe(true);
	});
});
