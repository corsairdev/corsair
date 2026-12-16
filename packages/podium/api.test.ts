import { createCorsair } from 'corsair/core';
import { podium } from './index';

const key = process.env.PODIUM_ACCESS_TOKEN;

if (!key)
	process.stderr.write(
		'Skipping Podium live tests. Set PODIUM_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Podium live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [podium({ key })] });
		const result = await corsair.podium.api.locations.list({ limit: 1 });
		expect(result.data).toBeDefined();
	});
});
