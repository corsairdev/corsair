import { createAuth0TokenResolver } from './auth';
import type { Auth0Context } from './index';
import { createAuth0Operation } from './index';

const instanceUrl = process.env.AUTH0_TENANT_URL;
const clientId = process.env.AUTH0_CLIENT_ID;
const clientSecret = process.env.AUTH0_CLIENT_SECRET;
const key = process.env.AUTH0_MANAGEMENT_TOKEN;
const live = Boolean(instanceUrl && (key || (clientId && clientSecret)));

if (!live) {
	process.stderr.write(
		'Skipping Auth0 live test. Set AUTH0_TENANT_URL and client credentials.\n',
	);
}

(live ? describe : describe.skip)('Auth0 Management API', () => {
	it('reads one page of users with the read:users scope', async () => {
		const listUsers = createAuth0Operation('users.list');
		const token = await createAuth0TokenResolver()('default', {
			instanceUrl,
			clientId,
			clientSecret,
			key,
		});
		const page = await listUsers(
			{ key: token, options: { instanceUrl } } as Auth0Context,
			{ page: 0, per_page: 1 },
		);
		expect(Array.isArray(page)).toBe(true);
	});
});
