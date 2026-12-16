import { createCorsair } from 'corsair/core';
import { kobotoolbox } from './index';

const key = process.env.KOBOTOOLBOX_API_KEY;
const apiOrigin = process.env.KOBOTOOLBOX_API_ORIGIN;

if (!key)
	process.stderr.write(
		'Skipping KoboToolbox live tests. Set KOBOTOOLBOX_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('KoboToolbox live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [kobotoolbox({ key, apiOrigin })],
		});
		const result = await corsair.kobotoolbox.api.assets.list({ limit: 1 });
		expect(result).toHaveProperty('results');
	});
});
