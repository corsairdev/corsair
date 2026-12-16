import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { PrintfulContext } from '../index';
import { printful } from '../index';
import { eventData } from './event-data';
import {
	matchPrintfulWebhook,
	printfulWebhooks,
	protectPrintfulWebhookHooks,
} from './index';

const secret = Buffer.from('fixture-secret').toString('hex');
const ctx = { key: secret } as PrintfulContext;
type Schema = {
	type?: string;
	enum?: readonly unknown[];
	properties?: Readonly<Record<string, Schema>>;
	items?: Schema;
	allOf?: readonly Schema[];
};

function sample(schema: Schema): unknown {
	if (schema.enum?.length) return schema.enum[0];
	if (schema.allOf?.[0]) return sample(schema.allOf[0]);
	if (schema.properties)
		return Object.fromEntries(
			Object.entries(schema.properties).map(([key, value]) => [
				key,
				sample(value),
			]),
		);
	if (schema.type === 'array') return [];
	if (schema.type === 'integer' || schema.type === 'number') return 1;
	if (schema.type === 'boolean') return false;
	if (schema.type === 'string') return 'fixture';
	return {};
}

it.each(Object.keys(eventData) as (keyof typeof eventData)[])(
	'%s validates raw signatures and parses data',
	async (name) => {
		const payload = {
			type: name,
			occurred_at: '2026-12-08T12:00:00Z',
			retries: 0,
			store_id: 42,
			data: sample(eventData[name] as Schema),
		};
		const rawBody = JSON.stringify(payload, null, 2);
		const headers = {
			'X-PF-Webhook-Public-Key': 'fixture-public-key',
			'X-PF-Webhook-Signature': createHmac('sha256', Buffer.from(secret, 'hex'))
				.update(rawBody)
				.digest('hex'),
		};
		const handler = printfulWebhooks.events[name];
		expect(matchPrintfulWebhook({ body: rawBody, headers })).toBe(true);
		expect(handler.match({ body: payload, headers })).toBe(true);
		await expect(
			handler.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: payload });
		const deliveredFromHub = await handler.handler({} as PrintfulContext, {
			hubVerified: true,
			headers: {},
			payload: payload,
		});
		expect(deliveredFromHub).toMatchObject({ success: true, data: payload });
		expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
		await expect(
			handler.handler(ctx, { headers, payload, rawBody: rawBody + ' ' }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('prevents user before hooks from running on an invalid delivery', async () => {
	const before = jest.fn((hookCtx, request) => ({
		ctx: hookCtx,
		args: request,
	}));
	const hook = protectPrintfulWebhookHooks({
		events: { order_created: { before } },
	})?.events?.order_created;
	const payload = {
		type: 'order_created' as const,
		occurred_at: '2023-04-04T12:36:42Z',
		retries: 0,
		store_id: 123456,
		data: { order: { id: 11111, external_id: null, status: 'pending' } },
	};
	const rawBody = JSON.stringify(payload);
	const headers = {
		'X-PF-Webhook-Signature': createHmac('sha256', Buffer.from(secret, 'hex'))
			.update(rawBody)
			.digest('hex'),
	};
	await hook?.before?.(ctx, { headers, payload, rawBody: rawBody + ' ' });
	expect(before).not.toHaveBeenCalled();
	await hook?.before?.(ctx, { headers, payload, rawBody });
	expect(before).toHaveBeenCalledTimes(1);
});

it('preserves after methods inherited from a class', () => {
	class EventHook {
		readonly called = jest.fn();
		before(): never {
			throw new Error('This test only exercises the after hook');
		}
		after() {
			this.called();
		}
	}
	const original = new EventHook();
	const hook = protectPrintfulWebhookHooks({
		events: { order_created: original },
	})?.events?.order_created;
	expect(hook?.after).toEqual(expect.any(Function));
	Reflect.apply(hook!.after!, undefined, []);
	expect(original.called).toHaveBeenCalledTimes(1);
});

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

it.each(Object.keys(eventData) as (keyof typeof eventData)[])(
	'routes a Hub retry of events.%s that carries no signature headers',
	async (name) => {
		const payload = {
			type: name,
			occurred_at: '2026-12-08T12:00:00Z',
			retries: 0,
			store_id: 42,
			data: sample(eventData[name] as Schema),
		};
		const headers = Object.fromEntries(
			Object.entries({
				'content-type': 'application/json',
				'x-pf-webhook-public-key': 'fixture-public-key',
				'x-pf-webhook-signature': 'a'.repeat(64),
			}).filter(([header]) => !HUB_UNSTORED_HEADER.test(header)),
		);
		const result = await processWebhook(
			createCorsair({ plugins: [printful()] }),
			headers,
			JSON.stringify(payload),
			undefined,
			{ plugin: 'printful', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'printful',
			action: `events.${name}`,
			response: { success: true },
		});
	},
);
