import { smoke } from './smoke';

const key = process.env.REDIRECTPIZZA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping RedirectPizza live test. Set REDIRECTPIZZA_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('RedirectPizza live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing RedirectPizza test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
