import { smoke } from './smoke';

const key = process.env.AUDD_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping AudD live test. Set AUDD_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('AudD live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing AudD test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
