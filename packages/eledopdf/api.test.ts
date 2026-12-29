import { smoke } from './smoke';

const key = process.env.ELEDOPDF_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Eledo live test. Set ELEDOPDF_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Eledo live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Eledo test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
