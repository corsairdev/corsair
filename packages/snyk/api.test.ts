import type { SnykContext } from './index';
import { createSnykOperation } from './index';

// Live reads against Snyk's API (an Enterprise plan token). SNYK_REGION picks
// the host (SNYK-US-01 when unset).
const apiKey = process.env.SNYK_API_KEY;

if (!apiKey) {
	process.stderr.write('Skipping Snyk live test. Set SNYK_API_KEY.\n');
}

(apiKey ? describe : describe.skip)('Snyk live API', () => {
	const ctx = () =>
		({
			key: apiKey,
			options: { region: process.env.SNYK_REGION },
			$getAccountId: async () => 'test-account',
		}) as SnykContext;

	it('reads the token owner and their organizations', async () => {
		const self = await createSnykOperation('self.get')(ctx(), {});
		expect(self.data).toHaveProperty('id');
		const orgs = await createSnykOperation('orgs.list')(ctx(), { limit: 10 });
		expect(Array.isArray(orgs.data)).toBe(true);
	});

	it("lists the first organization's projects and webhooks", async () => {
		const orgs = await createSnykOperation('orgs.list')(ctx(), { limit: 1 });
		const org = orgs.data?.[0];
		if (!org?.id) return;
		const projects = await createSnykOperation('projects.list')(ctx(), {
			org_id: org.id,
			limit: 10,
		});
		expect(Array.isArray(projects.data)).toBe(true);
		const webhooks = await createSnykOperation('webhooks.list')(ctx(), {
			orgId: org.id,
		});
		expect(Array.isArray(webhooks.results)).toBe(true);
	});
});
