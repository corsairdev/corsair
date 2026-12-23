import { smoke } from './smoke';

const key = process.env.SCREENSHOTBASE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Screenshotbase live test. Set SCREENSHOTBASE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Screenshotbase live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Screenshotbase test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
