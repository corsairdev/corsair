import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SmartRecruitersContext } from '../index';

// SmartRecruiters webhooks (developers.smartrecruiters.com, Webhooks guides and the
// "Callbacks" of POST /webhooks-api/v201907/subscriptions):
// - Each notification is a POST whose body holds only resource ids; the event is in
//   the `event-name` header, with `event-version`, `event-id` and a `Link` header
//   to the changed resource. SmartRecruiters expects a 202 within 5 seconds.
// - A subscription signs its notifications once it has a secret key
//   (`subscriptions.generateSecretKey`): `smartrecruiters-signature` carries
//   `v1=<hex>` segments separated by `;`, one per active key, each an HMAC-SHA256
//   of `timestamp.body.event-id.event-name.event-version.link` (an absent header is
//   an empty string), and `smartrecruiters-timestamp` the time of the request.
// - Each subscription has its own keys, and a notification does not name its
//   subscription, so the stored webhook secret may list several keys (one per
//   subscription, separated by spaces, commas or new lines): a notification is
//   accepted when any `v1` signature matches any of them.
// - Activation (`subscriptions.activate`) sends a POST with an `X-Hook-Secret`
//   header that must come back in a 200 response header within 20 seconds. That
//   value is a one-time check of the callback URL, not a signing key.

/** The longest gap between the signed timestamp and now, either way. */
const MAX_SKEW_SECONDS = 5 * 60;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/** The keys in a stored webhook secret: one per subscription. */
export function smartRecruitersSecretKeys(secret: string): string[] {
	return secret.split(/[\s,]+/).filter(Boolean);
}

/**
 * Checks `smartrecruiters-signature` against every key in `secret`: true when
 * one `v1` signature matches one key and the timestamp is within five minutes.
 */
export function verifySmartRecruitersSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, 'smartrecruiters-signature');
	const timestamp = header(request.headers, 'smartrecruiters-timestamp');
	const keys = smartRecruitersSecretKeys(secret ?? '');
	if (!signature || !timestamp || !keys.length) return false;
	if (request.rawBody === undefined || !/^\d{1,12}$/.test(timestamp)) {
		return false;
	}
	const age = Math.floor(Date.now() / 1000) - Number(timestamp);
	if (Math.abs(age) > MAX_SKEW_SECONDS) return false;
	const signatures = signature
		.split(';')
		.map((segment) => segment.trim())
		.filter((segment) => segment.startsWith('v1='))
		.map((segment) => segment.slice(3))
		.filter((hex) => /^[0-9a-f]{64}$/i.test(hex))
		.map((hex) => Buffer.from(hex, 'hex'));
	if (!signatures.length) return false;
	const tail = ['event-id', 'event-name', 'event-version', 'link']
		.map((name) => header(request.headers, name) ?? '')
		.join('.');
	for (const key of keys) {
		const digest = createHmac('sha256', key)
			.update(`${timestamp}.`)
			.update(request.rawBody)
			.update(`.${tail}`)
			.digest();
		if (signatures.some((candidate) => timingSafeEqual(candidate, digest))) {
			return true;
		}
	}
	return false;
}

const eventMeta = z.object({
	name: z.string(),
	version: z.string().optional(),
	id: z.string().optional(),
	link: z.string().optional(),
});

function payloadSchema<T extends z.ZodRawShape>(shape: T) {
	return z.looseObject(shape).extend({ event: eventMeta });
}

function event<T extends z.ZodRawShape>(
	name: string,
	shape: T,
): CorsairWebhook<
	SmartRecruitersContext,
	unknown,
	z.output<ReturnType<typeof payloadSchema<T>>>
