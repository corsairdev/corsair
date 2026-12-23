import type { CrowdinContext } from './index';
import { createCrowdinOperation } from './index';

const key = process.env.CROWDIN_API_TOKEN;
const organization = process.env.CROWDIN_ORGANIZATION;
if (!key)
	process.stderr.write('Skipping Crowdin live test. Set CROWDIN_API_TOKEN.\n');
(key ? describe : describe.skip)('Crowdin REST API', () => {
	it('lists one page of projects', async () => {
		const result = await createCrowdinOperation('projects.list')(
			{
				key,
				options: { organization },
				$getAccountId: async () => 'test-account',
			} as CrowdinContext,
			{ limit: 1 },
		);
		expect(result?.data).toBeInstanceOf(Array);
	});
});
