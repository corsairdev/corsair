import { smoke } from './smoke';

const key = process.env.GROWTHBOOK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping GrowthBook live test. Set GROWTHBOOK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('GrowthBook live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing GrowthBook test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
