import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import type {
	MightynetworksContext,
	MightynetworksPluginOptions,
} from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'rsvps.created': 'RsvpCreatedHook',
	'rsvps.updated': 'RsvpUpdatedHook',
	'rsvps.deleted': 'RsvpDeletedHook',
	'abuseReports.created': 'ReportedContentCreatedHook',
	'reactions.created': 'ReactionCreatedHook',
	'reactions.deleted': 'ReactionDeletedHook',
	'questions.created': 'QuestionCreatedHook',
	'questions.updated': 'QuestionUpdatedHook',
	'posts.created': 'PostCreatedHook',
	'posts.updated': 'PostUpdatedHook',
	'articles.created': 'ArticleCreatedHook',
	'articles.updated': 'ArticleUpdatedHook',
	'comments.created': 'CommentCreatedHook',
	'polls.percentageCreated': 'PercentagePollCreatedHook',
	'polls.percentageUpdated': 'PercentagePollUpdatedHook',
	'polls.multipleChoiceCreated': 'MultipleChoicePollCreatedHook',
	'polls.multipleChoiceUpdated': 'MultipleChoicePollUpdatedHook',
	'polls.hotColdCreated': 'HotColdPollCreatedHook',
	'polls.hotColdUpdated': 'HotColdPollUpdatedHook',
	'events.created': 'EventCreatedHook',
	'events.updated': 'EventUpdatedHook',
	'events.canceled': 'EventCanceledHook',
	'events.instanceCanceled': 'EventInstanceCanceledHook',
	'members.joined': 'MemberJoinedHook',
	'members.left': 'MemberLeftHook',
	'members.updated': 'MemberUpdatedHook',
	'members.returned': 'MemberReturnedHook',
	'members.joinRequested': 'MemberJoinRequestedHook',
	'members.ambassadorLeveledUp': 'MemberAmbassadorLeveledUpHook',
	'memberTags.added': 'MemberTagAddedHook',
	'memberTags.removed': 'MemberTagRemovedHook',
	'memberBadges.added': 'MemberBadgeAddedHook',
	'memberBadges.removed': 'MemberBadgeRemovedHook',
	'purchases.created': 'MemberPurchasedHook',
	'purchases.requested': 'MemberPurchaseRequestedHook',
	'subscriptions.renewed': 'MemberSubscriptionRenewedHook',
	'subscriptions.canceled': 'MemberSubscriptionCanceledHook',
	'subscriptions.planChanged': 'MemberPlanChangedHook',
	'subscriptions.switched': 'MemberSwitchedPlansHook',
	'planMembers.removed': 'MemberRemovedFromPlanHook',
	'courses.started': 'MemberCourseProgressStartedHook',
	'courses.progressUpdated': 'MemberCourseProgressUpdatedHook',
	'courses.completed': 'MemberCourseProgressCompletedHook',
	'courses.lessonCompleted': 'MemberLessonCompletedHook',
	'profileAnswers.created': 'CustomFieldResponseCreatedHook',
	'profileAnswers.updated': 'CustomFieldResponseUpdatedHook',
	'profileAnswers.removed': 'CustomFieldResponseRemovedHook',
	'invites.requested': 'InviteRequestedHook',
	'gifts.leaderboardUpdated': 'GiftLeaderboardUpdatedHook',
} as const;
const about: Record<Event, string> = {
	'rsvps.created': 'An RSVP is created for an event.',
	'rsvps.updated': 'An RSVP status is updated for an event.',
	'rsvps.deleted': 'An RSVP is deleted for an event.',
	'abuseReports.created': 'Content is reported (posts, comments, or chats).',
	'reactions.created':
		'A reaction is created by a member on a post or comment.',
	'reactions.deleted':
		'A reaction is deleted by a member from a post or comment.',
	'questions.created': 'A question is created by a user, in a space.',
	'questions.updated': 'A question is updated by a user, in a space.',
	'posts.created': 'A post is created by a user, in a space.',
	'posts.updated': 'A post is updated by a user, in a space.',
	'articles.created': 'An article is created by a user, in a space.',
	'articles.updated': 'An article is updated by a user, in a space.',
	'comments.created':
		'A comment is created by a user, on a post or other commentable content.',
	'polls.percentageCreated':
		'A percentage poll is created by a member, in a space.',
	'polls.percentageUpdated':
		'A percentage poll is updated by a member, in a space.',
	'polls.multipleChoiceCreated':
		'A multiple choice poll is created by a member, in a space.',
	'polls.multipleChoiceUpdated':
		'A multiple choice poll is updated by a member, in a space.',
	'polls.hotColdCreated': 'A hot/cold poll is created by a member, in a space.',
	'polls.hotColdUpdated': 'A hot/cold poll is updated by a member, in a space.',
	'events.created': 'An event is scheduled by a user in a space.',
	'events.updated': 'An event is updated by a user in a space.',
	'events.canceled': 'An event is canceled.',
	'events.instanceCanceled': 'An occurrence of a recurring event is canceled.',
	'members.joined': 'A member joins a space.',
	'members.left': 'A member leaves a space.',
	'members.updated': 'A member updates their profile.',
	'members.returned':
		'A member returns to the Network after at least 7 days away.',
	'members.joinRequested': 'A member requests an invitation to a space.',
	'members.ambassadorLeveledUp': 'A member reaches a new ambassador level.',
	'memberTags.added': 'A tag is added to a member.',
	'memberTags.removed': 'A tag is removed from a member.',
	'memberBadges.added': 'A badge is added to a member.',
	'memberBadges.removed': 'A badge is removed from a member.',
	'purchases.created': 'A member purchases a plan.',
	'purchases.requested': 'A member requests to purchase a plan.',
	'subscriptions.renewed': "A member's subscription is renewed.",
	'subscriptions.canceled': 'A member cancels their subscription.',
	'subscriptions.planChanged':
		'A member changes their subscription plan (upgrade or downgrade).',
	'subscriptions.switched': 'A member completes a switch between plans.',
	'planMembers.removed': 'A member is removed from a plan.',
	'courses.started': 'A member starts a course.',
	'courses.progressUpdated': 'A member updates their progress in a course.',
	'courses.completed': 'A member completes a course.',
	'courses.lessonCompleted': 'A member completes a lesson.',
	'profileAnswers.created': 'A member creates a profile field response.',
	'profileAnswers.updated': 'A member updates their profile field response.',
	'profileAnswers.removed': 'A member removes a profile field response.',
	'invites.requested': 'A member requests an invitation to a space.',
	'gifts.leaderboardUpdated': 'A gift leaderboard is updated for a network.',
};
const describe = (event: Event) =>
	about[event] + ' Read the record with its ID for the details.';
