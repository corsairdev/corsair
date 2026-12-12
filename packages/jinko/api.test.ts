import { createCorsair } from 'corsair/core';
import { jinko } from './index';

const key = process.env.JINKO_API_KEY;
const trip_id = process.env.JINKO_TEST_TRIP_ID;
const live = process.env.JINKO_LIVE === '1' && key && trip_id;
if (!live)
	process.stderr.write(
		'Skipping Jinko live tests. Set JINKO_LIVE=1, JINKO_API_KEY and JINKO_TEST_TRIP_ID to enable them.\n',
	);

(live ? describe : describe.skip)('Jinko live API', () => {
	it('reads a previously created trip', async () => {
		if (!trip_id) throw new Error('Missing JINKO_TEST_TRIP_ID');
		const corsair = createCorsair({ plugins: [jinko({ key })] });
		const trip = await corsair.jinko.api.trips.get({ trip_id });
		expect(trip).toBeDefined();
	});
});
