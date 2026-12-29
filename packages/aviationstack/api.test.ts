import { createCorsair } from 'corsair/core';
import { aviationstack } from './index';

const key = process.env.AVIATIONSTACK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Aviationstack live tests. Set AVIATIONSTACK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Aviationstack live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [aviationstack({ key })] });
		const result = await corsair.aviationstack.api.flights.list({
			flight_iata: 'AA1004',
			limit: 1,
			offset: 0,
		});
		expect(result.data).toBeDefined();
	});
});
