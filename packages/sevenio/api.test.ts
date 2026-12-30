import { smoke } from './smoke';

const key = process.env.SEVENIO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping SevenIo live test. Set SEVENIO_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('SevenIo live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing SevenIo test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
