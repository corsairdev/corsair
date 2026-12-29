import { smoke } from './smoke';

const key = process.env.RINGOVER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Ringover live test. Set RINGOVER_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Ringover live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Ringover test key');
		expect(await smoke(key)).toBeDefined();
	}, 155000);
});
