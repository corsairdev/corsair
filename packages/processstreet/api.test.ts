import { smoke } from './smoke';

const key = process.env.PROCESSSTREET_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping ProcessStreet live test. Set PROCESSSTREET_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('ProcessStreet live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing ProcessStreet test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
