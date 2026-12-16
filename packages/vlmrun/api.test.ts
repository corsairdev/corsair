import { createCorsair } from 'corsair/core';
import { vlmrun } from './index';

const key = process.env.VLMRUN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping VLM Run live tests. Set VLMRUN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('VLM Run live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [vlmrun({ key })] });
		const result = await corsair.vlmrun.api.models.list({});
		expect(
			Array.isArray(result) || (result !== null && typeof result === 'object'),
		).toBe(true);
	});
});
