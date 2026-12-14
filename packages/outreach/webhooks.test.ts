import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { OutreachContext } from './index';
import { outreach } from './index';
import {
	matchOutreachWebhook,
	OUTREACH_WEBHOOK_EVENTS,
	outreachWebhookSchemas,
	outreachWebhooksNested,
	verifyOutreachSignature,
} from './webhooks';

// Outreach signs a delivery with `Outreach-Webhook-Signature`, the hex HMAC-SHA256 of the raw
// body keyed with the webhook's secret (developers.outreach.io/api/webhooks, Authenticity
// validation). Outreach publishes no test vector, so the samples are signed here.
const SECRET = 'whsec-outreach-acme-6b21';
const OTHER = 'whsec-outreach-globex-90fd';

// The docs' payload version 1 example (task.completed).
const taskCompleted = JSON.stringify({
	data: {
		type: 'task',
		id: 1,
		attributes: {
			completed: true,
			completedAt: '2017-01-01T00:00:00',
			state: 'completed',
		},
	},
	meta: { deliveredAt: '2017-01-01T00:00:01', eventName: 'task.completed' },
});

// The docs' payload version 2 example: `beforeUpdate` holds the old values.
const taskCompletedV2 = JSON.stringify({
	data: {
		type: 'task',
		id: 1,
		attributes: {
			completed: true,
			completedAt: '2017-01-01T00:00:00',
			state: 'completed',
		},
	},
	beforeUpdate: {
		type: 'task',
		id: 1,
		attributes: { completed: false, completedAt: null, state: 'in progress' },
	},
	meta: { deliveredAt: '2017-01-01T00:00:01', eventName: 'task.completed' },
});

const prospectDestroyed = JSON.stringify({
	data: {
		type: 'prospect',
		id: 42,
		attributes: { firstName: 'Sally', lastName: 'Ng' },
		relationships: { account: { data: { type: 'account', id: 7 } } },
	},
	meta: {
		deliveredAt: '2026-11-30T10:00:01',
		eventName: 'prospect.destroyed',
	},
});

const kaiaRecording = JSON.stringify({
	data: {
		type: 'kaiaRecording',
		id: 9,
		attributes: {
			title: 'Discovery call',
			transcriptUrl: 'https://transcripts.outreach.example/t/9?sig=abc',
		},
	},
	meta: {
		deliveredAt: '2026-11-30T10:00:01',
		eventName: 'kaiaRecording.created',
	},
});

function sign(body: string, secret = SECRET) {
	return createHmac('sha256', secret).update(body).digest('hex');
}

function deliver(
	body: string,
	headers: Record<string, string>,
	options: { hubVerified?: boolean; webhookSecret?: string } = {},
) {
	return processWebhook(
		createCorsair({
			plugins: [outreach({ webhookSecret: options.webhookSecret ?? SECRET })],
		}),
		{ 'content-type': 'application/json', ...headers },
		body,
		undefined,
		{
			plugin: 'outreach',
			...(options.hubVerified ? { hubVerified: true } : {}),
		},
	);
}

function request(body: string, secret: string) {
	return {
		headers: {
			'content-type': 'application/json',
			'outreach-webhook-signature': sign(body, secret),
		} as Record<string, string>,
		body,
		rawBody: body,
		payload: JSON.parse(body) as unknown,
	};
}

function ctx(key: string): OutreachContext {
	// `unknown` because a webhook handler reads only `key` from its context.
	return { key } as unknown as OutreachContext;
}

