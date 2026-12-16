import { smoke } from './smoke';

const key = process.env.SEATABLE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping SeaTable live test. Set SEATABLE_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('SeaTable live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing SeaTable test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
