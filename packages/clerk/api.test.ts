import { smoke } from './smoke';

const key = process.env.CLERK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Clerk live test. Set CLERK_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Clerk live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Clerk test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
