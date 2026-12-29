import { smoke } from './smoke';

const key = process.env.QUICKBASE_API_KEY;
const subdomain = process.env.QUICKBASE_SUBDOMAIN;
const appId = process.env.QUICKBASE_APP_ID;
const enabled = key && subdomain && appId;
if (!enabled)
	process.stderr.write(
		'Skipping Quickbase live test. Set QUICKBASE_API_KEY and QUICKBASE_SUBDOMAIN and QUICKBASE_APP_ID to enable it.\n',
	);
(enabled ? describe : describe.skip)('Quickbase live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!enabled) throw new Error('Missing Quickbase test key');
		expect(await smoke(key!, subdomain!, appId!)).toBeDefined();
	}, 65000);
});
