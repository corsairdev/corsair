import { smoke } from './smoke';

const key = process.env.OPTIMOROUTE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping OptimoRoute live test. Set OPTIMOROUTE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('OptimoRoute live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing OptimoRoute test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
