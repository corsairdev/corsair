import { smoke } from './smoke';

const key = process.env.DIXA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Dixa live test. Set DIXA_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Dixa live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Dixa test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
