import { smoke } from './smoke';

const key = process.env.SENDPULSE_API_KEY;
const secret = process.env.SENDPULSE_API_SECRET;
if (!key || !secret)
	process.stderr.write(
		'Skipping SendPulse live test. Set SENDPULSE_API_KEY and SENDPULSE_API_SECRET to enable it.\n',
	);
(key && secret ? describe : describe.skip)('SendPulse live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !secret) throw new Error('Missing SendPulse test key');
		expect(await smoke(key, secret)).toBeDefined();
	}, 65000);
});
