import { smoke } from './smoke';

const key = process.env.OHDEAR_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping OhDear live test. Set OHDEAR_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('OhDear live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing OhDear test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
