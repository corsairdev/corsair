import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoExpenseContext } from '../index';

const signatureHeader = 'x-zoho-webhook-signature';

// Workflow authors choose which fields their notifications contain.
export const workflowPayloadSchema = z.record(z.string(), z.json());
type WorkflowPayload = z.infer<typeof workflowPayloadSchema>;

export function matchesExpenseWorkflow(request: RawWebhookRequest): boolean {
	return (
		getHeader(request.headers, 'x-corsair-webhook-provider') === 'zohoexpense'
	);
}

export function matchExpenseTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.organization_id;
	return typeof id === 'string' && /^\d+$/.test(id)
		? { linkType: 'organization_id', externalId: id }
		: null;
}

function signingInput(
	request: WebhookRequest<unknown>,
): { message: string; payload: unknown } | undefined {
	const { query, rawBody } = request;
	if (!rawBody) return undefined;

	const values = new Map<string, string>();
	function add(key: string, value: string): boolean {
		if (values.has(key)) return false;
		values.set(key, value);
		return true;
	}
	for (const [key, value] of Object.entries(query ?? {})) {
		if (typeof value !== 'string' || !add(key, value)) return undefined;
	}

	let json = '';
	let payload: unknown;
	const mediaType = getHeader(request.headers, 'content-type')
		?.split(';')[0]
		?.trim()
		.toLowerCase();
	if (mediaType === 'application/x-www-form-urlencoded') {
		const form = new URLSearchParams(rawBody);
		for (const [key, value] of form) {
			if (!add(key, value)) return undefined;
		}
		payload = Object.fromEntries(form);
	} else if (mediaType === 'application/json') {
		json = rawBody;
		try {
			payload = JSON.parse(rawBody);
		} catch {
			// The body must still pass signature verification before it receives a parse error.
			payload = undefined;
		}
	} else {
		return undefined;
	}

	const pairs = [...values.keys()]
		.sort()
		.map((key) => key + values.get(key))
		.join('');
	return { message: pairs + json, payload };
}

export const workflowEvent: CorsairWebhook<
	ZohoExpenseContext,
	WorkflowPayload,
	WorkflowPayload
> = {
	match: matchesExpenseWorkflow,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, signatureHeader);
		const input = signingInput(request);
		if (request.hubVerified !== true) {
			if (
				!ctx.key ||
				!input ||
				!signature ||
				!/^[A-Za-z0-9+/]{43}=$/.test(signature)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Webhook signature required',
				};
			}
			const expected = createHmac('sha256', ctx.key)
				.update(input.message)
				.digest();
			const provided = Buffer.from(signature, 'base64');
			if (!timingSafeEqual(expected, provided)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
		}
		const payload = workflowPayloadSchema.safeParse(
			input?.payload ?? request.payload,
		);
		if (!payload.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Zoho Expense workflow event',
			};
		}
		await logEventFromContext(
			ctx,
			'zohoexpense.webhook.workflows.event',
			{},
			'completed',
		);
		return { success: true, data: payload.data };
	},
};
