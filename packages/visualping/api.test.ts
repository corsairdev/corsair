import { smoke } from './smoke';

const key = process.env.VISUALPING_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Visualping live test. Set VISUALPING_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Visualping live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Visualping test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
