import { createHmac, randomUUID } from 'node:crypto';
import { CORSAIR_INTERNAL } from '../core';
import { resetDeliveryReplayGuardForTests } from '../hub/internal/delivery-replay-guard';
import { connectLinkAck, processCorsair } from '../tunnel/index';
import { createTestDatabase } from './setup-db';

function createMockCorsair() {
	return {
		[CORSAIR_INTERNAL]: {
			plugins: [],
			kek: 'test-kek-with-at-least-32-characters!!',
			multiTenancy: false,
		},
	};
}

function signBody(body: string, secret: string): string {
	return createHmac('sha256', secret).update(body).digest('hex');
}

function signedTunnelHeaders(
	body: string,
	secret: string,
	nonce = randomUUID(),
) {
	return {
		'x-corsair-signature': `sha256=${signBody(body, secret)}`,
		'x-corsair-timestamp': String(Math.floor(Date.now() / 1000)),
		'x-corsair-nonce': nonce,
	};
}

async function ensurePermissionsTable(
	db: ReturnType<typeof createTestDatabase>['db'],
) {
	await db.schema
		.createTable('corsair_permissions')
		.ifNotExists()
		.addColumn('id', 'text', (column) => column.primaryKey())
		.addColumn('created_at', 'integer', (column) => column.notNull())
		.addColumn('updated_at', 'integer', (column) => column.notNull())
		.addColumn('token', 'text', (column) => column.notNull())
		.addColumn('plugin', 'text', (column) => column.notNull())
		.addColumn('endpoint', 'text', (column) => column.notNull())
		.addColumn('args', 'text', (column) => column.notNull())
		.addColumn('tenant_id', 'text', (column) => column.notNull())
		.addColumn('status', 'text', (column) => column.notNull())
		.addColumn('expires_at', 'text', (column) => column.notNull())
		.addColumn('error', 'text')
		.execute();
}

describe('connectLinkAck (backward compat)', () => {
	// TunnelAck.connectLink shipped in v0.1.102; keep it populated as a
	// deprecated alias alongside webhookResponse so direct processCorsair
	// consumers that read ack.connectLink don't break on upgrade.
	it('populates both the deprecated connectLink alias and webhookResponse', () => {
		const ack = connectLinkAck({
			connectUrl: 'https://hub.example/connect/sess-1',
			expiresAt: '2026-07-11T01:00:00.000Z',
		});

		expect(ack.status).toBe('ok');
		expect(ack.connectLink).toEqual({
			connectUrl: 'https://hub.example/connect/sess-1',
			expiresAt: '2026-07-11T01:00:00.000Z',
		});
		expect(ack.webhookResponse?.body).toEqual({
			status: 'ok',
			connectUrl: 'https://hub.example/connect/sess-1',
			expiresAt: '2026-07-11T01:00:00.000Z',
		});
	});
});

