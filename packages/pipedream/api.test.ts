import type { PipedreamContext } from './index';
import { createPipedreamOperation } from './index';

// Live reads. Needs a Pipedream workspace OAuth client (workspace settings >
// API > OAuth clients: client ID and secret) and a Connect project id
// (proj_...); the environment is production unless PIPEDREAM_ENVIRONMENT
// says development. A free workspace works.
const clientId = process.env.PIPEDREAM_CLIENT_ID;
const clientSecret = process.env.PIPEDREAM_CLIENT_SECRET;
const project = process.env.PIPEDREAM_PROJECT_ID;
const environment = process.env.PIPEDREAM_ENVIRONMENT || 'production';

const live = Boolean(clientId && clientSecret && project);
if (!live) {
	process.stderr.write(
		'Skipping Pipedream live test. Set PIPEDREAM_CLIENT_ID, PIPEDREAM_CLIENT_SECRET and PIPEDREAM_PROJECT_ID (and PIPEDREAM_ENVIRONMENT=development for a development project).\n',
	);
}

const ctx = () =>
	({
		key: JSON.stringify({ clientId, clientSecret, environment }),
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as PipedreamContext;

(live ? describe : describe.skip)('Pipedream live', () => {
	it('reads the project, its users and an app', async () => {
		const info = await createPipedreamOperation('projects.retrieveInfo')(
			ctx(),
			{
				project_id: String(project),
			},
		);
		expect(info).toBeDefined();
		const users = await createPipedreamOperation('users.list')(ctx(), {
			project_id: String(project),
			limit: 5,
		});
		expect(Array.isArray((users as { data?: unknown }).data)).toBe(true);
		const app = await createPipedreamOperation('apps.retrieve')(ctx(), {
			app_id: 'slack',
		});
		expect(JSON.stringify(app)).toContain('slack');
	});
});
