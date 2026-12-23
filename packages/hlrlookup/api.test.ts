import { smoke } from './smoke';

const secret = process.env.HLRLOOKUP_API_SECRET;
const key = process.env.HLRLOOKUP_API_KEY;
if (!key || !secret)
	process.stderr.write(
		'Skipping HLRLookup live test. Set HLRLOOKUP_API_KEY and HLRLOOKUP_API_SECRET to enable it.\n',
	);
(key && secret ? describe : describe.skip)('HLRLookup live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !secret) throw new Error('Missing HLRLookup test key');
		expect(await smoke(key, secret)).toBeDefined();
	}, 65000);
});
