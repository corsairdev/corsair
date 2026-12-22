import { createOktaOperation } from './endpoints';
import type { OktaContext } from './index';

const { OKTA_ORG_URL, OKTA_API_TOKEN } = process.env;
const enabled = Boolean(OKTA_ORG_URL && OKTA_API_TOKEN);
if (!enabled)
	process.stderr.write(
		'Skipping Okta live suite. Set OKTA_ORG_URL and OKTA_API_TOKEN.\n',
	);
const live = enabled ? describe : describe.skip;
live('Okta Management API', () => {
	it('lists the first page of users', async () => {
		const ctx = {
			key: OKTA_API_TOKEN,
			$getAccountId: async () => 'live-smoke',
			options: { instanceUrl: OKTA_ORG_URL },
		} as OktaContext;
		const result = await createOktaOperation('users.list')(ctx, { limit: 1 });
		expect(Array.isArray(result.items)).toBe(true);
	});
});
