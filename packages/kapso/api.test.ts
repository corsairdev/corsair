import { smoke } from './smoke';

const key = process.env.KAPSO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Kapso live test. Set KAPSO_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Kapso live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Kapso test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
