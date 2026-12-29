// Live Outreach API v2 reads. Needs OUTREACH_ACCESS_TOKEN (an OAuth access token from an
// Outreach app with the users.read and prospects.read scopes; it lasts 2 hours); skips with a
// warning without it.
import { createOutreachOperation } from './endpoints';
import type { OutreachContext } from './index';

const token = process.env.OUTREACH_ACCESS_TOKEN;

if (!token) {
	process.stderr.write(
		'Skipping live Outreach integration test. Set OUTREACH_ACCESS_TOKEN.\n',
	);
}

function context(): OutreachContext {
	return {
		key: token as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OutreachContext;
}

(token ? it : it.skip)(
	'reads one page of users and prospects',
	async () => {
		const users = await createOutreachOperation('users.list')(context(), {
			pageSize: 1,
		});
		expect(Array.isArray(users.data)).toBe(true);
		const prospects = await createOutreachOperation('prospects.list')(
			context(),
			{ pageSize: 1, count: false },
		);
		expect(Array.isArray(prospects.data)).toBe(true);
	},
	30_000,
);
