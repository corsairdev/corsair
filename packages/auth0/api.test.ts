import type { Auth0Context } from './index';
import { createAuth0Operation } from './index';

const key = process.env.AUTH0_MANAGEMENT_TOKEN;
const instanceUrl = process.env.AUTH0_TENANT_URL;
const live = Boolean(key && instanceUrl);

if (!live) {
	console.warn(
		'Skipping Auth0 live test. Set AUTH0_MANAGEMENT_TOKEN and AUTH0_TENANT_URL.',
	);
}

(live ? describe : describe.skip)('Auth0 Management API', () => {
	it('reads one page of users with the read:users scope', async () => {
		const listUsers = createAuth0Operation('users.list');
		const page = await listUsers(
			{ key, options: { instanceUrl } } as Auth0Context,
			{ page: 0, per_page: 1 },
		);
		expect(Array.isArray(page)).toBe(true);
	});
});
