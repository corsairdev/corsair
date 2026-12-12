import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { DigitsContext } from '../index';
import { protectDigitsWebhook } from '../privacy';
import { eventFields } from './events';

const receipt = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
	api_version: z.string(),
	created: z.union([z.string(), z.number()]),
	entityId: z.string().nullish(),
	entityExternalId: z.string().nullish(),
	data: z.record(z.string(), z.unknown()),
});
type Event = z.infer<typeof receipt>;
type Known = keyof typeof eventFields;

function parse(body: unknown) {
	return receipt.safeParse(body).data;
}

export function digitsWebhookMatcher(request: RawWebhookRequest) {
	const event = parse(request.body);
	return event !== undefined && Object.hasOwn(eventFields, event.type);
}

export function digitsTenantMatcher(request: RawWebhookRequest) {
	const event = parse(request.body);
	return event?.entityId && Object.hasOwn(eventFields, event.type)
		? { linkType: 'webhook_entity_id', externalId: event.entityId }
		: null;
}

function getHeader(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const signature = getHeader(request.headers, 'webhook-signature')?.match(
		/^v1=([a-f0-9]{64})$/i,
	);
	const time = getHeader(request.headers, 'webhook-timestamp');
	if (
		!signature?.[1] ||
		!secret ||
		!time ||
		!/^\d+$/.test(time) ||
		!request.rawBody
	)
		return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > 300) return false;
	const digest = createHmac('sha256', secret)
		.update(`${time}.${request.rawBody}`)
		.digest();
	return timingSafeEqual(digest, Buffer.from(signature[1], 'hex'));
}

function define(type: Known): CorsairWebhook<DigitsContext, Event, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Digits signature.',
				};
			}
			const event = parse(request.payload);
			if (
				!event ||
				event.type !== type ||
				!z
					.record(z.string(), z.unknown())
					.safeParse(event.data[eventFields[type]]).success
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Digits event payload.',
				};
			}
			if (!request.hubVerified && type !== 'webhook.test') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_entity_id?.(),
				);
				const entity =
					stored ??
					(ctx.tenantId === 'default'
						? ctx.options.webhookEntityId
						: undefined);
				if (!entity || entity !== event.entityId) {
					return {
						success: false,
						statusCode: 403,
						error: 'Digits webhook entity does not match this tenant.',
					};
				}
			}
			const data = receipt.parse(protectDigitsWebhook(event));
			for (const key of Object.keys(request.payload)) {
				if (!Object.hasOwn(data, key))
					Reflect.deleteProperty(request.payload, key);
			}
			Object.assign(request.payload, data);
			return { success: true, data };
		},
	};
}

export const digitsWebhooks = {
	webhook: {
		test: define('webhook.test'),
	},
	bills: {
		processing: define('bill.processing'),
		created: define('bill.created'),
		updated: define('bill.updated'),
		sentForApproval: define('bill.sentForApproval'),
		approved: define('bill.approved'),
		rejected: define('bill.rejected'),
		paymentScheduled: define('bill.payment.scheduled'),
		paymentProcessed: define('bill.payment.processed'),
		paymentPaid: define('bill.payment.paid'),
		paymentSettled: define('bill.payment.settled'),
		paymentFailed: define('bill.payment.failed'),
		paymentRefunded: define('bill.payment.refunded'),
		markedAsPaid: define('bill.markedAsPaid'),
		voided: define('bill.voided'),
		deleted: define('bill.deleted'),
		documentProcessed: define('bill.document.processed'),
		documentFailed: define('bill.document.failed'),
		ingestion_failed: define('bill.ingestion_failed'),
	},
	comments: {
		created: define('comment.created'),
		threadResolved: define('comment.thread.resolved'),
		threadMoved: define('comment.thread.moved'),
	},
	reports: {
		published: define('report.published'),
		deleted: define('report.deleted'),
	},
	entities: {
		updated: define('entity.updated'),
	},
};

export const digitsWebhookSchemas = Object.fromEntries([
	[
		'webhook.test',
		{
			description: 'Digits webhook.test event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.processing',
		{
			description: 'Digits bill.processing event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.created',
		{
			description: 'Digits bill.created event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.updated',
		{
			description: 'Digits bill.updated event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.sentForApproval',
		{
			description: 'Digits bill.sentForApproval event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.approved',
		{
			description: 'Digits bill.approved event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.rejected',
		{
			description: 'Digits bill.rejected event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.paymentScheduled',
		{
			description: 'Digits bill.payment.scheduled event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.paymentProcessed',
		{
			description: 'Digits bill.payment.processed event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.paymentPaid',
		{
			description: 'Digits bill.payment.paid event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.paymentSettled',
		{
			description: 'Digits bill.payment.settled event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.paymentFailed',
		{
			description: 'Digits bill.payment.failed event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.paymentRefunded',
		{
			description: 'Digits bill.payment.refunded event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.markedAsPaid',
		{
			description: 'Digits bill.markedAsPaid event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.voided',
		{
			description: 'Digits bill.voided event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.deleted',
		{
			description: 'Digits bill.deleted event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.documentProcessed',
		{
			description: 'Digits bill.document.processed event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.documentFailed',
		{
			description: 'Digits bill.document.failed event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'bills.ingestion_failed',
		{
			description: 'Digits bill.ingestion_failed event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'comments.created',
		{
			description: 'Digits comment.created event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'comments.threadResolved',
		{
			description: 'Digits comment.thread.resolved event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'comments.threadMoved',
		{
			description: 'Digits comment.thread.moved event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'reports.published',
		{
			description: 'Digits report.published event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'reports.deleted',
		{
			description: 'Digits report.deleted event.',
			payload: receipt,
			response: receipt,
		},
	],
	[
		'entities.updated',
		{
			description: 'Digits entity.updated event.',
			payload: receipt,
			response: receipt,
		},
	],
]);
