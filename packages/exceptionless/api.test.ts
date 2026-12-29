import { smoke } from './smoke';

const key = process.env.EXCEPTIONLESS_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Exceptionless live test. Set EXCEPTIONLESS_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Exceptionless live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Exceptionless test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
