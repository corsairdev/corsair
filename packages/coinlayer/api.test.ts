import { smoke } from './smoke';

const key = process.env.COINLAYER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Coinlayer live test. Set COINLAYER_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Coinlayer live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Coinlayer test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
