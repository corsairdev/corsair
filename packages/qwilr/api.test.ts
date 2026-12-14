import { smoke } from './smoke.js';

const key = process.env.QWILR_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Qwilr live test. Set QWILR_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Qwilr live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Qwilr test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
