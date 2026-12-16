import type { CloudsmithContext } from './index';
import { createCloudsmithOperation } from './index';

const apiKey = process.env.CLOUDSMITH_API_KEY;

if (!apiKey) {
	process.stderr.write(
		'Skipping Cloudsmith live test. Set CLOUDSMITH_API_KEY.\n',
	);
}

(apiKey ? describe : describe.skip)('Cloudsmith live API', () => {
	it('reads the signed-in user and lists their repositories', async () => {
		const ctx = {
			key: apiKey,
			options: {},
			$getAccountId: async () => 'test-account',
		} as CloudsmithContext;
		const user = await createCloudsmithOperation('user.get')(ctx, {});
		expect(user).toHaveProperty('authenticated', true);
		const repos = await createCloudsmithOperation('repos.list')(ctx, {});
		expect(Array.isArray(repos)).toBe(true);
	});
});
