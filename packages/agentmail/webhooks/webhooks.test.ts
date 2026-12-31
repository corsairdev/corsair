import { createHmac } from 'node:crypto';
import type { WebhookContractRequest } from 'corsair/core';
import { agentMailEvents } from '../endpoints/generated/events';
import { agentmail } from '../index';
import { messageReceived as received } from './examples';
import {
	agentMailWebhookSchemas,
	agentMailWebhooks,
	agentMailWebhookContract as contract,
	matchAgentMailPluginWebhook,
} from './index';

const SECRET_BYTES = Buffer.from('agentmail-test-secret-0123456789');
const SECRET = `whsec_${SECRET_BYTES.toString('base64')}`;
const { message } = received;

function delivery(
	payload: object = received,
	seconds = Math.floor(Date.now() / 1000),
): WebhookContractRequest {
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', SECRET_BYTES)
		.update(`msg_1.${seconds}.${rawBody}`)
		.digest('base64');
	return {
		headers: {
			'svix-id': 'msg_1',
			'svix-timestamp': String(seconds),
			'svix-signature': `v1,${signature}`,
		},
		rawBody,
		query: {},
		url: 'https://hub.example/wh',
	};
}

describe('AgentMail webhook contract', () => {
	it('is on the plugin, so Hub accepts its deliveries', () => {
		expect(agentmail({}).webhookContract).toBe(contract);
	});

	it('accepts a signed delivery and refuses forged, changed and old ones', async () => {
		expect(await contract.verify(delivery(), SECRET)).toBe(true);
		expect(
			await contract.verify(
				delivery(),
				`whsec_${Buffer.from('other').toString('base64')}`,
			),
		).toBe(false);
		expect(
			await contract.verify({ ...delivery(), rawBody: '{}' }, SECRET),
		).toBe(false);
		expect(
			await contract.verify(
				delivery(received, Math.floor(Date.now() / 1000) - 3600),
				SECRET,
			),
		).toBe(false);
	});

	it('names every documented event by its path in the plugin', () => {
		for (const [type, path] of agentMailEvents) {
			const [group = '', action = ''] = path.split('.');
			expect(
				contract.eventName(delivery({ type: 'event', event_type: type })),
			).toBe(path);
			expect(
				(
					agentMailWebhooks as unknown as Record<
						string,
						Record<string, unknown>
					>
				)[group]?.[action],
			).toBeDefined();
			expect(agentMailWebhookSchemas[path]?.payload).toBeDefined();
		}
		expect(contract.eventName(delivery({ type: 'email.sent' }))).toBeNull();
	});

	it("leaves another Svix sender's deliveries alone", () => {
		const headers = { 'svix-signature': 'v1,abc' };
		expect(
			matchAgentMailPluginWebhook({ headers, body: JSON.stringify(received) }),
		).toBe(true);
		expect(
			matchAgentMailPluginWebhook({ headers, body: { type: 'email.sent' } }),
		).toBe(false);
	});
});

describe('message.received', () => {
	// `unknown`: the handler gets a small stand-in for core's context and request.
	const run = (
		request: WebhookContractRequest & { hubVerified?: true },
		saved: string[] = [],
	) =>
		(
			agentMailWebhooks.message.received.handler as unknown as (
				ctx: unknown,
				request: unknown,
			) => Promise<{
				success: boolean;
				statusCode?: number;
				data?: object;
				corsairEntityId?: string;
			}>
		)(
			{
				key: SECRET,
				$getAccountId: async () => 'test',
				database: undefined,
				db: {
					messages: {
						upsertByEntityId: async (id: string) => {
							saved.push(id);
							return { id: `row-${id}` };
						},
					},
				},
			},
			{ ...request, payload: JSON.parse(request.rawBody) },
		);

	it('hands over the email and saves it', async () => {
		const saved: string[] = [];
		const result = await run(delivery(), saved);
		expect(result).toMatchObject({
			success: true,
			corsairEntityId: `row-${message.message_id}`,
			data: received,
		});
		expect(saved).toEqual([message.message_id]);
	});

	it('refuses a forged one, and trusts one that Hub has checked', async () => {
		const forged = { ...delivery(), headers: {} };
		expect(await run(forged)).toMatchObject({
			success: false,
			statusCode: 401,
		});
		expect(await run({ ...forged, hubVerified: true })).toMatchObject({
			success: true,
		});
	});

	it('keeps an event whose fields AgentMail changed, and logs which', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const changed = { ...received, message: { ...message, size: 'big' } };
		expect(await run(delivery(changed))).toMatchObject({
			success: true,
			data: { message: { size: 'big' } },
		});
		expect(String(warn.mock.calls[0]?.[0])).toContain('message.size');
		warn.mockRestore();
	});
});

