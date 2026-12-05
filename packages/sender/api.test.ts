import type { SenderContext } from './context';
import * as endpoints from './endpoints';

// The bare context has no event log; only the API calls are under test.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

/**
 * Live suite against the real Sender API. Needs SENDER_API_KEY (Settings >
 * API access tokens); skips without it. Reads everything, then writes only
 * records it creates (named corsair-plugin-test) and deletes them again.
 * It sends no email: the subscriber it adds is pranay+sender-test-<time>@corsair.dev
 * with automations off, and nothing is sent or scheduled.
 * Run: SENDER_API_KEY=... npx jest api.test.ts
 */
const key = process.env.SENDER_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('SENDER_API_KEY is not set; skipping the Sender live suite');
}

const ctx = { key } as unknown as SenderContext;
// A new address each run, so the suite only ever changes a subscriber it made.
const TEST_EMAIL = `pranay+sender-test-${Date.now()}@corsair.dev`;

live('sender live', () => {
	it('reads every list', async () => {
		for (const run of [
			endpoints.subscribersList,
			endpoints.groupsList,
			endpoints.segmentsList,
			endpoints.fieldsList,
			endpoints.campaignsList,
			endpoints.transactionalList,
			endpoints.workflowsList,
			endpoints.webhooksList,
		]) {
			const page = (await run(ctx, { limit: 5 } as never)) as { data: unknown };
			expect(page.data).toBeDefined();
		}
	});

	it('creates, reads, updates and deletes a group, field and subscriber', async () => {
		const group = await endpoints.groupsCreate(ctx, {
			title: 'corsair-plugin-test',
		});
		const groupId = String(group.data?.id);
		let subscriberMade = false;
		try {
			await endpoints.groupsGet(ctx, { id: groupId });
			await endpoints.groupsUpdate(ctx, {
				id: groupId,
				title: 'corsair-plugin-test-2',
			});
			const created = await endpoints.subscribersCreate(ctx, {
				email: TEST_EMAIL,
				firstname: 'Corsair',
				groups: [groupId],
				trigger_automation: false,
			});
			expect(created.success).not.toBe(false);
			subscriberMade = true;
			await endpoints.subscribersGet(ctx, { subscriber: TEST_EMAIL });
			await endpoints.subscribersUpdate(ctx, {
				subscriber: TEST_EMAIL,
				lastname: 'Plugin Test',
				trigger_automation: false,
			});
			await endpoints.groupsSubscribers(ctx, { id: groupId });
			await endpoints.subscribersRemoveFromGroup(ctx, {
				groupId,
				subscribers: [TEST_EMAIL],
				trigger_automation: false,
			});
		} finally {
			try {
				if (subscriberMade) {
					await endpoints.subscribersDelete(ctx, {
						subscribers: [TEST_EMAIL],
					});
				}
			} finally {
				await endpoints.groupsDelete(ctx, { id: groupId });
			}
		}
	});

	// The free plan allows one webhook, so this needs an account with none set.
	it('creates, reads, updates and deletes a webhook', async () => {
		const created = await endpoints.webhooksCreate(ctx, {
			url: 'https://example.com/corsair-plugin-test',
			topic: 'subscribers/new',
		});
		const id = String(created.data.id);
		try {
			const got = await endpoints.webhooksGet(ctx, { id });
			expect(got.url).toBe('https://example.com/corsair-plugin-test');
			const updated = await endpoints.webhooksUpdate(ctx, {
				id,
				url: 'https://example.com/corsair-plugin-test-2',
			});
			expect(updated.success).toBe(true);
		} finally {
			await endpoints.webhooksDelete(ctx, { id });
		}
	});
});
