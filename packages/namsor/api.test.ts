import { smoke } from './smoke';

const key = process.env.NAMSOR_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Namsor live test. Set NAMSOR_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Namsor live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Namsor test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
