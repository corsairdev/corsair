import { smoke } from './smoke';

const key = process.env.MAILDROPPA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Maildroppa live test. Set MAILDROPPA_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Maildroppa live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Maildroppa test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
