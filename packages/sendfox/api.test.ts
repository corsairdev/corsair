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
 * The write test also needs SENDFOX_TEST_LIST_ID (a list kept for tests) and
 * adds Corsair's test address (pranay+sendfox-test@corsair.dev) to it; SendFox
 * may email that address a list confirmation.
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

	// Writes only to a list named for the test (SENDFOX_TEST_LIST_ID), so it
	// never adds anyone to a real list or starts a list-triggered automation.
	const listId = Number(process.env.SENDFOX_TEST_LIST_ID);
	(listId ? it : it.skip)(
		'adds the test contact to the test list',
		async () => {
			const list = await endpoints.listsGet(ctx, { id: listId });
			expect(list.id).toBe(listId);
			const contact = await endpoints.contactsCreate(ctx, {
				email: 'pranay+sendfox-test@corsair.dev',
				first_name: 'Corsair',
				lists: [listId],
			});
			expect(contact.email).toBe('pranay+sendfox-test@corsair.dev');
		},
	);
});
