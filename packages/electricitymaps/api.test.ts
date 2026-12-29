import { smoke } from './smoke';

const key = process.env.ELECTRICITYMAPS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping ElectricityMaps live test. Set ELECTRICITYMAPS_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('ElectricityMaps live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing ElectricityMaps test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
