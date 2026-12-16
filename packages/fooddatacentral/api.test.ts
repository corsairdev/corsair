import { smoke } from './smoke';

const key = process.env.FOODDATACENTRAL_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping FoodDataCentral live test. Set FOODDATACENTRAL_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('FoodDataCentral live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing FoodDataCentral test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
