import { createCorsair } from 'corsair/core';
import { finlight } from './index';

const key = process.env.FINLIGHT_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Finlight live tests. Set FINLIGHT_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Finlight live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [finlight({ key })] });
		const result = await corsair.finlight.api.sources.list({});
		expect(result.sources).toBeDefined();
	});
});
