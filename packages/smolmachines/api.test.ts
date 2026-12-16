import { smoke } from './smoke';

const key = process.env.SMOLMACHINES_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping SmolMachines live test. Set SMOLMACHINES_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('SmolMachines live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing SmolMachines test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
