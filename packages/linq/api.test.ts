import { smoke } from './smoke';

const key = process.env.LINQ_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Linq live test. Set LINQ_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Linq live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Linq test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
