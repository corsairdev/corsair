import type { RawWebhookRequest } from 'corsair/core';
import { taskade } from './index';
import {
	commentCreatedDelivery,
	projectAssignedDelivery,
	projectCreatedDelivery,
	projectJoinedDelivery,
	signDelivery,
	taskAssignedDelivery,
	taskadeTestContext,
	taskDueDelivery,
} from './test-fixtures';
import { taskadeWebhooksNested } from './webhooks';
import { verifyTaskadeWebhookSignature } from './webhooks/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const SECRET = 'whsec_test_secret';
const ctx = taskadeTestContext(SECRET);

const CASES = [
	['tasks.due', taskadeWebhooksNested.tasks.due, taskDueDelivery],
	[
		'tasks.assigned',
		taskadeWebhooksNested.tasks.assigned,
		taskAssignedDelivery,
	],
	[
		'comments.created',
		taskadeWebhooksNested.comments.created,
		commentCreatedDelivery,
	],
	[
		'projects.created',
		taskadeWebhooksNested.projects.created,
		projectCreatedDelivery,
	],
	[
		'projects.assigned',
		taskadeWebhooksNested.projects.assigned,
		projectAssignedDelivery,
	],
	[
		'projects.joined',
		taskadeWebhooksNested.projects.joined,
		projectJoinedDelivery,
	],
] as const;

function delivery(
	// unknown: any delivery body.
	body: unknown,
	secret = SECRET,
	timestamp?: number,
) {
	const rawBody = JSON.stringify(body);
	return { rawBody, headers: signDelivery(rawBody, secret, timestamp) };
}

describe('matching', () => {
	it.each(CASES)('%s matches only its own delivery', (name, webhook, body) => {
		const raw: RawWebhookRequest = {
			headers: {},
			body: JSON.stringify(body),
		};
		expect(webhook.match(raw)).toBe(true);
		for (const [otherName, other] of CASES) {
			if (otherName !== name) expect(other.match(raw)).toBe(false);
		}
	});

	it('claims a request only when it has the Taskade signature header', () => {
		const plugin = taskade();
		const { headers } = delivery(taskDueDelivery);
		expect(plugin.pluginWebhookMatcher?.({ headers, body: {} })).toBe(true);
		expect(plugin.pluginWebhookMatcher?.({ headers: {}, body: {} })).toBe(
			false,
		);
	});
});

describe('handlers', () => {
	it.each(CASES)(
		'%s accepts a signed delivery',
		async (_name, webhook, body) => {
			const { rawBody, headers } = delivery(body);

			const result = await webhook.handler(ctx, {
				payload: JSON.parse(rawBody),
				rawBody,
				headers,
			});

			expect(result.success).toBe(true);
			expect(result.data).toEqual(body);
		},
	);

	it('refuses a delivery signed with another secret', async () => {
		const { rawBody, headers } = delivery(taskDueDelivery, 'other_secret');

		const result = await taskadeWebhooksNested.tasks.due.handler(ctx, {
			payload: taskDueDelivery,
			rawBody,
			headers,
		});

		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a changed body', async () => {
		const { headers } = delivery(taskDueDelivery);
		const changed = JSON.stringify({ ...taskDueDelivery, text: 'Changed' });

		const result = await taskadeWebhooksNested.tasks.due.handler(ctx, {
			payload: JSON.parse(changed),
			rawBody: changed,
			headers,
		});

		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a delivery of another event under a valid signature', async () => {
		const { rawBody, headers } = delivery(projectCreatedDelivery);

		const result = await taskadeWebhooksNested.tasks.due.handler(ctx, {
			payload: JSON.parse(rawBody),
			rawBody,
			headers,
		});

		expect(result).toMatchObject({ success: false, statusCode: 400 });
	});

	it('skips the signature check when the Hub already verified it', async () => {
		const result = await taskadeWebhooksNested.projects.joined.handler(ctx, {
			payload: projectJoinedDelivery,
			headers: {},
			hubVerified: true,
		});

		expect(result.success).toBe(true);
	});
});

describe('verifyTaskadeWebhookSignature', () => {
	const now = 1_765_000_000_000;
	const timestamp = Math.floor(now / 1000);

	it('accepts a signature inside 5 minutes', () => {
		const signed = delivery(taskDueDelivery, SECRET, timestamp - 299);
		expect(verifyTaskadeWebhookSignature(signed, SECRET, now)).toEqual({
			valid: true,
		});
	});

	it('refuses a timestamp more than 5 minutes old', () => {
		const signed = delivery(taskDueDelivery, SECRET, timestamp - 301);
		expect(verifyTaskadeWebhookSignature(signed, SECRET, now)).toMatchObject({
			valid: false,
		});
	});

	it('refuses a missing raw body, timestamp or signature', () => {
		const signed = delivery(taskDueDelivery, SECRET, timestamp);
		expect(
			verifyTaskadeWebhookSignature({ headers: signed.headers }, SECRET, now)
				.valid,
		).toBe(false);
		expect(
			verifyTaskadeWebhookSignature(
				{
					rawBody: signed.rawBody,
					headers: {
						'x-taskade-signature-v2': signed.headers['x-taskade-signature-v2'],
					},
				},
				SECRET,
				now,
			).valid,
		).toBe(false);
		expect(
			verifyTaskadeWebhookSignature(
				{
					rawBody: signed.rawBody,
					headers: { 'x-taskade-timestamp': String(timestamp) },
				},
				SECRET,
				now,
			).valid,
		).toBe(false);
	});

	it('refuses an empty secret', () => {
		const signed = delivery(taskDueDelivery, '', timestamp);
		expect(verifyTaskadeWebhookSignature(signed, '', now).valid).toBe(false);
	});
});
