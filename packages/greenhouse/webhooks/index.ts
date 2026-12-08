import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { GreenhouseContext } from '../index';

export const greenhouseActions = {
	applicationCreated: 'new_candidate_application',
	applicationDeleted: 'delete_application',
	applicationUpdated: 'application_updated',
	offerCreated: 'offer_created',
	offerApproved: 'offer_approved',
	offerUpdated: 'offer_updated',
	offerDeleted: 'offer_deleted',
	prospectCreated: 'new_prospect_application',
	candidateDeleted: 'delete_candidate',
	candidateHired: 'hire_candidate',
	candidateMerged: 'merge_candidate',
	candidateStageChanged: 'candidate_stage_change',
	candidateUnhired: 'unhire_candidate',
	candidateRejected: 'reject_candidate',
	candidateUnrejected: 'unreject_candidate',
	candidateUpdated: 'update_candidate',
	candidateAnonymized: 'candidate_anonymized',
	interviewDeleted: 'interview_deleted',
	interviewScheduled: 'interview_scheduled',
	scorecardDeleted: 'scorecard_deleted',
	jobCreated: 'job_created',
	jobDeleted: 'job_deleted',
	jobUpdated: 'job_updated',
	jobApproved: 'job_approved',
	jobPostCreated: 'job_post_created',
	jobPostUpdated: 'job_post_updated',
	jobPostDeleted: 'job_post_deleted',
	jobStageDeleted: 'job_interview_stage_deleted',
	departmentDeleted: 'department_deleted',
	officeDeleted: 'office_deleted',
} as const;

type Actions = typeof greenhouseActions;
type Action = Actions[keyof Actions];
type Event<T extends Action> = {
	action: T;
	payload?: Record<string, unknown> | null;
} & Record<string, unknown>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const field = Object.keys(headers).find((key) => key.toLowerCase() === name);
	const value = field ? headers[field] : undefined;
	return typeof value === 'string' ? value : undefined;
}

function body(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

const actionSchema = z.object({ action: z.string() });
function eventSchema<T extends Action>(action: T) {
	return z.looseObject({
		action: z.literal(action),
		payload: z.record(z.string(), z.unknown()).nullish(),
	});
}

function matches(request: RawWebhookRequest, action?: Action | 'ping') {
	if (!header(request.headers, 'signature')) return false;
	const parsed = actionSchema.safeParse(body(request.body));
	if (!parsed.success) return false;
	if (parsed.data.action === 'ping')
		return action === undefined || action === 'ping';
	if (!header(request.headers, 'greenhouse-event-id')) return false;
	return action
		? parsed.data.action === action
		: Object.values(greenhouseActions).some(
				(value) => value === parsed.data.action,
			);
}

export function matchGreenhouseWebhook(request: RawWebhookRequest): boolean {
	return matches(request);
}

export function verifyGreenhouseSignature(
	request: WebhookRequest,
	secret: string,
): boolean {
	const signature = header(request.headers, 'signature');
	const match = signature?.match(/^sha256 ([a-f\d]{64})$/i);
	if (!match || !secret || request.rawBody === undefined) return false;
	const digest = createHmac('sha256', secret)
		.update(request.rawBody, 'utf8')
		.digest();
	return timingSafeEqual(digest, Buffer.from(match[1] ?? '', 'hex'));
}

function webhookFor<T extends Action>(
	action: T,
): CorsairWebhook<GreenhouseContext, unknown, Event<T>> {
	let schema: ReturnType<typeof eventSchema<T>> | undefined;
	return {
		match: (request) => matches(request, action),
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyGreenhouseSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Greenhouse signature',
				};
			}
			const raw =
				request.rawBody === undefined ? request.payload : body(request.rawBody);
			const result = (schema ??= eventSchema(action)).safeParse(raw);
			const deliveryId = header(request.headers, 'greenhouse-event-id');
			if (!result.success || !deliveryId) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Greenhouse webhook',
				};
			}
			return { success: true, data: result.data };
		},
	};
}

const ping: CorsairWebhook<GreenhouseContext, unknown, undefined> = {
	match: (request) => matches(request, 'ping'),
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyGreenhouseSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Greenhouse signature',
			};
		}
		const raw =
			request.rawBody === undefined ? request.payload : body(request.rawBody);
		const parsed = actionSchema.safeParse(raw);
		if (!parsed.success || parsed.data.action !== 'ping') {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Greenhouse registration ping',
			};
		}
		return { success: true, statusCode: 200 };
	},
};

export const greenhouseWebhooksNested = {
	recruiting: Object.fromEntries(
		Object.entries(greenhouseActions).map(([name, action]) => [
			name,
			webhookFor(action),
		]),
	) as {
		[K in keyof Actions]: CorsairWebhook<
			GreenhouseContext,
			unknown,
			Event<Actions[K]>
		>;
	},
	registration: { ping },
};

const recruitingSchemas = Object.fromEntries(
	Object.entries(greenhouseActions).map(([name, action]) => [
		`recruiting.${name}`,
		{
			description: `Greenhouse Recruiting event ${action}.`,
			get payload() {
				return eventSchema(action);
			},
		},
	]),
) as unknown as {
	[K in keyof Actions as `recruiting.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Actions[K]>>;
	};
};

export const greenhouseWebhookSchemas = {
	...recruitingSchemas,
	'registration.ping': {
		description:
			'Acknowledge the signed ping Greenhouse sends when a webhook is saved.',
		get payload() {
			return z.undefined();
		},
	},
};
