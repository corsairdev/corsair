import { smoke } from './smoke';

const key = process.env.TOMORROWIO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping TomorrowIO live test. Set TOMORROWIO_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('TomorrowIO live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing TomorrowIO test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
