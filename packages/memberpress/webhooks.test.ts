import { randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { memberpress } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			memberpress({
				webhookSecret: secret,
				webhookHooks: { transactions: { completed: { after } } },
			}),
		],
	});

	// Body and header as MpdtWebhooksCtrl sends them.
	const rawBody = JSON.stringify({
		event: 'transaction-completed',
		type: 'transaction',
		data: {
			id: '7',
			status: 'complete',
			member: { id: 123, email: 'private@example.org', password: 'hash' },
			membership: { id: 456 },
			subscription: '0',
		},
	});
	const headers = { 'MEMBERPRESS-WEBHOOK-KEY': secret };
	const expected = {
		transactionId: '7',
		memberId: 123,
		membershipId: 456,
		status: 'complete',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('transactions.completed');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});

it('routes all 44 events by name', () => {
	const names: Record<string, string> = {
		'transaction-completed': 'transactions.completed',
		'member-added': 'members.added',
		'member-signup-completed': 'members.signupCompleted',
		'member-account-updated': 'members.accountUpdated',
		'member-deleted': 'members.deleted',
		login: 'members.loggedIn',
		'subscription-created': 'subscriptions.created',
		'subscription-paused': 'subscriptions.paused',
		'subscription-resumed': 'subscriptions.resumed',
		'subscription-stopped': 'subscriptions.stopped',
		'subscription-upgraded': 'subscriptions.upgraded',
		'subscription-downgraded': 'subscriptions.downgraded',
		'subscription-upgraded-to-one-time': 'subscriptions.upgradedToOneTime',
		'subscription-upgraded-to-recurring': 'subscriptions.upgradedToRecurring',
		'subscription-downgraded-to-one-time': 'subscriptions.downgradedToOneTime',
		'subscription-downgraded-to-recurring':
			'subscriptions.downgradedToRecurring',
		'subscription-expired': 'subscriptions.expired',
		'transaction-refunded': 'transactions.refunded',
		'transaction-failed': 'transactions.failed',
		'transaction-expired': 'transactions.expired',
		'offline-payment-pending': 'offlinePayments.pending',
		'offline-payment-complete': 'offlinePayments.complete',
		'offline-payment-refunded': 'offlinePayments.refunded',
		'recurring-transaction-completed': 'recurringTransactions.completed',
		'renewal-transaction-completed': 'renewals.completed',
		'recurring-transaction-failed': 'recurringTransactions.failed',
		'recurring-transaction-expired': 'recurringTransactions.expired',
		'non-recurring-transaction-completed': 'oneTimeTransactions.completed',
		'non-recurring-transaction-expired': 'oneTimeTransactions.expired',
		'after-member-signup-reminder': 'reminders.afterMemberSignup',
		'after-signup-abandoned-reminder': 'reminders.afterSignupAbandoned',
		'before-sub-expires-reminder': 'reminders.beforeSubExpires',
		'after-sub-expires-reminder': 'reminders.afterSubExpires',
		'before-sub-renews-reminder': 'reminders.beforeSubRenews',
		'after-cc-expires-reminder': 'reminders.afterCcExpires',
		'before-cc-expires-reminder': 'reminders.beforeCcExpires',
		'before-sub-trial-ends': 'reminders.beforeSubTrialEnds',
		'sub-account-added': 'subAccounts.added',
		'sub-account-removed': 'subAccounts.removed',
		'mpca-course-started': 'courses.started',
		'mpca-course-completed': 'courses.completed',
		'mpca-lesson-started': 'lessons.started',
		'mpca-lesson-completed': 'lessons.completed',
		'mpca-quiz-attempt-completed': 'quizzes.attemptCompleted',
	};
	expect(Object.keys(names)).toHaveLength(44);
	for (const [event, path] of Object.entries(names))
		expect(
			contract.eventName({
				headers: {},
				rawBody: JSON.stringify({ event, type: 'member', data: { id: 1 } }),
				query: {},
				url: 'https://example.org',
			}),
		).toBe(path);
});
it('never passes on the password hash or email in a member event', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			memberpress({
				webhookSecret: secret,
				webhookHooks: { members: { accountUpdated: { after } } },
			}),
		],
	});
	await processWebhook(
		app,
		{ 'memberpress-webhook-key': secret },
		JSON.stringify({
			event: 'member-account-updated',
			type: 'member',
			data: { id: 123, email: 'private@example.org', password: '$P$Bhash' },
		}),
	);
	expect(after.mock.calls[0]![1].data).toEqual({
		kind: 'member-account-updated',
		type: 'member',
		memberId: 123,
	});
});