describe('processCorsair', () => {
	beforeEach(() => {
		resetDeliveryReplayGuardForTests();
	});

	it('rejects unsigned tunnel requests by default', async () => {
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		const ack = await processCorsair(
			createMockCorsair(),
			{ headers: {}, body },
			{},
		);

		expect(ack.status).toBe('failed');
		expect(ack.error).toBe('Tunnel signing secret is required');
	});

	it('rejects tunnel requests when signingSecret is empty or whitespace', async () => {
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		for (const signingSecret of ['', '   ']) {
			const ack = await processCorsair(
				createMockCorsair(),
				{ headers: {}, body },
				{ signingSecret },
			);

			expect(ack.status).toBe('failed');
			expect(ack.error).toBe('Tunnel signing secret is required');
		}
	});

	it('accepts signed tunnel requests when signingSecret is provided', async () => {
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		const ack = await processCorsair(
			createMockCorsair(),
			{
				headers: signedTunnelHeaders(body, secret),
				body,
			},
			{ signingSecret: secret },
		);

		expect(ack.error).not.toBe('Tunnel signing secret is required');
		expect(ack.error).not.toBe('Invalid tunnel signature');
		expect(ack.error).not.toBe('Invalid or missing tunnel timestamp');
	});

	it('rejects replayed tunnel nonces', async () => {
		const secret = 'tunnel-signing-secret';
		const nonce = randomUUID();
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		const headers = signedTunnelHeaders(body, secret, nonce);

		const firstAck = await processCorsair(
			createMockCorsair(),
			{ headers, body },
			{ signingSecret: secret },
		);
		expect(firstAck.error).not.toBe('Missing tunnel nonce');

		const secondAck = await processCorsair(
			createMockCorsair(),
			{ headers, body },
			{ signingSecret: secret },
		);

		expect(secondAck.status).toBe('failed');
		expect(secondAck.error).toBe('Delivery request already consumed');
	});

	it('rejects signed requests without a nonce header', async () => {
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		const ack = await processCorsair(
			createMockCorsair(),
			{
				headers: {
					'x-corsair-signature': `sha256=${signBody(body, secret)}`,
					'x-corsair-timestamp': String(Math.floor(Date.now() / 1000)),
				},
				body,
			},
			{ signingSecret: secret },
		);

		expect(ack.status).toBe('failed');
		expect(ack.error).toBe('Missing tunnel nonce');
	});

	it('rejects signed requests without a timestamp header', async () => {
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		const ack = await processCorsair(
			createMockCorsair(),
			{
				headers: {
					'x-corsair-signature': `sha256=${signBody(body, secret)}`,
				},
				body,
			},
			{ signingSecret: secret },
		);

		expect(ack.status).toBe('failed');
		expect(ack.error).toBe('Invalid or missing tunnel timestamp');
	});

	it('rejects signed requests with an expired timestamp', async () => {
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});
		const expiredTimestamp = String(Math.floor(Date.now() / 1000) - 600);

		const ack = await processCorsair(
			createMockCorsair(),
			{
				headers: {
					'x-corsair-signature': `sha256=${signBody(body, secret)}`,
					'x-corsair-timestamp': expiredTimestamp,
				},
				body,
			},
			{ signingSecret: secret },
		);

		expect(ack.status).toBe('failed');
		expect(ack.error).toBe(
			'Tunnel request timestamp is outside the allowed window',
		);
	});

	it('allows unsigned requests when allowUnsignedTunnel is enabled', async () => {
		const body = JSON.stringify({
			type: 'webhook',
			payload: { headers: {}, body: '{}' },
		});

		const ack = await processCorsair(
			createMockCorsair(),
			{ headers: {}, body },
			{ allowUnsignedTunnel: true },
		);

		expect(ack.error).not.toBe('Tunnel signing secret is required');
	});
});

