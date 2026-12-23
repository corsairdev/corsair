import { smoke } from './smoke';

const key = process.env.MYEMAILVERIFIER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MyEmailVerifier live test. Set MYEMAILVERIFIER_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('MyEmailVerifier live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing MyEmailVerifier test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
