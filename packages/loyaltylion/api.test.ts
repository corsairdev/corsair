import { createCorsair } from 'corsair/core';
import { loyaltylion } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.LOYALTYLION_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping LoyaltyLion live tests. Set CORSAIR_PLUGIN_LIVE=1 and LOYALTYLION_API_KEY.\n',
	);
(key ? describe : describe.skip)('LoyaltyLion live API', () => {
	it('reads the identity of the configured program key', async () => {
		await expect(
			createCorsair({
				plugins: [loyaltylion({ key })],
			}).loyaltylion.api.account.get({}),
		).resolves.toBeDefined();
	});
});
