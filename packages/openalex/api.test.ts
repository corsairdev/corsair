import { smoke } from './smoke';

const key = process.env.OPENALEX_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping OpenAlex live test. Set OPENALEX_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('OpenAlex live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing OpenAlex test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
