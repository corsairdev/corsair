import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { ClarifyContext } from '../index';

const eventSchema = z.object({
	provider: z.literal('clarify'),
	workspace: z.string().regex(/^[A-Za-z0-9_-]+$/),
	event: z.string().min(1).max(128),
	resourceId: z.string().min(1).optional(),
	resourceType: z.string().min(1).optional(),
});
type WorkflowEvent = z.infer<typeof eventSchema>;
export type ClarifyWorkflowHook = (
	ctx: ClarifyContext,
	response: WebhookResponse<WorkflowEvent>,
) => void | Promise<void>;
const settingsSchema = z.object({
	workspace: z.string().min(1),
	secret: z.string().min(1),
});

function decodedSettings(value: string) {
	try {
		return settingsSchema.safeParse(JSON.parse(value));
	} catch {
		return settingsSchema.safeParse(undefined);
	}
}

export function matchClarifyWorkflow(request: RawWebhookRequest) {
	return eventSchema.safeParse(request.body).success;
}

export function matchClarifyTenant(request: RawWebhookRequest) {
	const event = eventSchema.safeParse(request.body);
	return event.success
		? { linkType: 'workspace_slug', externalId: event.data.workspace }
		: null;
}

function secretMatches(actual: string, expected: string): boolean {
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(actual), digest(expected));
}

const received: CorsairWebhook<ClarifyContext, unknown, WorkflowEvent> = {
	match: matchClarifyWorkflow,
	handler: async (ctx, request) => {
		const event = eventSchema.safeParse(request.payload);
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Malformed Clarify workflow event',
			};
		if (!request.hubVerified) {
			const settings = decodedSettings(ctx.key ?? '');
			const token = request.headers['x-corsair-clarify-token'];
			if (
				typeof token !== 'string' ||
				!settings.success ||
				event.data.workspace !== settings.data.workspace ||
				!secretMatches(token, settings.data.secret)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Clarify workflow secret or workspace',
				};
		}
		return { success: true, statusCode: 200, data: event.data };
	},
};
export const clarifyWebhooks = { workflows: { received } };
export const clarifyWebhookSchemas = {
	'workflows.received': { response: eventSchema },
};
