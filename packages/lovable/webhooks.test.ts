import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { lovable } from './index';
import {
	LOVABLE_DECISION_TIMEOUT_MS,
	lovableSignatureMac,
	verifyLovableSignature,
} from './webhooks';

const secret = `whsec_${Buffer.from('lovable-signing-secret').toString('base64')}`;
const otherSecret = `whsec_${Buffer.from('other-signing-secret').toString('base64')}`;

function event(type: string, data: Record<string, string>) {
	return {
		type,
		id: 'evt_01',
		occurred_at: '2026-01-15T09:30:00Z',
		workspace_id: 'workspace_01',
		project_id: 'prj_01',
		data,
	};
}

function sign(
	raw: string,
	key = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const id = 'msg_delivery_01';
	const mac = lovableSignatureMac(
		Buffer.from(key.slice('whsec_'.length), 'base64'),
		id,
		String(timestamp),
		raw,
	).toString('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${mac}`,
	};
}

const events = [
	{
		action: 'projects.created',
		body: event('project.created.v1', { created_at: '2026-01-15T09:30:00Z' }),
	},
	{
		action: 'projects.deleted',
		body: event('project.deleted.v1', { deleted_at: '2026-01-15T09:30:00Z' }),
	},
	{
		action: 'projects.published',
		body: event('project.published.v1', {
			published_at: '2026-01-15T09:30:00Z',
		}),
	},
	{
		action: 'projects.transferred',
		body: event('project.workspace_transferred.v1', {
			transferred_at: '2026-01-15T09:30:00Z',
			source_workspace_id: 'workspace_from',
			destination_workspace_id: 'workspace_to',
		}),
	},
];

