import { smoke } from './smoke';

const key = process.env.ZULIP_API_KEY;
const baseUrl = process.env.ZULIP_BASE_URL;
const secret = process.env.ZULIP_API_SECRET;
if (!baseUrl || !key || !secret)
	process.stderr.write(
		'Skipping Zulip live test. Set ZULIP_API_KEY and ZULIP_API_SECRET and ZULIP_BASE_URL to enable it.\n',
	);
(baseUrl && key && secret ? describe : describe.skip)('Zulip live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!baseUrl || !key || !secret) throw new Error('Missing Zulip test key');
		expect(await smoke(key, secret, baseUrl)).toBeDefined();
	}, 65000);
});
