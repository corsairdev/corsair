import type { QuireContext } from './index';
import { createQuireOperation } from './index';

const token = process.env.QUIRE_API_KEY;
if (!token)
	process.stderr.write(
		'Skipping Quire live tests. Set QUIRE_API_KEY to a Quire OAuth access token.\n',
	);

(token ? describe : describe.skip)('Quire live API', () => {
	it('lists authorized organizations', async () => {
		const result = await createQuireOperation('organizations.list')(
			{ key: token } as QuireContext,
			{},
		);
		expect(Array.isArray(result)).toBe(true);
	});
});
