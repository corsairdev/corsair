import { smoke } from './smoke';

const key = process.env.ASSEMBLED_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Assembled live test. Set ASSEMBLED_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Assembled live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Assembled test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
