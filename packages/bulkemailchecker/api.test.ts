import { smoke } from './smoke';

const key = process.env.BULKEMAILCHECKER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping BulkEmailChecker live test. Set BULKEMAILCHECKER_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('BulkEmailChecker live API', () => {
	it('verifies an address through a temporary stored account', async () => {
		if (!key) throw new Error('Missing BulkEmailChecker test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
