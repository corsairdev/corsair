import { smoke } from './smoke';

const key = process.env.TYPECAST_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Typecast live test. Set TYPECAST_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Typecast live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Typecast test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
