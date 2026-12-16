import { smoke } from './smoke';

const key = process.env.NATIONALPARKS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping NationalParks live test. Set NATIONALPARKS_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('NationalParks live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing NationalParks test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
