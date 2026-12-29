import { smoke } from './smoke';

const key = process.env.VERIFIEDEMAIL_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping VerifiedEmail live test. Set VERIFIEDEMAIL_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('VerifiedEmail live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing VerifiedEmail test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
