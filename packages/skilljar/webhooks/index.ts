import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { SkilljarContext } from '../index';
import { HEADER, subscribe, unsubscribe } from '../subscribe';
import type { Raw } from '../transport';

/** The name the plugin gives each event, by the name Skilljar sends. */
const events = {
	DOMAIN_ENROLLMENT: 'domain.enrolled',
	COURSE_ENROLLMENT: 'course.enrolled',
	COURSE_COMPLETION: 'course.completed',
	LESSON_COMPLETION: 'lesson.completed',
	QUIZ_COMPLETION: 'quiz.completed',
	PATH_ENROLLMENT: 'path.enrolled',
	PATH_COMPLETION: 'path.completed',
	PURCHASE_FULFILLMENT: 'purchase.fulfilled',
	VILT_EVENT_REGISTRATION: 'training.registered',
	DASHBOARD_TASK_CREATED: 'task.created',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'domain.enrolled': 'A person joined a domain.',
	'course.enrolled': 'A student was enrolled in a course.',
	'course.completed':
		'A student completed a course. successStatus says whether they passed.',
	'lesson.completed': 'A student completed a lesson.',
	'quiz.completed':
		'A student finished a quiz. With grading by hand it comes after the grading.',
	'path.enrolled': 'A student was enrolled in a learning path.',
	'path.completed': 'A student completed all courses of a learning path.',
	'purchase.fulfilled': 'A purchase was completed.',
	'training.registered': 'A student registered for live training.',
	'task.created':
		'Something waits for a person in the dashboard, such as a quiz to grade.',
};

// Only the event is required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const owner = z.looseObject({ id: words }).nullish().catch(undefined);
const incoming = z.looseObject({
	event_type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	timestamp: words,
	user: owner,
	domain: z.looseObject({ id: words, name: words }).nullish().catch(undefined),
	course: z
		.looseObject({ id: words, published_course_id: words })
		.nullish()
		.catch(undefined),
	course_progress: z
		.looseObject({
			enrolled_at: words,
			completed_at: words,
			success_status: words,
		})
		.nullish()
		.catch(undefined),
	lesson: z.looseObject({ id: words, type: words }).nullish().catch(undefined),
	lesson_progress: z
		.looseObject({ id: words, completed_at: words })
		.nullish()
		.catch(undefined),
});
// Names, email addresses, scores, certificates and the answers from signing up stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** When it happened. */
	time: words,
	/** The student. */
	userId: words,
	domainId: words,
	/** What the actions take as domain_name. */
	domainName: words,
	courseId: words,
	publishedCourseId: words,
	enrolledAt: words,
	/** When the course or the lesson was completed. */
	completedAt: words,
	/** PASSED or FAILED, for a course with a score. */
	successStatus: words,
	lessonId: words,
	/** Such as HTML or QUIZ. */
	lessonType: words,
	lessonProgressId: words,
	/**
	 * IDs of everything else the event names, by the name Skilljar gives it, such as a path or a quiz.
	 * Skilljar does not list these for every event.
	 */
	otherIds: z.record(z.string(), z.string()).nullish(),
});

const KNOWN = new Set(Object.keys(incoming.shape));
function others(value: z.output<typeof incoming>) {
	const found = Object.entries(value).flatMap(([name, part]) => {
		const { id } = Object(part);
		return !KNOWN.has(name) &&
			typeof id === 'string' &&
			/^[0-9A-Za-z-]{1,64}$/.test(id)
			? [[name, id]]
			: [];
	});
	return found.length ? Object.fromEntries(found) : undefined;
}

const read = (value: z.output<typeof incoming>): Payload => ({
	event: value.event_type,
	time: value.timestamp,
	userId: value.user?.id,
	domainId: value.domain?.id,
	domainName: value.domain?.name,
	courseId: value.course?.id,
	publishedCourseId: value.course?.published_course_id,
	enrolledAt: value.course_progress?.enrolled_at,
	completedAt:
		value.event_type === 'LESSON_COMPLETION'
			? value.lesson_progress?.completed_at
			: value.course_progress?.completed_at,
	successStatus: value.course_progress?.success_status,
	lessonId: value.lesson?.id,
	lessonType: value.lesson?.type,
	lessonProgressId: value.lesson_progress?.id,
	otherIds: others(value),
});
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: Raw): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(header(headers, HEADER));

const digest = (value: string) => createHash('sha256').update(value).digest();

/** Skilljar signs nothing. It sends back a header that the setup gave it, with a secret only the two know. */
function verify({ headers }: Delivery, secret: string) {
	const sent = header(headers, HEADER);
	return (
		Boolean(secret && sent) && timingSafeEqual(digest(sent!), digest(secret))
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<SkilljarContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Skilljar signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Skilljar event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	domain: { enrolled: receive('DOMAIN_ENROLLMENT') },
	course: {
		enrolled: receive('COURSE_ENROLLMENT'),
		completed: receive('COURSE_COMPLETION'),
	},
	lesson: { completed: receive('LESSON_COMPLETION') },
	quiz: { completed: receive('QUIZ_COMPLETION') },
	path: {
		enrolled: receive('PATH_ENROLLMENT'),
		completed: receive('PATH_COMPLETION'),
	},
	purchase: { fulfilled: receive('PURCHASE_FULFILLMENT') },
	training: { registered: receive('VILT_EVENT_REGISTRATION') },
	task: { created: receive('DASHBOARD_TASK_CREATED') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Skilljar sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
	subscribe,
	unsubscribe,
};

type Result = BeforeHookResult<SkilljarContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: SkilljarContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SkilljarContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: SkilljarContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
