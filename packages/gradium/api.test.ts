import { smoke } from './smoke';

const key = process.env.GRADIUM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Gradium live test. Set GRADIUM_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Gradium live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Gradium test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
