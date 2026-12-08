import { createCorsair } from 'corsair/core';
import { accuweather } from './index';

const key = process.env.ACCUWEATHER_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping AccuWeather live tests. Set ACCUWEATHER_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('AccuWeather live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [accuweather({ key })] });
		const result = await corsair.accuweather.api.currentConditions.get({
			locationKey: '349727',
		});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
