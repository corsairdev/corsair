import { smoke } from './smoke';

const key = process.env.USERSTACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Userstack live test. Set USERSTACK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Userstack live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Userstack test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
