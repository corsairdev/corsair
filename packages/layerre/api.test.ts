import { smoke } from './smoke';

const key = process.env.LAYERRE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Layerre live test. Set LAYERRE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Layerre live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Layerre test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
