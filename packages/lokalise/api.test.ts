import type { LokaliseContext } from './index';
import { createLokaliseOperation } from './index';

const key = process.env.LOKALISE_API_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Lokalise live test. Set LOKALISE_API_TOKEN.\n',
	);
(key ? describe : describe.skip)('Lokalise REST API', () => {
	it('lists a page of accessible projects', async () => {
		const result = await createLokaliseOperation('projects.list')(
			{
				key,
				options: {},
				$getAccountId: async () => 'test-account',
			} as LokaliseContext,
			{ limit: 1 },
		);
		expect(result?.projects).toBeInstanceOf(Array);
	});
});
