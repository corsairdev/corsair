import { smoke } from './smoke';

const key = process.env.CLIMATIQ_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Climatiq live test. Set CLIMATIQ_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Climatiq live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Climatiq test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
