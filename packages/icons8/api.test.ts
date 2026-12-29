import { smoke } from './smoke';

const key = process.env.ICONS8_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Icons8 live test. Set ICONS8_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Icons8 live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Icons8 test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
