import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { lovable } from './index';
import { lovableSignatureMac, verifyLovableSignature } from './webhooks';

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

	it('ignores the message hook', async () => {
		const corsair = createCorsair({
			plugins: [lovable({ webhookSecret: secret })],
		});
		const raw = JSON.stringify({
			type: 'message.before_submit.v1',
			id: 'evt_hook',
			data: { text: 'hello' },
		});
		const mac = createHmac('sha256', Buffer.from(secret.slice(6), 'base64'))
			.update(`msg.1.${raw}`)
			.digest('base64');
		const result = await processWebhook(
			corsair,
			{
				'webhook-id': 'msg',
				'webhook-timestamp': '1',
				'webhook-signature': `v1,${mac}`,
			},
			raw,
		);
		expect(result.plugin).toBeNull();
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
});
