import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AdyenContext } from '../index';
import { adyenEvents } from './events';

const standardCodes = new Set<string>(adyenEvents.standard);
const managementCodes = new Set<string>([
	...adyenEvents.management,
	...adyenEvents.tokenization,
	...adyenEvents.notices,
]);
const itemSchema = z
	.object({
		pspReference: z.string(),
		originalReference: z.string().nullish(),
		merchantAccountCode: z.string(),
		merchantReference: z.string(),
		amount: z
			.object({ value: z.number().int(), currency: z.string() })
			.passthrough(),
		eventCode: z.string(),
		success: z.union([z.boolean(), z.literal('true'), z.literal('false')]),
		additionalData: z
			.object({ hmacSignature: z.string().optional() })
			.passthrough()
			.optional(),
	})
	.passthrough();
const standardSchema = z
	.object({
		live: z
			.union([z.boolean(), z.literal('true'), z.literal('false')])
			.nullish(),
		notificationItems: z
			.array(z.object({ NotificationRequestItem: itemSchema }).passthrough())
			.min(1),
	})
	.passthrough();
const typedManagement = z
	.object({
		type: z.string(),
		createdAt: z.string().nullish(),
		environment: z.string().nullish(),
		data: z.record(z.string(), z.unknown()),
	})
	.passthrough();

const terminalAssignment = z
	.object({
		assignedToAccount: z.string(),
		uniqueTerminalId: z.string(),
		eventDate: z.string(),
		pspReference: z.string(),
	})
	.passthrough();
const managementSchema = z.union([typedManagement, terminalAssignment]);
function managementEvent(payload: Management) {
	const typed = typedManagement.safeParse(payload);
	return typed.success
		? managementCodes.has(typed.data.type)
		: terminalAssignment.safeParse(payload).success;
}

type Standard = z.infer<typeof standardSchema>;
type Management = z.infer<typeof managementSchema>;
type Item = z.infer<typeof itemSchema>;

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
function standardAccount(payload: Standard) {
	const accounts = new Set(
		payload.notificationItems.map(
			({ NotificationRequestItem: item }) => item.merchantAccountCode,
		),
	);
	return accounts.size === 1
		? payload.notificationItems[0]?.NotificationRequestItem.merchantAccountCode
		: undefined;
}
function standardMatches(request: RawWebhookRequest) {
	const data = standardSchema.safeParse(decode(request.body));
	return (
		data.success &&
		Boolean(standardAccount(data.data)) &&
		data.data.notificationItems.every(({ NotificationRequestItem: item }) =>
			standardCodes.has(item.eventCode),
		)
	);
}
function managementMatches(request: RawWebhookRequest) {
	const data = managementSchema.safeParse(decode(request.body));
	return data.success && managementEvent(data.data);
}
export function matchAdyenWebhook(request: RawWebhookRequest) {
	return standardMatches(request) || managementMatches(request);
}
export function matchAdyenTenant(request: RawWebhookRequest) {
	const body = decode(request.body);
	const standard = standardSchema.safeParse(body);
	const account = standard.success ? standardAccount(standard.data) : undefined;
	if (account && standardMatches(request))
		return { linkType: 'merchant_account', externalId: account };
	const management = managementSchema.safeParse(body);
	if (!management.success || !managementMatches(request)) return null;
	const terminal = terminalAssignment.safeParse(management.data);
	if (terminal.success)
		return {
			linkType: 'merchant_account',
			externalId: terminal.data.assignedToAccount,
		};
	const typed = typedManagement.safeParse(management.data);
	if (!typed.success) return null;
	const callback = request.query?.adyenAccount;
	if (
		typeof callback === 'string' &&
		/^[A-Za-z0-9_-]{32,128}$/.test(callback)
	) {
		return { linkType: 'adyen_callback_id', externalId: callback };
	}
	for (const key of [
		'merchantId',
		'merchantAccount',
		'companyId',
		'companyAccount',
		'accountId',
	]) {
		const value = typed.data.data[key];
		if (typeof value === 'string' && value) {
			return {
				linkType: key.toLowerCase().startsWith('merchant')
					? 'merchant_account'
					: 'adyen_account',
				externalId: value,
			};
		}
	}
	return null;
}

function standardSource(item: Item) {
	return [
		item.pspReference,
		item.originalReference ?? '',
		item.merchantAccountCode,
		item.merchantReference,
		item.amount.value,
		item.amount.currency,
		item.eventCode,
		item.success,
	]
		.map(String)
		.join(':');
}
function valid(secret: string, payload: string, signature: string | undefined) {
	if (
		!/^[a-f0-9]{64}$/i.test(secret) ||
		!signature ||
		!/^[a-zA-Z0-9+/]{43}=$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', Buffer.from(secret, 'hex'))
		.update(payload)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'base64'));
}

const standard: CorsairWebhook<AdyenContext, unknown, Standard> = {
	match: standardMatches,
	handler: async (ctx, request) => {
		const result = standardSchema.safeParse(
			decode(request.rawBody ?? request.payload),
		);
		if (!result.success || !standardAccount(result.data)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Malformed or mixed-merchant Adyen webhook',
			};
		}
		const checks = result.data.notificationItems.every(
			({ NotificationRequestItem: item }) =>
				standardCodes.has(item.eventCode) &&
				(request.hubVerified === true ||
					valid(
						ctx.key,
						standardSource(item),
						item.additionalData?.hmacSignature,
					)),
		);
		return checks
			? {
					success: true,
					statusCode: request.hubVerified === true ? 200 : 202,
					data: result.data,
				}
			: {
					success: false,
					statusCode: 401,
					error: 'Invalid Adyen Standard webhook signature',
				};
	},
};

const management: CorsairWebhook<AdyenContext, unknown, Management> = {
	match: managementMatches,
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			(!request.rawBody ||
				header(request.headers, 'protocol')?.toLowerCase() !== 'hmacsha256' ||
				!valid(
					ctx.key,
					request.rawBody,
					header(request.headers, 'hmacsignature'),
				))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Adyen Management webhook signature',
			};
		}
		const result = managementSchema.safeParse(
			decode(request.rawBody ?? request.payload),
		);
		return result.success && managementEvent(result.data)
			? {
					success: true,
					statusCode: request.hubVerified === true ? 200 : 202,
					data: result.data,
				}
			: {
					success: false,
					statusCode: 400,
					error: 'Malformed Adyen Management webhook',
				};
	},
};

export const adyenWebhooks = { notifications: { standard, management } };
export const adyenWebhookSchemas = {
	'notifications.standard': {
		description: 'Verified Adyen Standard payment notification batch.',
		payload: standardSchema,
	},
	'notifications.management': {
		description: 'Verified Adyen Management event.',
		payload: managementSchema,
	},
};
