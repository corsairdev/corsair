import { smoke } from './smoke';

const key = process.env.DATA247_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Data247 live test. Set DATA247_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Data247 live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Data247 test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
