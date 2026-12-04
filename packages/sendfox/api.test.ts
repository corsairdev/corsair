import type { SendfoxContext } from './context';
import * as endpoints from './endpoints';

// The bare context has no event log; only the API calls are under test.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

/**
 * Live suite against the real SendFox API with the routes a Free plan can
 * call. Needs SENDFOX_API_KEY (Settings > API tokens); skips without it.
 * Writes only a contact at Corsair's test address (pranay+sendfox-test@corsair.dev)
 * on the account's first list; SendFox may email it a list confirmation.
 * Run: SENDFOX_API_KEY=... npx jest api.test.ts
 */
const key = process.env.SENDFOX_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('SENDFOX_API_KEY is not set; skipping the SendFox live suite');
}

const ctx = { key } as unknown as SendfoxContext;

live('sendfox live', () => {
	it('reads the account, lists and campaigns', async () => {
		const me = await endpoints.accountMe(ctx, {});
		expect(me.id).toBeDefined();
		const lists = await endpoints.listsList(ctx, {});
		expect(Array.isArray(lists.data)).toBe(true);
		const campaigns = await endpoints.campaignsList(ctx, {});
		expect(Array.isArray(campaigns.data)).toBe(true);
	});

	it('adds the test contact to the first list', async () => {
		// The Free plan cannot create lists (402); a new account has one.
		const lists = await endpoints.listsList(ctx, {});
		const list = lists.data?.[0];
		expect(list?.id).toBeDefined();
		const contact = await endpoints.contactsCreate(ctx, {
			email: 'pranay+sendfox-test@corsair.dev',
			first_name: 'Corsair',
			lists: [Number(list?.id)],
		});
		expect(contact.email).toBe('pranay+sendfox-test@corsair.dev');
	});
});
