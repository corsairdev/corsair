import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { ThreadsContext } from '../index';
import { threads } from '../index';
import {
	matchThreadsTenantWebhook,
	matchThreadsWebhook,
	protectThreadsWebhookHooks,
	resolveThreadsOAuthWebhookTenantLink,
	threadsWebhookSchemas,
	threadsWebhooks,
} from './index';

// The app secret format from Meta's token docs (`client_secret=a1b2C3D4`).
const appSecret = 'a1b2C3D4e5f6a7b8';

// Payloads copied from developers.facebook.com/documentation/threads/webhooks.
const notifications = {
	replies: {
		app_id: '123456',
		topic: 'moderate',
		target_id: '78901',
		time: 1723226877,
		subscription_id: '234567',
		has_uid_field: false,
		values: {
			value: {
				id: '8901234',
				username: 'test_username',
				text: 'Reply',
				media_type: 'TEXT_POST',
				permalink: 'https://www.threads.com/@test_username/post/Pp',
				replied_to: { id: '567890' },
				root_post: {
					id: '123456',
					owner_id: '123456',
					username: 'test_username_2',
				},
				shortcode: 'Pp',
				timestamp: '2024-08-07T10:33:16+0000',
			},
			field: 'replies',
		},
	},
	mentions: {
		app_id: '123456',
		topic: 'interaction',
		target_id: '78901',
		time: 1723226877,
		subscription_id: '234567',
		has_uid_field: false,
		values: {
			value: {
				id: '8901234',
				alt_text: 'test alt text',
				has_replies: true,
				is_quote_post: false,
				is_reply: false,
				media_product_type: 'THREADS',
				media_type: 'TEXT_POST',
				permalink: 'https://www.threads.com/@test_username/post/Pp',
				shortcode: 'Pp',
				text: 'Reply',
				timestamp: '2024-08-07T10:33:16+0000',
				username: 'test_username',
			},
			field: 'mentions',
		},
	},
	publish: {
		app_id: '123456',
		topic: 'interaction',
		target_id: '78901',
		time: 1723226877,
		subscription_id: '234567',
		has_uid_field: false,
		values: {
			value: {
				id: '8901234',
				media_type: 'TEXT_POST',
				permalink: 'https://www.threads.com/@test_username/post/Pp',
				timestamp: '2024-08-07T10:33:16+0000',
				username: 'test_username',
			},
			field: 'publish',
		},
	},
	delete: {
		app_id: '123456',
		topic: 'moderate',
		target_id: '78901',
		time: 1723226877,
		subscription_id: '234567',
		has_uid_field: false,
		values: {
			value: {
				id: '8901234',
				owner: { owner_id: '78901' },
				deleted_at: '2024-08-07T10:33:16+0000',
				timestamp: '2024-08-07T10:33:16+0000',
				username: 'test_username',
			},
			field: 'delete',
		},
	},
} as const;

type Field = keyof typeof notifications;
const fields = Object.keys(notifications) as Field[];

// Each field's webhook is typed to its own payload; the table tests feed
// them all the same way.
type AnyWebhook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: ThreadsContext,
		request: WebhookRequest<unknown>,
	) => Promise<unknown>;
};
const webhookFor = (field: Field) =>
	threadsWebhooks[field] as unknown as AnyWebhook;

function sign(rawBody: string, secret = appSecret) {
	return {
		'content-type': 'application/json',
		'x-hub-signature-256': `sha256=${createHmac('sha256', secret).update(rawBody).digest('hex')}`,
	};
}

const ctx = {
	key: appSecret,
	options: { webhookVerifyToken: 'northwind-verify-2026' },
} as unknown as ThreadsContext;

describe('Threads webhook notifications', () => {
	it.each(fields)('accepts a signed %s notification', async (field) => {
		const payload = notifications[field];
		const rawBody = JSON.stringify(payload);
		const headers = sign(rawBody);
		const webhook = webhookFor(field);

		expect(matchThreadsWebhook({ headers, body: rawBody })).toBe(true);
		expect(webhook.match({ headers, body: payload })).toBe(true);
		expect(
			threadsWebhookSchemas[field]?.payload.safeParse(payload).success,
		).toBe(true);
		await expect(
			webhook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: payload });
	});

	it.each(fields)(
		'refuses a %s notification with a wrong signature',
		async (field) => {
			const payload = notifications[field];
			const rawBody = JSON.stringify(payload);
			const webhook = webhookFor(field);

			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, 'another-app-secret'),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody),
					payload,
					rawBody: `${rawBody} `,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: { 'content-type': 'application/json' },
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('routes only its own field', () => {
		const body = JSON.stringify(notifications.mentions);
		expect(threadsWebhooks.mentions.match({ headers: {}, body })).toBe(true);
		expect(threadsWebhooks.replies.match({ headers: {}, body })).toBe(false);
		expect(threadsWebhooks.verification.match({ headers: {}, body })).toBe(
			false,
		);
		expect(
			matchThreadsWebhook({
				headers: {},
				body: { values: { field: 'likes' } },
			}),
		).toBe(false);
	});

	it('routes each notification to the connected user it belongs to', () => {
		const link = (field: Field) =>
			matchThreadsTenantWebhook({
				headers: {},
				body: JSON.stringify(notifications[field]),
			});
		expect(link('replies')).toEqual({
			linkType: 'threads_user_id',
			externalId: '123456',
		});
		expect(link('delete')).toEqual({
			linkType: 'threads_user_id',
			externalId: '78901',
		});
		expect(link('mentions')).toEqual({
			linkType: 'threads_user_id',
			externalId: '78901',
		});
		expect(link('publish')).toEqual({
			linkType: 'threads_user_id',
			externalId: '78901',
		});
		expect(
			matchThreadsTenantWebhook({
				headers: {},
				body: '',
				query: {
					'hub.mode': 'subscribe',
					'hub.challenge': '1158201444',
					'hub.verify_token': 'northwind-verify-2026',
				},
			}),
		).toBeNull();
	});
});

