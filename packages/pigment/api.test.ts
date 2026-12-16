import { createCorsair } from 'corsair/core';
import { pigment } from './index';

const key = process.env.PIGMENT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Pigment live tests. Set PIGMENT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Pigment live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [pigment({ key })] });
		const result = await corsair.pigment.api.metadata.listApplications({});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
