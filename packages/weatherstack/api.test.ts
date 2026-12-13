import { smoke } from './smoke';

const key = process.env.WEATHERSTACK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Weatherstack live test. Set WEATHERSTACK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Weatherstack live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Weatherstack test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
