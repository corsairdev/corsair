import { smoke } from './smoke';

const key = process.env.DIDIT_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Didit live test. Set DIDIT_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Didit live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Didit test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
