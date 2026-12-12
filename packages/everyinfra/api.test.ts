import { createCorsair } from 'corsair/core';
import { everyinfra } from './index';

const key = process.env.EVERYINFRA_API_KEY;
const live = process.env.EVERYINFRA_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping EveryInfra live tests. Set EVERYINFRA_LIVE=1 and EVERYINFRA_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('EveryInfra live API', () => {
	it('reads the account balance', async () => {
		const corsair = createCorsair({ plugins: [everyinfra({ key })] });
		expect(
			(await corsair.everyinfra.api.account.get({})).balance,
		).toBeDefined();
	});
});