describe('subscribing with the account key', () => {
	const hook = {
		webhook_id: 'ep_1',
		url: 'https://hub.example/wh/1',
		enabled: true,
		event_types: agentMailEvents.map(([type]) => type),
		secret: SECRET,
	};
	const ctx = { key: 'am_us_1' };
	const request = { target: hook.url, secret: 'unused', resource: '' };
	const realFetch = global.fetch;
	let calls: {
		method: string;
		path: string;
		body?: { event_types?: string[] };
	}[];

	// `unknown`: the stand-in API answers with whatever a test gives it.
	function api(
		route: (
			method: string,
			path: string,
			body?: { event_types?: string[] },
		) => [number, unknown],
	) {
		calls = [];
		global.fetch = (async (url: string | URL, init: RequestInit = {}) => {
			const { pathname } = new URL(String(url));
			const method = init.method ?? 'GET';
			const body = init.body ? JSON.parse(String(init.body)) : undefined;
			calls.push({ method, path: pathname, body });
			const [status, reply] = route(method, pathname, body);
			return new Response(status === 204 ? null : JSON.stringify(reply), {
				status,
				headers: { 'content-type': 'application/json' },
			});
		}) as typeof fetch;
	}
	afterEach(() => {
		global.fetch = realFetch;
	});

	it('makes a webhook for every event but spam, blocked and unauthenticated mail', async () => {
		api((method) => (method === 'GET' ? [200, { webhooks: [] }] : [200, hook]));
		expect(await contract.subscribe?.(ctx, request)).toEqual({
			vendorId: 'ep_1',
			secret: SECRET,
		});
		const asked = calls.at(-1)?.body?.event_types ?? [];
		expect(asked).toContain('message.received');
		expect(asked).toContain('calendar.event.created');
		expect(asked.some((type) => type.startsWith('message.received.'))).toBe(
			false,
		);
	});

	it('asks for email events alone when the key may not hear the rest', async () => {
		api((method, _path, body) => {
			if (method === 'GET') return [200, { webhooks: [] }];
			return body?.event_types?.includes('domain.verified')
				? [403, { code: 'missing_permission', message: 'Forbidden' }]
				: [200, hook];
		});
		expect(await contract.subscribe?.(ctx, request)).toMatchObject({
			vendorId: 'ep_1',
		});
		expect(calls.at(-1)?.body?.event_types).toContain('message.received');
	});

	it.each([
		['GET', undefined, 'webhook_read'],
		['POST', undefined, 'webhook_create'],
		['PATCH', undefined, 'webhook_update'],
		[
			'POST',
			"This API key does not have the 'message_read' permission.",
			'message_read',
		],
	])(
		'names the missing permission when %s is refused',
		async (refused, fix, scope) => {
			const paused = { ...hook, enabled: false };
			const list =
				refused === 'PATCH' ? [{ webhook_id: 'ep_1', url: hook.url }] : [];
			api((method, path) => {
				if (method === refused)
					return [
						403,
						{ code: 'missing_permission', message: 'Forbidden', fix },
					];
				return [200, path.endsWith('/webhooks') ? { webhooks: list } : paused];
			});
			await expect(contract.subscribe?.(ctx, request)).rejects.toMatchObject({
				code: 'missing_scope',
				scope,
			});
		},
	);

	it('keeps the words of any other refusal', async () => {
		api(() => [403, { message: 'Forbidden' }]);
		await expect(contract.subscribe?.(ctx, request)).rejects.toThrow(
			'does not accept this API key',
		);
	});

	it('takes over the webhook it made before', async () => {
		api((_method, path) =>
			path.endsWith('/webhooks')
				? [200, { webhooks: [{ webhook_id: 'ep_1', url: hook.url }] }]
				: [200, hook],
		);
		await contract.subscribe?.(ctx, request);
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	});

	it('adds the events a wider key may hear, when the person reconnects', async () => {
		const mailOnly = {
			...hook,
			event_types: hook.event_types.filter(
				(type) => type.startsWith('message.') && !type.includes('.security.'),
			),
		};
		api(() => [200, mailOnly]);
		await contract.subscribe?.(ctx, {
			...request,
			current: { vendorId: 'ep_1' },
		});
		const change = calls.find(({ method }) => method === 'PATCH');
		expect(change?.body?.event_types).toContain('calendar.event.created');
	});

	it('keeps a working webhook as it is when the extra events are refused', async () => {
		const mailOnly = {
			...hook,
			event_types: hook.event_types.filter(
				(type) => type.startsWith('message.') && !type.includes('.security.'),
			),
		};
		api((method) =>
			method === 'PATCH'
				? [403, { code: 'missing_permission', message: 'Forbidden' }]
				: [200, mailOnly],
		);
		expect(
			await contract.subscribe?.(ctx, {
				...request,
				current: { vendorId: 'ep_1' },
			}),
		).toEqual({ vendorId: 'ep_1', secret: SECRET });
		expect(calls.map(({ method }) => method)).toEqual(['GET', 'PATCH']);
	});

	it('treats a webhook that is already gone as removed', async () => {
		api(() => [404, { code: 'not_found', message: 'Webhook not found' }]);
		await expect(
			contract.unsubscribe?.(ctx, { vendorId: 'ep_1', resource: '' }),
		).resolves.toBeUndefined();
	});
});
