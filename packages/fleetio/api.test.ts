import { createCorsair } from 'corsair/core';
import { fleetio } from './index';

const { FLEETIO_LIVE, FLEETIO_API_KEY, FLEETIO_ACCOUNT_TOKEN } = process.env;
const enabled =
	FLEETIO_LIVE === '1' && FLEETIO_API_KEY && FLEETIO_ACCOUNT_TOKEN;
if (!enabled)
	process.stderr.write(
		'Skipping Fleetio live tests. Set FLEETIO_LIVE, FLEETIO_API_KEY and FLEETIO_ACCOUNT_TOKEN to enable them.\n',
	);

(enabled ? describe : describe.skip)('Fleetio live API', () => {
	it('gets the authorised user and a vehicle page', async () => {
		const corsair = createCorsair({
			plugins: [
				fleetio({ key: FLEETIO_API_KEY, accountToken: FLEETIO_ACCOUNT_TOKEN }),
			],
		});
		await expect(
			corsair.fleetio.api.users.getCurrent({}),
		).resolves.toBeDefined();
		await expect(
			corsair.fleetio.api.vehicles.list({ per_page: 1 }),
		).resolves.toBeDefined();
	});
});
