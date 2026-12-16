import { smoke } from './smoke';

const key = process.env.FRED_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping FRED live test. Set FRED_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('FRED live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing FRED test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
