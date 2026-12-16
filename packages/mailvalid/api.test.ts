import { smoke } from './smoke';

const key = process.env.MAILVALID_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MailValid live test. Set MAILVALID_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('MailValid live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing MailValid test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