describe('Threads subscription check', () => {
	const query = (verifyToken: string) => ({
		'hub.mode': 'subscribe',
		'hub.challenge': '1158201444',
		'hub.verify_token': verifyToken,
	});

	it('echoes hub.challenge as plain text when the verify token matches', async () => {
		const corsair = createCorsair({
			plugins: [threads({ webhookVerifyToken: 'northwind-verify-2026' })],
		});
		const result = await processWebhook(
			corsair,
			{},
			'',
			query('northwind-verify-2026'),
			{ plugin: 'threads' },
		);
		expect(result).toMatchObject({
			plugin: 'threads',
			action: 'verification',
			response: { success: true },
			returnToSender: { validationToken: '1158201444' },
			responseHeaders: { 'Content-Type': 'text/plain; charset=utf-8' },
		});
	});

	it('refuses a wrong or missing verify token', async () => {
		await expect(
			threadsWebhooks.verification.handler(ctx, {
				headers: {},
				payload: undefined,
				query: query('another-token'),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
		await expect(
			threadsWebhooks.verification.handler(
				{ ...ctx, options: {} } as unknown as ThreadsContext,
				{
					headers: {},
					payload: undefined,
					query: query('northwind-verify-2026'),
				},
			),
		).resolves.toMatchObject({ success: false, statusCode: 403 });
	});
});

describe('Threads webhook hooks', () => {
	it('runs a before hook only for a signed delivery', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectThreadsWebhookHooks({ replies: { before } })?.replies;
		const payload = notifications.replies;
		const rawBody = JSON.stringify(payload);

		await hook?.before?.(ctx, {
			headers: sign(rawBody, 'another-app-secret'),
			payload,
			rawBody,
		});
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, { headers: sign(rawBody), payload, rawBody });
		expect(before).toHaveBeenCalledTimes(1);
		await hook?.before?.(ctx, { headers: {}, payload, hubVerified: true });
		expect(before).toHaveBeenCalledTimes(2);
	});

	it('runs a verification before hook only when the verify token matches', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectThreadsWebhookHooks({
			verification: { before },
		})?.verification;
		await hook?.before?.(ctx, {
			headers: {},
			payload: undefined,
			query: {
				'hub.mode': 'subscribe',
				'hub.challenge': '1158201444',
				'hub.verify_token': 'another-token',
			},
		});
		expect(before).not.toHaveBeenCalled();
	});
});

describe('Threads sign-in routing link', () => {
	afterEach(() => jest.restoreAllMocks());

	it("reads the connected user's id with the new token", async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ id: '17841405793187218' }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);
		await expect(
			resolveThreadsOAuthWebhookTenantLink({
				access_token: 'THQVJshortlived',
				user_id: 17841405793187218,
			}),
		).resolves.toEqual({
			linkType: 'threads_user_id',
			externalId: '17841405793187218',
		});
		expect(fetchMock).toHaveBeenCalledWith(
			'https://graph.threads.com/v1.0/me?fields=id',
			{
				headers: { Authorization: 'Bearer THQVJshortlived' },
				signal: expect.any(AbortSignal),
			},
		);
	});

	it('gives up on a profile call that never finishes', async () => {
		const timeout = jest
			.spyOn(AbortSignal, 'timeout')
			.mockImplementation(() =>
				AbortSignal.abort(new DOMException('timed out', 'TimeoutError')),
			);
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
			// A fetch that honours its signal and would otherwise never answer.
			init?.signal?.throwIfAborted();
			return new Promise<Response>(() => {});
		});
		await expect(
			resolveThreadsOAuthWebhookTenantLink({ access_token: 'THQVJshortlived' }),
		).rejects.toMatchObject({ name: 'TimeoutError' });
		expect(timeout).toHaveBeenCalledWith(10_000);
	});

	it('returns no link when the profile call fails', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response('{}', { status: 400 }));
		await expect(
			resolveThreadsOAuthWebhookTenantLink({ access_token: 'THQVJshortlived' }),
		).resolves.toBeNull();
	});
});