const id = z.union([z.number(), z.string()]);
const record = z.looseObject({ id: id.nullish() }).nullish();
// One date of a repeating event.
const when = {
	instance_index: id.nullish(),
	starts_at: z.string().nullish(),
};
// A switch of plans carries two of these.
const subscription = z
	.looseObject({
		member_id: id.nullish(),
		plan: record,
		subscription: record,
	})
	.nullish();
// Mighty's envelope. What `payload` holds depends on the event.
const payload = z.looseObject({
	event_id: z.string(),
	event_timestamp: z.string().nullish(),
	event_type: z.string(),
	payload: z.looseObject({
		id: id.nullish(),
		network_id: id.nullish(),
		space_id: id.nullish(),
		member_id: id.nullish(),
		author_id: id.nullish(),
		creator_id: id.nullish(),
		plan_id: id.nullish(),
		post_id: id.nullish(),
		targetable_id: id.nullish(),
		targetable_type: z.string().nullish(),
		status: z.string().nullish(),
		reason: z.string().nullish(),
		progress_percent: z.number().nullish(),
		...when,
		member: record,
		creator: record,
		space: record,
		course: record,
		lesson: record,
		event: record,
		event_instance: z.looseObject(when).nullish(),
		tag: record,
		badge: record,
		plan: record,
		subscription: record,
		purchase: record,
		custom_field: record,
		reported_content: record,
		new_subscription: subscription,
	}),
});
const response = z.object({
	eventId: z.string().describe('The same when an event is sent again.'),
	type: z.string(),
	occurredAt: z.string().optional(),
	resourceId: id
		.optional()
		.describe('The post, comment, reply, subscription or other record.'),
	memberId: id.optional(),
	spaceId: id.optional().describe('The space or course.'),
	networkId: id.optional(),
	planId: id.optional(),
	tagId: id.optional(),
	badgeId: id.optional(),
	lessonId: id.optional(),
	calendarEventId: id.optional().describe('The event someone replied to.'),
	profileFieldId: id.optional(),
	targetId: id.optional().describe('What a comment or reaction is on.'),
	targetType: z.string().optional(),
	status: z.string().optional(),
	reason: z
		.enum(['left', 'deactivated', 'removed', 'banned', 'deleted'])
		.optional(),
	progressPercent: z.number().optional(),
	instanceIndex: z
		.string()
		.optional()
		.describe('Which date of a repeating event was canceled or replied to.'),
	instanceStartsAt: z.string().optional(),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.event_type;
const reasons: readonly string[] = response.shape.reason.unwrap().options;
const dataOf = (_: Headers, body: Unchecked) => {
	const event = payload.safeParse(body).data;
	if (!event) return;
	const p = event.payload;
	const plan = p.new_subscription;
	const calendar = event.event_type === 'EventInstanceCanceledHook';
	// A reply to a repeating event holds its date in a record of its own.
	const date = calendar ? p : p.event_instance;
	return {
		eventId: event.event_id,
		type: event.event_type,
		occurredAt: event.event_timestamp ?? undefined,
		resourceId:
			p.id ??
			(calendar ? p.post_id : undefined) ??
			p.subscription?.id ??
			p.purchase?.id ??
			p.reported_content?.id ??
			plan?.subscription?.id ??
			undefined,
		memberId:
			p.member?.id ??
			p.member_id ??
			p.author_id ??
			p.creator_id ??
			p.creator?.id ??
			plan?.member_id ??
			undefined,
		spaceId: p.space_id ?? p.space?.id ?? p.course?.id ?? undefined,
		networkId: p.network_id ?? undefined,
		planId: p.plan?.id ?? p.plan_id ?? plan?.plan?.id ?? undefined,
		tagId: p.tag?.id ?? undefined,
		badgeId: p.badge?.id ?? undefined,
		lessonId: p.lesson?.id ?? undefined,
		calendarEventId: p.event?.id ?? undefined,
		profileFieldId: p.custom_field?.id ?? undefined,
		targetId: p.targetable_id ?? undefined,
		targetType: p.targetable_type ?? undefined,
		status: p.status ?? undefined,
		// A report's reason is what a member typed, so only the fixed words pass.
		reason: reasons.includes(p.reason ?? '') ? p.reason : undefined,
		progressPercent: p.progress_percent ?? undefined,
		instanceIndex: date?.instance_index?.toString(),
		instanceStartsAt: date?.starts_at ?? undefined,
	};
};
// Mighty sends the key the host chose as a Bearer token, over https.
const fromVendor = (headers: Headers) =>
	header(headers, 'authorization')?.startsWith('Bearer ') === true;

function verify({ headers }: Delivery, secret: string) {
	const given = header(headers, 'authorization');
	if (!secret.trim() || !given) return false;
	const left = Buffer.from(given);
	const right = Buffer.from('Bearer ' + secret);
	return left.length === right.length && timingSafeEqual(left, right);
}

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<MightynetworksContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mighty Networks signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Mighty Networks event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	rsvps: {
		created: hook('rsvps.created'),
		updated: hook('rsvps.updated'),
		deleted: hook('rsvps.deleted'),
	},
	abuseReports: { created: hook('abuseReports.created') },
	reactions: {
		created: hook('reactions.created'),
		deleted: hook('reactions.deleted'),
	},
	questions: {
		created: hook('questions.created'),
		updated: hook('questions.updated'),
	},
	posts: { created: hook('posts.created'), updated: hook('posts.updated') },
	articles: {
		created: hook('articles.created'),
		updated: hook('articles.updated'),
	},
	comments: { created: hook('comments.created') },
	polls: {
		percentageCreated: hook('polls.percentageCreated'),
		percentageUpdated: hook('polls.percentageUpdated'),
		multipleChoiceCreated: hook('polls.multipleChoiceCreated'),
		multipleChoiceUpdated: hook('polls.multipleChoiceUpdated'),
		hotColdCreated: hook('polls.hotColdCreated'),
		hotColdUpdated: hook('polls.hotColdUpdated'),
	},
	events: {
		created: hook('events.created'),
		updated: hook('events.updated'),
		canceled: hook('events.canceled'),
		instanceCanceled: hook('events.instanceCanceled'),
	},
	members: {
		joined: hook('members.joined'),
		left: hook('members.left'),
		updated: hook('members.updated'),
		returned: hook('members.returned'),
		joinRequested: hook('members.joinRequested'),
		ambassadorLeveledUp: hook('members.ambassadorLeveledUp'),
	},
	memberTags: {
		added: hook('memberTags.added'),
		removed: hook('memberTags.removed'),
	},
	memberBadges: {
		added: hook('memberBadges.added'),
		removed: hook('memberBadges.removed'),
	},
	purchases: {
		created: hook('purchases.created'),
		requested: hook('purchases.requested'),
	},
	subscriptions: {
		renewed: hook('subscriptions.renewed'),
		canceled: hook('subscriptions.canceled'),
		planChanged: hook('subscriptions.planChanged'),
		switched: hook('subscriptions.switched'),
	},
	planMembers: { removed: hook('planMembers.removed') },
	courses: {
		started: hook('courses.started'),
		progressUpdated: hook('courses.progressUpdated'),
		completed: hook('courses.completed'),
		lessonCompleted: hook('courses.lessonCompleted'),
	},
	profileAnswers: {
		created: hook('profileAnswers.created'),
		updated: hook('profileAnswers.updated'),
		removed: hook('profileAnswers.removed'),
	},
	invites: { requested: hook('invites.requested') },
	gifts: { leaderboardUpdated: hook('gifts.leaderboardUpdated') },
};

type Hooks = MightynetworksPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['posts']>['created']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
