import { smoke } from './smoke';

const key = process.env.POSITIONSTACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Positionstack live test. Set POSITIONSTACK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Positionstack live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Positionstack test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
