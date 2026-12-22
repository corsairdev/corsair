import { smoke } from './smoke';

const key = process.env.PHOTOROOM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Photoroom live test. Set PHOTOROOM_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Photoroom live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Photoroom test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
