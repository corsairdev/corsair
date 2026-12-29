import { createCorsair } from 'corsair/core';
import { lagrowthmachine } from './index';

const key = process.env.LAGROWTHMACHINE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping La Growth Machine live tests. Set LAGROWTHMACHINE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('La Growth Machine live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [lagrowthmachine({ key })] });
		const result = await corsair.lagrowthmachine.api.members.list({});
		expect(Array.isArray(result.members)).toBe(true);
	});
});
