import { smoke } from './smoke';

const key = process.env.MSG91_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MSG91 live test. Set MSG91_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('MSG91 live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing MSG91 test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
