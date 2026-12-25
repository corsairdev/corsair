import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { learnworlds } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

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
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(result.response)).not.toContain('private@example.org');
});
// The 17 example deliveries on LearnWorlds' webhook page, unedited.
const examples: { type: string; school_id: string }[] = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
);
const expected: Record<string, [string, Record<string, string>]> = {
	userUpdated: ['users.updated', { userId: '6130afb278d2c94eeb228d12' }],
	productBought: [
		'products.purchased',
		{
			userId: '618e6db9cfb2226fe229d927',
			paymentId: '61963baafbbd1d36c777b493',
			productId: 'webex',
			productType: 'course',
		},
	],
	enrolledFreeCourse: [
		'courses.enrolledFree',
		{ userId: '618e6db9cfb2226fe229d927', courseId: 'sample-course' },
	],
	leadCreated: ['leads.created', {}],
	awardedCertificate: [
		'certificates.awarded',
		{
			userId: '618e6db9cfb2226fe229d927',
			certificateId: '619600bfec57735ec64a6b39',
		},
	],
	courseCompleted: [
		'courses.completed',
		{ userId: '618a740f8d07051ab200e5f4', courseId: 'sample-course' },
	],
	learningProgramCompleted: [
		'programs.completed',
		{
			userId: '618a740f8d07051ab200e5f4',
			programId: 'learning-program-sample',
		},
	],
	subscriptionPaymentPlanBought: [
		'subscriptions.purchased',
		{
			userId: '618133ab0d754108b05bad07',
			paymentId: '61a4c94a669ab1013137de4c',
			productId: 'subscription-1',
			productType: 'subscription',
		},
	],
	subscriptionPaymentPlanCanceled: [
		'subscriptions.canceled',
		{
			userId: '618133ab0d754108b05bad07',
			productId: '61813d4f0d754108b05bad1a',
		},
	],
	subscriptionTrialStarted: [
		'subscriptions.trialStarted',
		{ userId: '618133ab0d754108b05bad07', subscriptionId: 'test' },
	],
	subscriptionTrialWillEnd: [
		'subscriptions.trialEnding',
		{
			userId: '61a890d07348c573f04a8126',
			subscriptionId: 'chrys-adope-trial',
		},
	],
	previewedFree: [
		'courses.previewed',
		{
			userId: '618e2a13b1085d69803d4804',
			courseId: '10-secrets-of-sleep-walking',
		},
	],
	subscriptionUpdated: [
		'subscriptions.updated',
		{
			userId: '61a890d07348c573f04a8126',
			planId: 'chrys-adope-trial',
			newPlanId: 'chrys-sub-new',
		},
	],
	userUnenrolledFromProduct: [
		'users.unenrolled',
		{ userId: '61653fd30711fe28fb773fc2', productId: 'bundle-new' },
	],
	userTagAdded: ['users.tagAdded', { userId: '549d7ee2e4b4c8b511000000' }],
	userTagDeleted: ['users.tagRemoved', { userId: '549d7ee2e4b4c8b511000000' }],
	paymentCreated: [
		'payments.created',
		{
			userId: '618e6db9cfb2226fe229d927',
			paymentId: '61963baafbbd1d36c777b493',
			productId: 'webex',
		},
	],
};
it.each(examples)('delivers the published $type example', async (event) => {
	const [path, ids] = expected[event.type]!;
	const [group, action] = path.split('.');
	const after = jest.fn();
	const before = jest.fn(async (ctx, args) => ({ ctx, args }));
	const app = createCorsair({
		plugins: [
			learnworlds({
				webhookSecret: secret,
				webhookHooks: { [group!]: { [action!]: { before, after } } },
			}),
		],
	});
	const headers = { 'Learnworlds-Webhook-Signature': 'v1=' + secret };
	const rawBody = JSON.stringify(event);
	const req = { headers, rawBody, query: {}, url: 'https://example.org' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(contract.eventName(req)).toBe(path);
	const { response } = await processWebhook(app, headers, rawBody);
	expect(response).toMatchObject({ success: true });
	const { data } = after.mock.calls[0]![1];
	expect(data).toMatchObject({ schoolId: event.school_id, ...ids });
	expect(JSON.stringify(data)).not.toContain('@');
	// The published payload schema describes what a before hook receives.
	const { payload } = before.mock.calls[0]![1];
	expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
	expect(payload).toMatchObject({ kind: event.type, ...ids });
});
it('covers every published example', () =>
	expect(examples.map((e) => e.type).sort()).toEqual(
		Object.keys(expected).sort(),
	));
