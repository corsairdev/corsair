import { smoke } from './smoke';

const key = process.env.ACTIVEPIECES_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Activepieces live test. Set ACTIVEPIECES_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Activepieces live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Activepieces test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
