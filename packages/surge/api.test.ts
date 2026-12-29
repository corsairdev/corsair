import { smoke } from './smoke';

const key = process.env.SURGE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Surge live test. Set SURGE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Surge live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Surge test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
