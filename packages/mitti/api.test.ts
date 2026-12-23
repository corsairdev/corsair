import { smoke } from './smoke';

const key = process.env.MITTI_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Mitti live test. Set MITTI_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Mitti live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Mitti test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
