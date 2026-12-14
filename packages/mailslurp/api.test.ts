import { smoke } from './smoke';

const key = process.env.MAILSLURP_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MailSlurp live test. Set MAILSLURP_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('MailSlurp live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing MailSlurp test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
