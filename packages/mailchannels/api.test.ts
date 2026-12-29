import { smoke } from './smoke';

const key = process.env.MAILCHANNELS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MailChannels live test. Set MAILCHANNELS_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('MailChannels live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing MailChannels test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
