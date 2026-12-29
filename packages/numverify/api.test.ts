import { smoke } from './smoke';

const key = process.env.NUMVERIFY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Numverify live test. Set NUMVERIFY_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Numverify live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Numverify test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
