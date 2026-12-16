import { smoke } from './smoke';

const key = process.env.MEILISEARCH_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Meilisearch live test. Set MEILISEARCH_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Meilisearch live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Meilisearch test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
