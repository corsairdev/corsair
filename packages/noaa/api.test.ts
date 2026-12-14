import { smoke } from './smoke';

const key = process.env.NOAA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping NOAA live test. Set NOAA_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('NOAA live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing NOAA test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
