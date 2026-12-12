import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { maskOutput } from '../client';
import type { DocsAutomatorContext } from '../index';

export const WORKSPACE_HEADER = 'x-corsair-docsautomator-workspace';
export const SECRET_HEADER = 'x-corsair-docsautomator-secret';

const identifier = z
	.string()
	.regex(/^[A-Za-z0-9_.:-]{1,128}$/)
	.optional()
	.catch(undefined);
const correlation = z
	.object({
		recId: identifier,
		pageId: identifier,
		taskId: identifier,
		recordId: identifier,
		rowNumber: z.number().int().positive().optional().catch(undefined),
	})
	.optional()
	.catch(undefined);

const payload = z.object({
	event: z.enum([
		'document.created',
		'document.approval_rejected',
		'esign.session_created',
		'esign.session_completed',
		'esign.session_expired',
		'esign.session_declined',
		'esign.email_sent',
		'esign.email_failed',
		'esign.signer_signed',
		'esign.approval_requested',
		'esign.approval_approved',
		'esign.approval_rejected',
	]),
	documentName: z.string().optional(),
	pdfUrl: z.string().nullish(),
	googleDocUrl: z.string().nullish(),
	signedPdfUrl: z.string().nullish(),
	status: z.string().optional(),
	sessionId: z.string().optional(),
	logId: z.string().optional(),
	webhookParams: correlation,
	additionalParams: correlation,
});

function header(headers: RawWebhookRequest['headers'], name: string) {
	const matching = Object.entries(headers).filter(
		([field]) => field.toLowerCase() === name,
	);
	if (matching.length !== 1) return undefined;
	const value = matching[0]?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function parse(body: unknown) {
	if (typeof body !== 'string') return payload.safeParse(body);
	try {
		return payload.safeParse(JSON.parse(body));
	} catch {
		return payload.safeParse(undefined);
	}
}

export function matchDocsAutomatorTenant(request: RawWebhookRequest) {
	const workspace = header(request.headers, WORKSPACE_HEADER);
	return workspace
		? { linkType: 'webhook_workspace_id', externalId: workspace }
		: null;
}

export function matchDocsAutomatorWebhook(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, SECRET_HEADER) &&
			matchDocsAutomatorTenant(request) &&
			parse(request.body).success,
	);
}

const notification: CorsairWebhook<
	DocsAutomatorContext,
	unknown,
	z.output<typeof payload>
> = {
	match: (request) => parse(request.body).success,
	handler: async (ctx, request) => {
		const event = parse(request.rawBody ?? request.payload);
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid DocsAutomator payload',
			};
		const actual = header(request.headers, SECRET_HEADER);
		if (
			request.hubVerified !== true &&
			(!actual ||
				ctx.key.length < 16 ||
				Buffer.byteLength(actual) !== Buffer.byteLength(ctx.key) ||
				!timingSafeEqual(Buffer.from(actual), Buffer.from(ctx.key)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid DocsAutomator webhook credential',
			};
		}
		return {
			success: true,
			data: payload.parse(maskOutput(event.data, ctx.key)),
		};
	},
};

export const docsautomatorWebhooks = { events: { notification } };
export const docsautomatorWebhookSchemas = {
	'events.notification': {
		payload,
		description:
			'A document or signing session changed in DocsAutomator. Webhook parameters include recognized record and row identifiers for correlation.',
	},
};
