import { smoke } from './smoke';

const key = process.env.PLIVO_API_KEY;
const secret = process.env.PLIVO_API_SECRET;
if (!key || !secret)
	process.stderr.write(
		'Skipping Plivo live test. Set PLIVO_API_KEY and PLIVO_API_SECRET to enable it.\n',
	);
(key && secret ? describe : describe.skip)('Plivo live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !secret) throw new Error('Missing Plivo test key');
		expect(await smoke(key, secret)).toBeDefined();
	}, 65000);
});
