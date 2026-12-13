import { smoke } from './smoke';

const key = process.env.STATUSPAL_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping StatusPal live test. Set STATUSPAL_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('StatusPal live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing StatusPal test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