describe('Lovable webhooks', () => {
	it.each(events)(
		'accepts a signed $action delivery',
		async ({ action, body }) => {
			const corsair = createCorsair({
				plugins: [lovable({ webhookSecret: secret })],
			});
			const raw = JSON.stringify(body);
			await expect(
				processWebhook(corsair, sign(raw), raw),
			).resolves.toMatchObject({
				action,
				response: { success: true },
			});
		},
	);

	it('accepts a hub-verified delivery without a signature', async () => {
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		const raw = JSON.stringify(events[2]?.body);
		await expect(
			processWebhook(corsair, {}, raw, undefined, {
				plugin: 'lovable',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: 'projects.published',
			response: { success: true },
		});
	});

	it('rejects a bad signature, a stale timestamp, and a changed body', async () => {
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		const raw = JSON.stringify(events[0]?.body);
		const now = Math.floor(Date.now() / 1000);
		const headers = sign(raw, secret, now);
		await expect(
			processWebhook(
				corsair,
				{
					...headers,
					'webhook-signature':
						'v1,aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa=',
				},
				raw,
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, sign(raw, secret, now - 301), raw),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, headers, `${raw} `),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('accepts either signature when secrets rotate', () => {
		const raw = JSON.stringify(events[0]?.body);
		const now = Math.floor(Date.now() / 1000);
		const current = sign(raw, secret, now);
		const previous = sign(raw, otherSecret, now)['webhook-signature'];
		const payload = events[0]?.body;
		expect(
			verifyLovableSignature(
				{
					payload,
					rawBody: raw,
					headers: {
						...current,
						'webhook-signature': `${previous} ${current['webhook-signature']}`,
					},
				},
				secret,
				now * 1000,
			),
		).toBe(true);
		expect(
			verifyLovableSignature(
				{ payload, rawBody: raw, headers: sign(raw, otherSecret, now) },
				secret,
				now * 1000,
			),
		).toBe(false);
	});

	it('does not treat the event id as the delivery id', () => {
		const raw = JSON.stringify(events[2]?.body);
		const now = Math.floor(Date.now() / 1000);
		const headers = sign(raw, secret, now);
		expect(headers['webhook-id']).not.toBe(events[2]?.body.id);
		expect(
			verifyLovableSignature(
				{ payload: events[2]?.body, rawBody: raw, headers },
				secret,
				now * 1000,
			),
		).toBe(true);
	});

	it('rejects a signed payload that is missing project_id', async () => {
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		const raw = JSON.stringify({
			type: 'project.created.v1',
			id: 'evt_01',
			occurred_at: '2026-01-15T09:30:00Z',
			workspace_id: 'workspace_01',
			data: { created_at: '2026-01-15T09:30:00Z' },
		});
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({
			action: 'projects.created',
			response: { success: false, statusCode: 400 },
		});
	});

	it('rejects a delivery when no signing secret is configured', async () => {
		const corsair = createCorsair({ plugins: [lovable()] });
		const raw = JSON.stringify(events[0]?.body);
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('keeps a fresh delivery valid while a slow before hook runs', async () => {
		const realNow = Date.now();
		const nowSpy = jest.spyOn(Date, 'now').mockReturnValue(realNow);
		let afterRan = false;
		const corsair = createCorsair({
			plugins: [
				lovable({
					webhookSecret: secret,
					webhookHooks: {
						projects: {
							created: {
								before: async (ctx, request) => {
									// 299 s old on arrival; the hook takes 10 s.
									nowSpy.mockReturnValue(realNow + 10_000);
									return { ctx, args: request, continue: true };
								},
								after: async () => {
									afterRan = true;
								},
							},
						},
					},
				}),
			],
		});
		try {
			const raw = JSON.stringify(events[0]?.body);
			const headers = sign(raw, secret, Math.floor(realNow / 1000) - 299);
			await expect(
				processWebhook(corsair, headers, raw),
			).resolves.toMatchObject({ response: { success: true } });
			expect(afterRan).toBe(true);
		} finally {
			nowSpy.mockRestore();
		}
	});

	it('keeps the arrival time when a before hook returns a copy of the request', async () => {
		const realNow = Date.now();
		const nowSpy = jest.spyOn(Date, 'now').mockReturnValue(realNow);
		const corsair = createCorsair({
			plugins: [
				lovable({
					webhookSecret: secret,
					webhookHooks: {
						projects: {
							created: {
								before: async (ctx, request) => {
									nowSpy.mockReturnValue(realNow + 10_000);
									return { ctx, args: { ...request }, continue: true };
								},
							},
						},
					},
				}),
			],
		});
		try {
			const raw = JSON.stringify(events[0]?.body);
			const headers = sign(raw, secret, Math.floor(realNow / 1000) - 299);
			await expect(
				processWebhook(corsair, headers, raw),
			).resolves.toMatchObject({ response: { success: true } });
		} finally {
			nowSpy.mockRestore();
		}
	});

	it('does not run a before hook for a forged delivery', async () => {
		const before = jest.fn();
		const corsair = createCorsair({
			plugins: [
				lovable({
					webhookSecret: secret,
					webhookHooks: { projects: { deleted: { before } } },
				}),
			],
		});
		const raw = JSON.stringify(events[1]?.body);
		await expect(
			processWebhook(corsair, sign(raw, otherSecret), raw),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(before).not.toHaveBeenCalled();
	});
});

describe('Lovable message.before_submit.v1 hook', () => {
	const message = 'Please email jane.cooper@acme.com the launch plan';
	const attachmentUrl =
		'https://storage.lovable.dev/u/plan.pdf?X-Amz-Signature=abc123';
	const body = {
		type: 'message.before_submit.v1',
		id: 'hook_01',
		occurred_at: '2026-01-15T09:30:00Z',
		workspace_id: 'workspace_01',
		project_id: 'prj_01',
		data: {
			user_id: 'user_01',
			message_id: 'msg_01',
			thread_id: 'thr_01',
			message,
			attachments: [
				{ name: 'plan.pdf', url: attachmentUrl, mime_type: 'application/pdf' },
			],
		},
	};
	const raw = JSON.stringify(body);

	it('is routed to lovable by the plugin matcher', () => {
		const plugin = lovable();
		expect(
			plugin.pluginWebhookMatcher?.({
				headers: { 'webhook-signature': 'v1,x' },
				body,
			}),
		).toBe(true);
	});

	it('allows a signed message when no decider is set', async () => {
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		await expect(
			processWebhook(corsair, sign(raw), raw),
		).resolves.toMatchObject({
			plugin: 'lovable',
			action: 'messages.beforeSubmit',
			response: { success: true, decision: 'allow' },
			returnToSender: { decision: 'allow' },
		});
	});

	it('answers deny with the reason the decider gives', async () => {
		const decideMessage = jest.fn(async () => ({
			decision: 'deny' as const,
			reason: 'Customer data cannot go to the agent.',
		}));
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret, decideMessage })],
		});
		const result = await processWebhook(corsair, sign(raw), raw);
		expect(result.returnToSender).toEqual({
			decision: 'deny',
			reason: 'Customer data cannot go to the agent.',
		});
		expect(decideMessage).toHaveBeenCalledWith(
			expect.objectContaining({
				data: expect.objectContaining({ message }),
			}),
		);
	});

	it('gives after hooks ids and the decision, not the message or attachments', async () => {
		let event: unknown;
		const corsair = createCorsair({
			plugins: [
				lovable({
					webhookSecret: secret,
					webhookHooks: {
						messages: {
							beforeSubmit: {
								after: async (_ctx, result) => {
									event = result.data;
								},
							},
						},
					},
				}),
			],
		});
		await processWebhook(corsair, sign(raw), raw);
		expect(event).toEqual({
			type: 'message.before_submit.v1',
			id: 'hook_01',
			occurred_at: '2026-01-15T09:30:00Z',
			workspace_id: 'workspace_01',
			project_id: 'prj_01',
			data: {
				user_id: 'user_01',
				message_id: 'msg_01',
				thread_id: 'thr_01',
				attachment_count: 1,
				decision: 'allow',
			},
		});
		const text = JSON.stringify(event);
		expect(text).not.toContain('jane.cooper');
		expect(text).not.toContain('X-Amz-Signature');
		expect(text).not.toContain('plan.pdf');
	});

	it('accepts a workspace chat without project_id or attachments', async () => {
		const { project_id: _omit, ...rest } = body;
		const workspaceChat = JSON.stringify({
			...rest,
			data: { ...body.data, attachments: null },
		});
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		await expect(
			processWebhook(corsair, sign(workspaceChat), workspaceChat),
		).resolves.toMatchObject({ returnToSender: { decision: 'allow' } });
	});

	it('rejects a forged, stale, or unsigned hook request without deciding', async () => {
		const decideMessage = jest.fn(() => ({ decision: 'allow' as const }));
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret, decideMessage })],
		});
		const now = Math.floor(Date.now() / 1000);
		for (const headers of [
			sign(raw, otherSecret),
			sign(raw, secret, now - 301),
			{ ...sign(raw), 'webhook-signature': 'v1,' },
		]) {
			await expect(
				processWebhook(corsair, headers, raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		await expect(
			processWebhook(corsair, sign(raw), raw.replace('launch', 'lunch')),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(decideMessage).not.toHaveBeenCalled();
	});

	it('answers 5xx when the decider fails, so the subscription setting applies', async () => {
		const cases: Array<[Parameters<typeof lovable>[0], number]> = [
			[
				{
					decideMessage: () => {
						throw new Error('policy store down');
					},
				},
				500,
			],
			[
				{
					// A decider that ignores the types; the plugin must check it.
					decideMessage: () =>
						({ decision: 'maybe' }) as unknown as { decision: 'allow' },
				},
				500,
			],
			[
				{
					decideMessage: () => ({
						decision: 'deny' as const,
						reason: 'x'.repeat(1025),
					}),
				},
				500,
			],
		];
		for (const [options, statusCode] of cases) {
			const corsair = createCorsair({
				plugins: [lovable({ webhookSecret: secret, ...options })],
			});
			const result = await processWebhook(corsair, sign(raw), raw);
			expect(result.response).toMatchObject({ success: false, statusCode });
			expect(result.returnToSender).toBeUndefined();
		}
	});

	it('gives up after 4 seconds so Lovable’s 5 second deadline is not missed', async () => {
		jest.useFakeTimers({ doNotFake: ['Date'] });
		try {
			const corsair = createCorsair({
				plugins: [
					lovable({
						webhookSecret: secret,
						decideMessage: () => new Promise(() => undefined),
					}),
				],
			});
			const pending = processWebhook(corsair, sign(raw), raw);
			await jest.advanceTimersByTimeAsync(LOVABLE_DECISION_TIMEOUT_MS);
			await expect(pending).resolves.toMatchObject({
				response: { success: false, statusCode: 503 },
			});
		} finally {
			jest.useRealTimers();
		}
	});

	it('counts time spent in a before hook against the 4 second budget', async () => {
		const realNow = Date.now();
		const nowSpy = jest.spyOn(Date, 'now').mockReturnValue(realNow);
		const decideMessage = jest.fn(() => ({ decision: 'allow' as const }));
		const corsair = createCorsair({
			plugins: [
				lovable({
					webhookSecret: secret,
					decideMessage,
					webhookHooks: {
						messages: {
							beforeSubmit: {
								before: async (ctx, request) => {
									nowSpy.mockReturnValue(
										realNow + LOVABLE_DECISION_TIMEOUT_MS + 1,
									);
									return { ctx, args: request, continue: true };
								},
							},
						},
					},
				}),
			],
		});
		try {
			const headers = sign(raw, secret, Math.floor(realNow / 1000));
			await expect(
				processWebhook(corsair, headers, raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 503 },
			});
			expect(decideMessage).not.toHaveBeenCalled();
		} finally {
			nowSpy.mockRestore();
		}
	});

	it('rejects a signed request that is missing the message', async () => {
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		const broken = JSON.stringify({
			...body,
			data: { user_id: 'u', message_id: 'm', thread_id: 't' },
		});
		await expect(
			processWebhook(corsair, sign(broken), broken),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 400 },
		});
	});
});
