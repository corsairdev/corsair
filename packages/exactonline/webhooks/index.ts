import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { ExactOnlineContext } from '../index';
import { protectExactOnlineOutput } from '../privacy';

const content = z.looseObject({
	Topic: z.string().min(1),
	Action: z.string().min(1),
	Key: z.string().min(1),
	Division: z.number().int().positive(),
	ClientId: z.string().min(1),
});
const notification = z.looseObject({ Content: content, HashCode: z.string() });
type Notification = z.infer<typeof notification>;

export function exactOnlineTenantMatch(request: RawWebhookRequest) {
	const id = notification.safeParse(request.body).data?.Content.Division;
	return id ? { linkType: 'webhook_division', externalId: String(id) } : null;
}

/** Capture the top-level Content object's source, preserving whitespace and key order. */
function contentBytes(raw: string): string | undefined {
	const tokens = /"(?:\\.|[^"\\])*"|[{}\[\]:,]|[^\s{}\[\]:,"]+/gu;
	let depth = 0;
	let start: number | undefined;
	let result: string | undefined;
	let previous: string | undefined;
	let field = false;
	for (const match of raw.matchAll(tokens)) {
		const text = match[0];
		if (
			depth === 1 &&
			(previous === '{' || previous === ',') &&
			text.startsWith('"')
		) {
			field = JSON.parse(text) === 'Content';
		}
		if (text === '{' || text === '[') {
			if (depth === 1 && previous === ':' && field && text === '{')
				start = match.index;
			depth++;
		}
		if (text === '}' || text === ']') {
			depth--;
			if (depth === 1 && start !== undefined) {
				if (result !== undefined) return undefined;
				result = raw.slice(start, match.index + 1);
				start = undefined;
			}
		}
		previous = text;
	}
	return result;
}

function register(topic: string) {
	const payload = notification.extend({
		Content: content.extend({ Topic: z.literal(topic) }),
	});
	const handler: CorsairWebhook<
		ExactOnlineContext,
		Notification,
		z.infer<typeof content>
	> = {
		match: ({ body }) => payload.safeParse(body).success,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Exact Online event',
				};
			if (request.hubVerified !== true) {
				const bytes = request.rawBody
					? contentBytes(request.rawBody)
					: undefined;
				const hash = parsed.data.HashCode;
				if (!bytes || !ctx.key || !/^[a-f0-9]{64}$/i.test(hash)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Exact Online signature',
					};
				}
				const expected = createHmac('sha256', ctx.key).update(bytes).digest();
				if (!timingSafeEqual(expected, Buffer.from(hash, 'hex'))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Exact Online signature',
					};
				}
				const division = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_division?.(),
				);
				if (
					division
						? division !== String(parsed.data.Content.Division)
						: (ctx.tenantId ?? 'default') !== 'default'
				)
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook does not match this account',
					};
			}
			const safe = content.parse(protectExactOnlineOutput(parsed.data.Content));
			return { success: true, data: safe };
		},
	};
	return {
		handler,
		schema: {
			description: `Exact Online reports changes to ${topic}.`,
			payload,
			response: content,
		},
	};
}

const accounts = register('Accounts');
const contacts = register('Contacts');
const items = register('Items');
const stockPositions = register('StockPositions');
const financialTransactions = register('FinancialTransactions');
const goodsDeliveries = register('GoodsDeliveries');

export const exactOnlineWebhooks = {
	accounts: { changed: accounts.handler },
	contacts: { changed: contacts.handler },
	items: { changed: items.handler },
	stockPositions: { changed: stockPositions.handler },
	financialTransactions: { changed: financialTransactions.handler },
	goodsDeliveries: { changed: goodsDeliveries.handler },
};
export const exactOnlineWebhookSchemas = {
	'accounts.changed': accounts.schema,
	'contacts.changed': contacts.schema,
	'items.changed': items.schema,
	'stockPositions.changed': stockPositions.schema,
	'financialTransactions.changed': financialTransactions.schema,
	'goodsDeliveries.changed': goodsDeliveries.schema,
};
