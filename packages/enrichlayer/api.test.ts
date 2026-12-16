import { createCorsair } from 'corsair/core';
import { enrichlayer } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ENRICHLAYER_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Enrich Layer live tests: set CORSAIR_PLUGIN_LIVE=1 and ENRICHLAYER_API_KEY\n',
	);

(key ? describe : describe.skip)('Enrich Layer live API', () => {
	it('returns the team’s current credit balance', async () => {
		const { api } = createCorsair({
			plugins: [enrichlayer({ key })],
		}).enrichlayer;
		const result = await api.credits.get({});
		expect(result.credit_balance).toEqual(expect.any(Number));
	});
});
