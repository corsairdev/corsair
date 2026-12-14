import { smoke } from './smoke';

const key = process.env.MIRU_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Miru live test. Set MIRU_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Miru live API', () => {
	// Allow four 30-second attempts, up to 30 seconds of total retry delays and fixture setup.
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Miru test key');
		expect(await smoke(key)).toBeDefined();
	}, 180000);
});