describe('processCorsair — permission decisions', () => {
	let env: ReturnType<typeof createTestDatabase>;

	beforeEach(async () => {
		env = createTestDatabase();
		await ensurePermissionsTable(env.db);
	});

	afterEach(() => env.cleanup());

	it('approves a pending permission via permission.approve tunnel', async () => {
		const secret = 'tunnel-signing-secret';
		const token = 'perm-token-abc';
		const expiresAt = new Date(Date.now() + 60_000).toISOString();

		await env.db
			.insertInto('corsair_permissions')
			.values({
				id: 'perm-1',
				created_at: new Date(),
				updated_at: new Date(),
				token,
				plugin: 'slack',
				endpoint: 'messages.delete',
				args: JSON.stringify({ channel: 'C1' }),
				tenant_id: 'default',
				status: 'pending',
				expires_at: expiresAt,
			})
			.execute();

		const body = JSON.stringify({
			type: 'permission.approve',
			payload: { token },
		});

		const corsair = {
			[CORSAIR_INTERNAL]: {
				plugins: [],
				kek: 'test-kek-with-at-least-32-characters!!',
				multiTenancy: false,
				database: env.database,
			},
		};

		const ack = await processCorsair(
			corsair,
			{
				headers: signedTunnelHeaders(body, secret),
				body,
			},
			{ signingSecret: secret },
		);

		expect(ack.status).toBe('ok');

		const record = await env.db
			.selectFrom('corsair_permissions')
			.selectAll()
			.where('id', '=', 'perm-1')
			.executeTakeFirst();

		expect(record?.status).toBe('approved');
	});

	it('denies a pending permission via permission.deny tunnel', async () => {
		const secret = 'tunnel-signing-secret';
		const token = 'perm-token-deny';
		const expiresAt = new Date(Date.now() + 60_000).toISOString();

		await env.db
			.insertInto('corsair_permissions')
			.values({
				id: 'perm-2',
				created_at: new Date(),
				updated_at: new Date(),
				token,
				plugin: 'slack',
				endpoint: 'messages.delete',
				args: JSON.stringify({ channel: 'C1' }),
				tenant_id: 'default',
				status: 'pending',
				expires_at: expiresAt,
			})
			.execute();

		const body = JSON.stringify({
			type: 'permission.deny',
			payload: { token },
		});

		const corsair = {
			[CORSAIR_INTERNAL]: {
				plugins: [],
				kek: 'test-kek-with-at-least-32-characters!!',
				multiTenancy: false,
				database: env.database,
			},
		};

		const ack = await processCorsair(
			corsair,
			{
				headers: signedTunnelHeaders(body, secret),
				body,
			},
			{ signingSecret: secret },
		);

		expect(ack.status).toBe('ok');

		const record = await env.db
			.selectFrom('corsair_permissions')
			.selectAll()
			.where('id', '=', 'perm-2')
			.executeTakeFirst();

		expect(record?.status).toBe('denied');
	});
});

describe('processCorsair — probe tunnel', () => {
	beforeEach(() => {
		resetDeliveryReplayGuardForTests();
	});

	const secret = 'tunnel-signing-secret';

	function probeRequest(code: string) {
		const body = JSON.stringify({
			type: 'probe',
			payload: { tenantId: 'default', code },
		});
		return { headers: signedTunnelHeaders(body, secret), body };
	}

	it('is gated behind allowWorkflowExecution (off by default)', async () => {
		const ack = await processCorsair(
			createMockCorsair(),
			probeRequest('return 42;'),
			{ signingSecret: secret },
		);
		expect(ack.status).toBe('failed');
		expect(ack.error).toMatch(/Workflow execution is not enabled/);
	});

	it('runs the read-only script and returns its value when enabled', async () => {
		const ack = await processCorsair(
			createMockCorsair(),
			probeRequest('return 40 + 2;'),
			{ signingSecret: secret, allowWorkflowExecution: true },
		);
		expect(ack.status).toBe('ok');
		expect(ack.webhookResponse?.body).toEqual({
			status: 'ok',
			probe: { status: 'ok', value: 42 },
		});
	});
});

describe('processCorsair — webhook failures', () => {
	// One plugin whose handler answers with the given failure, or throws.
	function corsairAnswering(
		reply: { success: false; statusCode?: number } | 'throw',
	) {
		return {
			slack: {
				pluginWebhookMatcher: () => true,
				webhooks: {
					events: {
						message: {
							match: () => true,
							handler: async () => {
								if (reply === 'throw') throw new Error('database unavailable');
								return reply;
							},
						},
					},
				},
			},
			[CORSAIR_INTERNAL]: {
				plugins: [],
				kek: 'test-kek-with-at-least-32-characters!!',
				multiTenancy: false,
			},
		};
	}
	const delivery = JSON.stringify({
		type: 'webhook',
		payload: {
			headers: {},
			body: '{"type":"event_callback"}',
			plugin: 'slack',
		},
	});

	it('keeps a failure on our side (5xx) retryable', async () => {
		const ack = await processCorsair(
			corsairAnswering({ success: false, statusCode: 503 }),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.status).toBe('failed');
		expect(ack.retryable).toBe(true);
	});

	it('keeps a refusal (4xx) final', async () => {
		const ack = await processCorsair(
			corsairAnswering({ success: false, statusCode: 401 }),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.status).toBe('failed');
		expect(ack.retryable).toBe(false);
	});

	it('keeps a handler that threw retryable', async () => {
		const ack = await processCorsair(
			corsairAnswering('throw'),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.status).toBe('failed');
		expect(ack.retryable).toBe(true);
	});

	it('treats a failure with no status as a final refusal', async () => {
		const ack = await processCorsair(
			corsairAnswering({ success: false }),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.status).toBe('failed');
		expect(ack.retryable).toBe(false);
	});
});

