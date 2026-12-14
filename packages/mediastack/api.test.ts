import { smoke } from './smoke';

const key = process.env.MEDIASTACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Mediastack live test. Set MEDIASTACK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Mediastack live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Mediastack test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
