import { smoke } from './smoke';

const key = process.env.ITERABLE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Iterable live test. Set ITERABLE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Iterable live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Iterable test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
