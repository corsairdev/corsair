import { smoke } from './smoke';

const key = process.env.LANDBOT_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Landbot live test. Set LANDBOT_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Landbot live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Landbot test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
