import { smoke } from './smoke';

const key = process.env.MAILJET_API_KEY;
const secret = process.env.MAILJET_API_SECRET;
if (!key || !secret)
	process.stderr.write(
		'Skipping Mailjet live test. Set MAILJET_API_KEY and MAILJET_API_SECRET to enable it.\n',
	);
(key && secret ? describe : describe.skip)('Mailjet live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !secret) throw new Error('Missing Mailjet test key');
		expect(await smoke(key, secret)).toBeDefined();
	}, 65000);
});
