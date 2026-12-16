import { smoke } from './smoke';

const key = process.env.BIKAAI_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping BikaAI live test. Set BIKAAI_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('BikaAI live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing BikaAI test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
