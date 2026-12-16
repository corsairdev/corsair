import { smoke } from './smoke';

const key = process.env.OPENEXCHANGERATES_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping OpenExchangeRates live test. Set OPENEXCHANGERATES_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('OpenExchangeRates live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing OpenExchangeRates test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
