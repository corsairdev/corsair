import { randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { learnworlds } from './index';
import { webhookContract as contract } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			learnworlds({
				webhookSecret: secret,
				webhookHooks: { users: { updated: { after } } },
			}),
		],
	});

	// https://www.learnworlds.dev/docs/api/5cc9374300b99-webhooks
	const rawBody = JSON.stringify({
		version: 2,
		type: 'userUpdated',
		trigger: 'user_updated',
		school_id: 'school',
		data: { user: { id: 'user', email: 'private@example.org' } },
	});
	const headers = { 'Learnworlds-Webhook-Signature': 'v1=' + secret };
	const expected = { userId: 'user', schoolId: 'school' };

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('users.updated');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true, data: expected });
	expect(after).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(result.response)).not.toContain('private@example.org');
});
it('routes every documented delivery type', async () => {
	for (const [type, path] of Object.entries({
		userUpdated: 'users.updated',
		productBought: 'products.purchased',
		enrolledFreeCourse: 'courses.enrolledFree',
		leadCreated: 'leads.created',
		awardedCertificate: 'certificates.awarded',
		courseCompleted: 'courses.completed',
		learningProgramCompleted: 'programs.completed',
		subscriptionPaymentPlanBought: 'subscriptions.purchased',
		subscriptionPaymentPlanCanceled: 'subscriptions.canceled',
		subscriptionTrialStarted: 'subscriptions.trialStarted',
		subscriptionTrialWillEnd: 'subscriptions.trialEnding',
		previewedFree: 'courses.previewed',
		subscriptionUpdated: 'subscriptions.updated',
		userUnenrolledFromProduct: 'users.unenrolled',
		userTagAdded: 'users.tagAdded',
		userTagDeleted: 'users.tagRemoved',
		paymentCreated: 'payments.created',
		userRegistered: 'users.registered',
	})) {
		const req = {
			headers: { 'Learnworlds-Webhook-Signature': 'v1=' + secret },
			rawBody: JSON.stringify({ type, school_id: 'school', data: {} }),
			query: {},
			url: 'https://example.org',
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(path);
	}
});
