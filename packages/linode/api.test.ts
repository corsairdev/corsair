import { createCorsair } from 'corsair/core';
import { linode } from './index';

const key = process.env.LINODE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Linode live tests. Set LINODE_API_KEY to enable them.\n',
	);
(key ? describe : describe.skip)('Akamai Cloud live API', () => {
	it('returns instance inventory', async () => {
		const corsair = createCorsair({ plugins: [linode({ key })] });
		expect(
			await corsair.linode.api.instances.list({ page: 1, page_size: 25 }),
		).toMatchObject({ data: expect.any(Array) });
	});
});
