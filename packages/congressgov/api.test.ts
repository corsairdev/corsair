import { smoke } from './smoke';

const key = process.env.CONGRESSGOV_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping CongressGov live test. Set CONGRESSGOV_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('CongressGov live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing CongressGov test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
