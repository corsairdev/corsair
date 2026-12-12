import { createCorsair } from 'corsair/core';
import { trestleiq } from './index';

const key = process.env.TRESTLEIQ_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Trestle live tests. Set TRESTLEIQ_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Trestle live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [trestleiq({ key })] });
		const result = await corsair.trestleiq.api.usage.getKeyDetails({});
		expect(result.status).toBeDefined();
	});
});
