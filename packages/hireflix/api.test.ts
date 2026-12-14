import { smoke } from './smoke';

const key = process.env.HIREFLIX_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Hireflix live test. Set HIREFLIX_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Hireflix live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Hireflix test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
