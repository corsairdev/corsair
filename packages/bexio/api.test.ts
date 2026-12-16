import { smoke } from './smoke';

const key = process.env.BEXIO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Bexio live test. Set BEXIO_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Bexio live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Bexio test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