describe('processCorsair — webhook bodies that are not JSON', () => {
	const deliver = async (contentType: string, body: string) => {
		const handler = jest.fn(async () => ({ success: true }));
		const match = (request: { body: unknown }) =>
			(typeof request.body === 'string'
				? JSON.parse(request.body)
				: request.body
			).ticket_id !== undefined;
		const ack = await processCorsair(
			{
				trengo: { webhooks: { message: { match, handler } } },
				[CORSAIR_INTERNAL]: {
					plugins: [],
					kek: 'test-kek-with-at-least-32-characters!!',
					multiTenancy: false,
				},
			},
			{
				headers: {},
				body: JSON.stringify({
					type: 'webhook',
					payload: {
						headers: { 'content-type': contentType },
						body,
						plugin: 'trengo',
					},
				}),
			},
			{ allowUnsignedTunnel: true },
		);
		return { ack, handler };
	};

	it('delivers a form as its fields', async () => {
		const { ack, handler } = await deliver(
			'application/x-www-form-urlencoded',
			'message_id=1&ticket_id=2',
		);
		expect(ack.status).toBe('ok');
		expect(handler).toHaveBeenCalledWith(
			expect.objectContaining({
				payload: { message_id: '1', ticket_id: '2' },
				rawBody: 'message_id=1&ticket_id=2',
			}),
		);
	});

	it('refuses text nobody can read for good, instead of throwing', async () => {
		const { ack, handler } = await deliver('application/json', '{oops');
		expect(ack).toEqual({
			status: 'failed',
			retryable: false,
			error: 'No matching webhook handler found',
		});
		expect(handler).not.toHaveBeenCalled();
	});
});

describe('processCorsair — webhook challenge answers', () => {
	// One plugin whose handler returns the given result for every delivery.
	function corsairReturning(reply: Record<string, unknown>) {
		return {
			passslot: {
				pluginWebhookMatcher: () => true,
				webhooks: {
					verify: {
						match: () => true,
						handler: async () => reply,
					},
				},
			},
			[CORSAIR_INTERNAL]: {
				plugins: [],
				kek: 'test-kek-with-at-least-32-characters!!',
				multiTenancy: false,
			},
		};
	}
	const delivery = JSON.stringify({
		type: 'webhook',
		payload: {
			headers: {},
			body: '{"type":"webhook.verify","data":{"token":"tok-123"}}',
			plugin: 'passslot',
		},
	});

	it('answers a bare validationToken with the token alone, not JSON', async () => {
		const ack = await processCorsair(
			corsairReturning({
				success: true,
				returnToSender: { validationToken: 'tok-123' },
				responseHeaders: { 'Content-Type': 'text/plain; charset=utf-8' },
			}),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.status).toBe('ok');
		expect(ack.webhookResponse?.status).toBe(200);
		expect(ack.webhookResponse?.body).toBe('tok-123');
		expect(ack.webhookResponse?.headers).toEqual({
			'Content-Type': 'text/plain; charset=utf-8',
		});
	});

	it("keeps a JSON challenge (Slack's) and its success flag as JSON", async () => {
		const ack = await processCorsair(
			corsairReturning({
				success: true,
				returnToSender: { challenge: 'abc' },
			}),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.webhookResponse?.body).toEqual({
			challenge: 'abc',
			success: true,
		});
	});

	it('keeps the success ack for an ordinary delivery', async () => {
		const ack = await processCorsair(
			corsairReturning({ success: true, data: { received: true } }),
			{ headers: {}, body: delivery },
			{ allowUnsignedTunnel: true },
		);
		expect(ack.webhookResponse?.body).toEqual({ success: true });
	});
});
