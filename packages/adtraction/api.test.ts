import { createCorsair } from 'corsair/core';
import { adtraction } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ADTRACTION_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Adtraction live API tests. Set CORSAIR_PLUGIN_LIVE=1 and ADTRACTION_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Adtraction live API', () => {
	it('fetches partner markets', async () => {
		const client = createCorsair({ plugins: [adtraction({ key })] });
		expect(await client.adtraction.api.markets.list({})).toEqual(
			expect.any(Array),
		);
	});
});
