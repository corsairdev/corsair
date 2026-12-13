import { smoke } from './smoke';

const key = process.env.CURRENCYLAYER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Currencylayer live test. Set CURRENCYLAYER_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Currencylayer live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Currencylayer test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