> {
	const payload = payloadSchema(shape);
	return {
		// Routes on `event-name`, which Hub keeps for retries and replays (it
		// drops the signature headers, and the body holds only ids).
		match: (request) => header(request.headers, 'event-name') === name,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySmartRecruitersSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SmartRecruiters signature',
				};
			}
			const body = parseBody(request.rawBody ?? request.payload);
			const meta = Object.fromEntries(
				[
					['name', name],
					['version', header(request.headers, 'event-version')],
					['id', header(request.headers, 'event-id')],
					['link', header(request.headers, 'link')],
				].filter(([, value]) => value !== undefined),
			);
			const parsed = payload.safeParse(
				body !== null && typeof body === 'object' && !Array.isArray(body)
					? { ...body, event: meta }
					: body,
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid SmartRecruiters ${name} notification`,
				};
			}
			return {
				success: true,
				// SmartRecruiters counts a delivery as received only on a 202. Core's
				// processWebhook drops a success statusCode today, so the route the
				// overview shows answers 202 itself.
				statusCode: 202,
				data: parsed.data,
			};
		},
	};
}

/**
 * Activation: echoes `X-Hook-Secret` in a 200 response header, as
 * `PUT /subscriptions/{id}/activation` requires. Nothing is stored, and
 * notifications are still checked against the subscription's secret keys.
 */
const activation: CorsairWebhook<
	SmartRecruitersContext,
	unknown,
	{ activated: true }
> = {
	match: (request) =>
		Boolean(header(request.headers, 'x-hook-secret')) &&
		!header(request.headers, 'event-name'),
	handler: async (_ctx, request) => {
		const value = header(request.headers, 'x-hook-secret');
		if (!value || value.length > 1024 || /[\r\n]/.test(value)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Missing or invalid X-Hook-Secret header',
			};
		}
		return {
			success: true,
			statusCode: 200,
			responseHeaders: { 'X-Hook-Secret': value },
			data: { activated: true },
		};
	},
};

const shapes = {
	'job.created': { id: z.string().optional() },
	'job.updated': { id: z.string().optional() },
	'job.status.updated': { id: z.string().optional() },
	'job.hiring-team.updated': { id: z.string().optional() },
	'job.ad.created': {
		job_id: z.string().optional(),
		job_ad_id: z.string().optional(),
	},
	'job.ad.updated': {
		job_id: z.string().optional(),
		job_ad_id: z.string().optional(),
	},
	'job.ad.postings.updated': {
		job_id: z.string().optional(),
		job_ad_id: z.string().optional(),
	},
	'position.created': {
		job_id: z.string().optional(),
		position_id: z.string().optional(),
	},
	'position.updated': {
		job_id: z.string().optional(),
		position_id: z.string().optional(),
	},
	'position.deleted': {
		job_id: z.string().optional(),
		position_id: z.string().optional(),
	},
	'application.created': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'application.status.updated': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'application.fields.updated': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'application.onboarding-status.updated': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'application.attachment.created': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
		attachment_id: z.string().optional(),
	},
	'application.source.updated': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'application.screening-answers.created': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'application.screening-answers.updated': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
	},
	'candidate.created': { id: z.string().optional() },
	'candidate.updated': { id: z.string().optional() },
	'candidate.deleted': { id: z.string().optional() },
	'offer.created': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.updated': {
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.created': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.approved': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.rejected': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.abandoned': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.step.approved': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.step.rejected': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approver.skipped': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approver.delegated': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'offer.approval.comment.created': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
		candidate_id: z.string().optional(),
		offer_id: z.string().optional(),
	},
	'job.approval.created': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approval.approved': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approval.rejected': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approval.abandoned': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approval.step.approved': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approval.step.rejected': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approver.skipped': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approver.delegated': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'job.approval.comment.created': {
		approval_id: z.string().optional(),
		job_id: z.string().optional(),
	},
	'review.created': {
		application_id: z.string().optional(),
		review_id: z.string().optional(),
	},
	'review.updated': {
		application_id: z.string().optional(),
		review_id: z.string().optional(),
	},
	'review.deleted': {
		application_id: z.string().optional(),
		review_id: z.string().optional(),
	},
	'onboarding.process.started': {
		onboarding_process_id: z.string().optional(),
		new_hire_id: z.string().optional(),
	},
	'onboarding.assignments.high-priority.completed': {
		onboarding_process_id: z.string().optional(),
		new_hire_id: z.string().optional(),
	},
	'onboarding.assignments.completed': {
		onboarding_process_id: z.string().optional(),
		new_hire_id: z.string().optional(),
	},
	'onboarding.assignment.integration-relevant.completed': {
		onboarding_process_id: z.string().optional(),
		new_hire_id: z.string().optional(),
		assignment_id: z.string().optional(),
		assignment_type: z.string().optional(),
		integration_key: z.string().optional(),
	},
	'onboarding.assignments.integration-relevant.completed': {
		onboarding_process_id: z.string().optional(),
		new_hire_id: z.string().optional(),
	},
	'interview.created': {
		interview_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
		company_id: z.string().optional(),
	},
	'interview.updated': {
		interview_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
		company_id: z.string().optional(),
	},
	'interview.canceled': {
		interview_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
		company_id: z.string().optional(),
	},
	'self-schedule.created': {
		self_schedule_id: z.string().optional(),
		candidate_id: z.string().optional(),
		application_id: z.string().optional(),
		job_id: z.string().optional(),
		company_id: z.string().optional(),
	},
	'winston.chat.visibility.changed': {
		is_visible: z.boolean().optional(),
		company_id: z.string().optional(),
	},
} as const;

export const smartrecruitersWebhooksNested = {
	subscriptions: { activation },
	jobs: {
		created: event('job.created', shapes['job.created']),
		updated: event('job.updated', shapes['job.updated']),
		statusUpdated: event('job.status.updated', shapes['job.status.updated']),
		hiringTeamUpdated: event(
			'job.hiring-team.updated',
			shapes['job.hiring-team.updated'],
		),
	},
	jobAds: {
		created: event('job.ad.created', shapes['job.ad.created']),
		updated: event('job.ad.updated', shapes['job.ad.updated']),
		postingsUpdated: event(
			'job.ad.postings.updated',
			shapes['job.ad.postings.updated'],
		),
	},
	positions: {
		created: event('position.created', shapes['position.created']),
		updated: event('position.updated', shapes['position.updated']),
		deleted: event('position.deleted', shapes['position.deleted']),
	},
	applications: {
		created: event('application.created', shapes['application.created']),
		statusUpdated: event(
			'application.status.updated',
			shapes['application.status.updated'],
		),
		fieldsUpdated: event(
			'application.fields.updated',
			shapes['application.fields.updated'],
		),
		onboardingStatusUpdated: event(
			'application.onboarding-status.updated',
			shapes['application.onboarding-status.updated'],
		),
		attachmentCreated: event(
			'application.attachment.created',
			shapes['application.attachment.created'],
		),
		sourceUpdated: event(
			'application.source.updated',
			shapes['application.source.updated'],
		),
		screeningAnswersCreated: event(
			'application.screening-answers.created',
			shapes['application.screening-answers.created'],
		),
		screeningAnswersUpdated: event(
			'application.screening-answers.updated',
			shapes['application.screening-answers.updated'],
		),
	},
	candidates: {
		created: event('candidate.created', shapes['candidate.created']),
		updated: event('candidate.updated', shapes['candidate.updated']),
		deleted: event('candidate.deleted', shapes['candidate.deleted']),
	},
	offers: {
		created: event('offer.created', shapes['offer.created']),
		updated: event('offer.updated', shapes['offer.updated']),
	},
	offerApprovals: {
		created: event('offer.approval.created', shapes['offer.approval.created']),
		approved: event(
			'offer.approval.approved',
			shapes['offer.approval.approved'],
		),
		rejected: event(
			'offer.approval.rejected',
			shapes['offer.approval.rejected'],
		),
		abandoned: event(
			'offer.approval.abandoned',
			shapes['offer.approval.abandoned'],
		),
		stepApproved: event(
			'offer.approval.step.approved',
			shapes['offer.approval.step.approved'],
		),
		stepRejected: event(
			'offer.approval.step.rejected',
			shapes['offer.approval.step.rejected'],
		),
		approverSkipped: event(
			'offer.approver.skipped',
			shapes['offer.approver.skipped'],
		),
		approverDelegated: event(
			'offer.approver.delegated',
			shapes['offer.approver.delegated'],
		),
		commentCreated: event(
			'offer.approval.comment.created',
			shapes['offer.approval.comment.created'],
		),
	},
	jobApprovals: {
		created: event('job.approval.created', shapes['job.approval.created']),
		approved: event('job.approval.approved', shapes['job.approval.approved']),
		rejected: event('job.approval.rejected', shapes['job.approval.rejected']),
		abandoned: event(
			'job.approval.abandoned',
			shapes['job.approval.abandoned'],
		),
		stepApproved: event(
			'job.approval.step.approved',
			shapes['job.approval.step.approved'],
		),
		stepRejected: event(
			'job.approval.step.rejected',
			shapes['job.approval.step.rejected'],
		),
		approverSkipped: event(
			'job.approver.skipped',
			shapes['job.approver.skipped'],
		),
		approverDelegated: event(
			'job.approver.delegated',
			shapes['job.approver.delegated'],
		),
		commentCreated: event(
			'job.approval.comment.created',
			shapes['job.approval.comment.created'],
		),
	},
	reviews: {
		created: event('review.created', shapes['review.created']),
		updated: event('review.updated', shapes['review.updated']),
		deleted: event('review.deleted', shapes['review.deleted']),
	},
	onboarding: {
		processStarted: event(
			'onboarding.process.started',
			shapes['onboarding.process.started'],
		),
		highPriorityAssignmentsCompleted: event(
			'onboarding.assignments.high-priority.completed',
			shapes['onboarding.assignments.high-priority.completed'],
		),
		assignmentsCompleted: event(
			'onboarding.assignments.completed',
			shapes['onboarding.assignments.completed'],
		),
		integrationAssignmentCompleted: event(
			'onboarding.assignment.integration-relevant.completed',
			shapes['onboarding.assignment.integration-relevant.completed'],
		),
		integrationAssignmentsCompleted: event(
			'onboarding.assignments.integration-relevant.completed',
			shapes['onboarding.assignments.integration-relevant.completed'],
		),
	},
	interviews: {
		created: event('interview.created', shapes['interview.created']),
		updated: event('interview.updated', shapes['interview.updated']),
		canceled: event('interview.canceled', shapes['interview.canceled']),
	},
	selfSchedules: {
		created: event('self-schedule.created', shapes['self-schedule.created']),
	},
	winstonChat: {
		visibilityChanged: event(
			'winston.chat.visibility.changed',
			shapes['winston.chat.visibility.changed'],
		),
	},
};

/** The event names SmartRecruiters documents for subscriptions. */
export const SMARTRECRUITERS_WEBHOOK_EVENTS = Object.keys(shapes);

const EVENT_NAMES = new Set(SMARTRECRUITERS_WEBHOOK_EVENTS);

/**
 * Claims a signed SmartRecruiters notification. Activation requests carry only
 * `X-Hook-Secret`, which Asana's handshake uses too, so they reach this plugin
 * only on a route that names it.
 */
export function matchSmartRecruitersWebhook(request: RawWebhookRequest) {
	const name = header(request.headers, 'event-name');
	return (
		name !== undefined &&
		EVENT_NAMES.has(name) &&
		header(request.headers, 'smartrecruiters-timestamp') !== undefined
	);
}

export const smartrecruitersWebhookSchemas = {
	'subscriptions.activation': {
		description:
			'SmartRecruiters checked the callback URL while activating a subscription (X-Hook-Secret echoed back).',
		payload: z.object({ activated: z.literal(true) }),
	},
	'jobs.created': {
		description: 'SmartRecruiters sent `job.created`: job created.',
		payload: payloadSchema(shapes['job.created']),
	},
	'jobs.updated': {
		description:
			'SmartRecruiters sent `job.updated`: events will be triggered when any of the following job properties are changed: title, refNumber, department, location, targetHiringDate, industry, function, typeOfEmployment.',
		payload: payloadSchema(shapes['job.updated']),
	},
	'jobs.statusUpdated': {
		description:
			'SmartRecruiters sent `job.status.updated`: job status updated.',
		payload: payloadSchema(shapes['job.status.updated']),
	},
	'jobs.hiringTeamUpdated': {
		description:
			'SmartRecruiters sent `job.hiring-team.updated`: job hiring-team updated.',
		payload: payloadSchema(shapes['job.hiring-team.updated']),
	},
	'jobAds.created': {
		description: 'SmartRecruiters sent `job.ad.created`: job ad created.',
		payload: payloadSchema(shapes['job.ad.created']),
	},
	'jobAds.updated': {
		description: 'SmartRecruiters sent `job.ad.updated`: job ad updated.',
		payload: payloadSchema(shapes['job.ad.updated']),
	},
	'jobAds.postingsUpdated': {
		description:
			'SmartRecruiters sent `job.ad.postings.updated`: job ad postings updated.',
		payload: payloadSchema(shapes['job.ad.postings.updated']),
	},
	'positions.created': {
		description: 'SmartRecruiters sent `position.created`: position created.',
		payload: payloadSchema(shapes['position.created']),
	},
	'positions.updated': {
		description: 'SmartRecruiters sent `position.updated`: position updated.',
		payload: payloadSchema(shapes['position.updated']),
	},
	'positions.deleted': {
		description: 'SmartRecruiters sent `position.deleted`: position deleted.',
		payload: payloadSchema(shapes['position.deleted']),
	},
	'applications.created': {
		description:
			'SmartRecruiters sent `application.created`: application created.',
		payload: payloadSchema(shapes['application.created']),
	},
	'applications.statusUpdated': {
		description:
			'SmartRecruiters sent `application.status.updated`: application status updated.',
		payload: payloadSchema(shapes['application.status.updated']),
	},
	'applications.fieldsUpdated': {
		description:
			'SmartRecruiters sent `application.fields.updated`: application fields updated.',
		payload: payloadSchema(shapes['application.fields.updated']),
	},
	'applications.onboardingStatusUpdated': {
		description:
			'SmartRecruiters sent `application.onboarding-status.updated`: application onboarding status updated.',
		payload: payloadSchema(shapes['application.onboarding-status.updated']),
	},
	'applications.attachmentCreated': {
		description:
			'SmartRecruiters sent `application.attachment.created`: application attachment created.',
		payload: payloadSchema(shapes['application.attachment.created']),
	},
	'applications.sourceUpdated': {
		description:
			'SmartRecruiters sent `application.source.updated`: application source updated.',
		payload: payloadSchema(shapes['application.source.updated']),
	},
	'candidates.created': {
		description: 'SmartRecruiters sent `candidate.created`: candidate created.',
		payload: payloadSchema(shapes['candidate.created']),
	},
	'candidates.updated': {
		description:
			'SmartRecruiters sent `candidate.updated`: events will be triggered when any of the following candidate properties is changed: firstName, lastName, email, phoneNumber, location, web, education, experience, internal.',
		payload: payloadSchema(shapes['candidate.updated']),
	},
	'candidates.deleted': {
		description: 'SmartRecruiters sent `candidate.deleted`: candidate created.',
		payload: payloadSchema(shapes['candidate.deleted']),
	},
	'offers.created': {
		description: 'SmartRecruiters sent `offer.created`: offer created.',
		payload: payloadSchema(shapes['offer.created']),
	},
	'offers.updated': {
		description: 'SmartRecruiters sent `offer.updated`: offer updated.',
		payload: payloadSchema(shapes['offer.updated']),
	},
	'offerApprovals.created': {
		description:
			'SmartRecruiters sent `offer.approval.created`: created offer approval.',
		payload: payloadSchema(shapes['offer.approval.created']),
	},
	'offerApprovals.approved': {
		description:
			'SmartRecruiters sent `offer.approval.approved`: approved offer approval.',
		payload: payloadSchema(shapes['offer.approval.approved']),
	},
	'offerApprovals.rejected': {
		description:
			'SmartRecruiters sent `offer.approval.rejected`: rejected offer approval.',
		payload: payloadSchema(shapes['offer.approval.rejected']),
	},
	'offerApprovals.abandoned': {
		description:
			'SmartRecruiters sent `offer.approval.abandoned`: abandoned offer approval.',
		payload: payloadSchema(shapes['offer.approval.abandoned']),
	},
	'offerApprovals.stepApproved': {
		description:
			'SmartRecruiters sent `offer.approval.step.approved`: approved offer approval step.',
		payload: payloadSchema(shapes['offer.approval.step.approved']),
	},
	'offerApprovals.stepRejected': {
		description:
			'SmartRecruiters sent `offer.approval.step.rejected`: rejected offer approval step.',
		payload: payloadSchema(shapes['offer.approval.step.rejected']),
	},
	'offerApprovals.approverSkipped': {
		description:
			'SmartRecruiters sent `offer.approver.skipped`: skipped offer approver.',
		payload: payloadSchema(shapes['offer.approver.skipped']),
	},
	'offerApprovals.approverDelegated': {
		description:
			'SmartRecruiters sent `offer.approver.delegated`: delegated offer approver.',
		payload: payloadSchema(shapes['offer.approver.delegated']),
	},
	'offerApprovals.commentCreated': {
		description:
			'SmartRecruiters sent `offer.approval.comment.created`: created offer approval comment.',
		payload: payloadSchema(shapes['offer.approval.comment.created']),
	},
	'jobApprovals.created': {
		description:
			'SmartRecruiters sent `job.approval.created`: created job approval.',
		payload: payloadSchema(shapes['job.approval.created']),
	},
	'jobApprovals.approved': {
		description:
			'SmartRecruiters sent `job.approval.approved`: approved job approval.',
		payload: payloadSchema(shapes['job.approval.approved']),
	},
	'jobApprovals.rejected': {
		description:
			'SmartRecruiters sent `job.approval.rejected`: rejected job approval.',
		payload: payloadSchema(shapes['job.approval.rejected']),
	},
	'jobApprovals.abandoned': {
		description:
			'SmartRecruiters sent `job.approval.abandoned`: abandoned job approval.',
		payload: payloadSchema(shapes['job.approval.abandoned']),
	},
	'jobApprovals.stepApproved': {
		description:
			'SmartRecruiters sent `job.approval.step.approved`: approved job approval step.',
		payload: payloadSchema(shapes['job.approval.step.approved']),
	},
	'jobApprovals.stepRejected': {
		description:
			'SmartRecruiters sent `job.approval.step.rejected`: rejected job approval step.',
		payload: payloadSchema(shapes['job.approval.step.rejected']),
	},
	'jobApprovals.approverSkipped': {
		description:
			'SmartRecruiters sent `job.approver.skipped`: skipped job approver.',
		payload: payloadSchema(shapes['job.approver.skipped']),
	},
	'jobApprovals.approverDelegated': {
		description:
			'SmartRecruiters sent `job.approver.delegated`: delegated job approver.',
		payload: payloadSchema(shapes['job.approver.delegated']),
	},
	'jobApprovals.commentCreated': {
		description:
			'SmartRecruiters sent `job.approval.comment.created`: created job approval comment.',
		payload: payloadSchema(shapes['job.approval.comment.created']),
	},
	'reviews.created': {
		description: 'SmartRecruiters sent `review.created`: review created.',
		payload: payloadSchema(shapes['review.created']),
	},
	'reviews.updated': {
		description: 'SmartRecruiters sent `review.updated`: review updated.',
		payload: payloadSchema(shapes['review.updated']),
	},
	'reviews.deleted': {
		description: 'SmartRecruiters sent `review.deleted`: review deleted.',
		payload: payloadSchema(shapes['review.deleted']),
	},
	'applications.screeningAnswersCreated': {
		description:
			'SmartRecruiters sent `application.screening-answers.created`: screening answers created.',
		payload: payloadSchema(shapes['application.screening-answers.created']),
	},
	'applications.screeningAnswersUpdated': {
		description:
			'SmartRecruiters sent `application.screening-answers.updated`: screening answers updated.',
		payload: payloadSchema(shapes['application.screening-answers.updated']),
	},
	'onboarding.processStarted': {
		description:
			'SmartRecruiters sent `onboarding.process.started`: onboarding process started.',
		payload: payloadSchema(shapes['onboarding.process.started']),
	},
	'onboarding.highPriorityAssignmentsCompleted': {
		description:
			'SmartRecruiters sent `onboarding.assignments.high-priority.completed`: onboarding high priority assignments were completed.',
		payload: payloadSchema(
			shapes['onboarding.assignments.high-priority.completed'],
		),
	},
	'onboarding.assignmentsCompleted': {
		description:
			'SmartRecruiters sent `onboarding.assignments.completed`: onboarding all assignments were completed.',
		payload: payloadSchema(shapes['onboarding.assignments.completed']),
	},
	'onboarding.integrationAssignmentCompleted': {
		description:
			'SmartRecruiters sent `onboarding.assignment.integration-relevant.completed`: assignment with an integration key was completed.',
		payload: payloadSchema(
			shapes['onboarding.assignment.integration-relevant.completed'],
		),
	},
	'onboarding.integrationAssignmentsCompleted': {
		description:
			'SmartRecruiters sent `onboarding.assignments.integration-relevant.completed`: all assignments that have integration key defined are completed for a particular onboarding process.',
		payload: payloadSchema(
			shapes['onboarding.assignments.integration-relevant.completed'],
		),
	},
	'interviews.created': {
		description: 'SmartRecruiters sent `interview.created`: interview created.',
		payload: payloadSchema(shapes['interview.created']),
	},
	'interviews.updated': {
		description: 'SmartRecruiters sent `interview.updated`: interview updated.',
		payload: payloadSchema(shapes['interview.updated']),
	},
	'interviews.canceled': {
		description:
			'SmartRecruiters sent `interview.canceled`: interview canceled.',
		payload: payloadSchema(shapes['interview.canceled']),
	},
	'selfSchedules.created': {
		description:
			'SmartRecruiters sent `self-schedule.created`: self scheduling created.',
		payload: payloadSchema(shapes['self-schedule.created']),
	},
	'winstonChat.visibilityChanged': {
		description:
			'SmartRecruiters sent `winston.chat.visibility.changed`: winston chat is now visible or hidden.',
		payload: payloadSchema(shapes['winston.chat.visibility.changed']),
	},
};