describe('signature', () => {
	it('accepts the hex HMAC-SHA256 of the raw body, in either hex case', () => {
		expect(
			verifyOutreachSignature(
				{
					headers: { 'Outreach-Webhook-Signature': sign(taskCompleted) },
					rawBody: taskCompleted,
				},
				SECRET,
			),
		).toBe(true);
		expect(
			verifyOutreachSignature(
				{
					headers: {
						'outreach-webhook-signature': sign(taskCompleted).toUpperCase(),
					},
					rawBody: taskCompleted,
				},
				SECRET,
			),
		).toBe(true);
	});

	it('refuses a changed body, another secret, no header or no secret', () => {
		const signature = sign(taskCompleted);
		expect(
			verifyOutreachSignature(
				{
					headers: { 'outreach-webhook-signature': signature },
					rawBody: taskCompleted.replace('completed"', 'pending"'),
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifyOutreachSignature(
				{
					headers: { 'outreach-webhook-signature': signature },
					rawBody: taskCompleted,
				},
				OTHER,
			),
		).toBe(false);
		expect(
			verifyOutreachSignature({ headers: {}, rawBody: taskCompleted }, SECRET),
		).toBe(false);
		expect(
			verifyOutreachSignature(
				{
					headers: { 'outreach-webhook-signature': signature },
					rawBody: taskCompleted,
				},
				'',
			),
		).toBe(false);
	});
});

describe('deliveries', () => {
	it('routes a signed task.completed delivery by its eventName', async () => {
		const result = await deliver(taskCompleted, {
			'outreach-webhook-signature': sign(taskCompleted),
		});
		expect(result).toMatchObject({
			plugin: 'outreach',
			action: 'task.completed',
			response: { success: true },
		});
	});

	it('keeps beforeUpdate on a payload version 2 delivery', async () => {
		const handled = await outreachWebhooksNested.task.completed.handler(
			ctx(SECRET),
			request(taskCompletedV2, SECRET),
		);
		expect(handled).toMatchObject({
			success: true,
			data: {
				data: { type: 'task', id: 1, attributes: { state: 'completed' } },
				beforeUpdate: { attributes: { state: 'in progress' } },
				meta: { eventName: 'task.completed' },
			},
		});
	});

	it('hands back a destroyed prospect with its last relationships', async () => {
		const result = await deliver(prospectDestroyed, {
			'outreach-webhook-signature': sign(prospectDestroyed),
		});
		expect(result).toMatchObject({
			action: 'prospect.destroyed',
			response: { success: true },
		});
	});

	it("drops a Kaia recording's self-authenticating transcriptUrl", async () => {
		const handled = await outreachWebhooksNested.kaiaRecording.created.handler(
			ctx(SECRET),
			request(kaiaRecording, SECRET),
		);
		expect(handled).toMatchObject({
			success: true,
			data: { data: { attributes: { title: 'Discovery call' } } },
		});
		expect(JSON.stringify(handled)).not.toContain('transcriptUrl');
		expect(JSON.stringify(handled)).not.toContain('sig=abc');
	});

	it('refuses an unsigned or wrongly signed delivery with 401', async () => {
		const unsigned: Array<Record<string, string>> = [
			{},
			{ 'outreach-webhook-signature': sign(taskCompleted, OTHER) },
		];
		for (const headers of unsigned) {
			const result = await deliver(taskCompleted, headers);
			expect(result.response).toEqual({
				success: false,
				statusCode: 401,
				error: 'Invalid Outreach-Webhook-Signature',
			});
		}
	});

	it('refuses every delivery when no webhook secret is set', async () => {
		const handled = await outreachWebhooksNested.task.completed.handler(
			ctx(''),
			request(taskCompleted, SECRET),
		);
		expect(handled).toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid Outreach-Webhook-Signature',
		});
	});

	it('skips its own signature check for a Hub-verified delivery, with no secret', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [outreach()] }),
			{ 'content-type': 'application/json' },
			taskCompleted,
			undefined,
			{ plugin: 'outreach', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: 'task.completed',
			response: { success: true },
		});
	});

	it('routes by ?tenantId=: each tenant accepts only its own secret (X55)', async () => {
		// The payload names no Outreach org or webhook, so each tenant's webhook URL carries
		// `?tenantId=<tenant>`; the key builder then gives the handler that tenant's stored
		// secret. The webhookSecret option is the default tenant's only.
		const keyBuilder = outreach({ webhookSecret: 'default-secret' })
			.keyBuilder as unknown as (
			ctx: unknown,
			source: 'webhook',
		) => Promise<string>;
		const secretOf = (tenantId: string, stored: string) =>
			keyBuilder(
				{
					tenantId,
					keys: { get_webhook_signature: () => Promise.resolve(stored) },
				},
				'webhook',
			);
		const acme = await secretOf('acme', SECRET);
		const globex = await secretOf('globex', OTHER);
		expect([acme, globex]).toEqual([SECRET, OTHER]);
		const toAcme = request(taskCompleted, SECRET);
		await expect(
			outreachWebhooksNested.task.completed.handler(ctx(acme), toAcme),
		).resolves.toMatchObject({ success: true });
		await expect(
			outreachWebhooksNested.task.completed.handler(ctx(globex), toAcme),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
});

describe('matching', () => {
	it('has one webhook and one schema per documented resource and action', () => {
		const names = Object.entries(OUTREACH_WEBHOOK_EVENTS).flatMap(
			([resource, actions]) => actions.map((action) => `${resource}.${action}`),
		);
		expect(names).toHaveLength(42);
		expect(Object.keys(outreachWebhookSchemas).sort()).toEqual(
			[...names].sort(),
		);
		// `unknown` because the walk reads the nested webhooks by name.
		const nested = outreachWebhooksNested as unknown as Record<
			string,
			Record<string, unknown>
		>;
		for (const name of names) {
			const [resource, action] = name.split('.') as [string, string];
			expect([name, typeof nested[resource]?.[action]]).toEqual([
				name,
				'object',
			]);
		}
	});

	it('matches each event on the body alone and only its own eventName', () => {
		const completed = { headers: {}, body: taskCompleted };
		expect(outreachWebhooksNested.task.completed.match(completed)).toBe(true);
		expect(outreachWebhooksNested.task.updated.match(completed)).toBe(false);
		expect(outreachWebhooksNested.prospect.destroyed.match(completed)).toBe(
			false,
		);
	});

	it('claims a delivery by its signature header or an Outreach event body', () => {
		expect(matchOutreachWebhook({ headers: {}, body: taskCompleted })).toBe(
			true,
		);
		expect(
			matchOutreachWebhook({
				headers: { 'outreach-webhook-signature': 'a'.repeat(64) },
				body: '{}',
			}),
		).toBe(true);
		expect(
			matchOutreachWebhook({
				headers: {},
				body: JSON.stringify({
					data: { type: 'task', id: 1 },
					meta: { eventName: 'task.archived' },
				}),
			}),
		).toBe(false);
		expect(
			matchOutreachWebhook({ headers: {}, body: '{"event":"push"}' }),
		).toBe(false);
	});
});
