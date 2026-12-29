import { smoke } from './smoke';

const key = process.env.IPSTACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping IPstack live test. Set IPSTACK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('IPstack live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing IPstack test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
