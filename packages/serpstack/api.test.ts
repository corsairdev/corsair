import { smoke } from './smoke';

const key = process.env.SERPSTACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Serpstack live test. Set SERPSTACK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Serpstack live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Serpstack test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
