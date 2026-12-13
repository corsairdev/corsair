import { smoke } from './smoke';

const key = process.env.PREDICTHQ_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping PredictHQ live test. Set PREDICTHQ_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('PredictHQ live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing PredictHQ test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
