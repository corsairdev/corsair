import { z } from 'zod';

const network = z.enum([
	'x',
	'linkedin',
	'threads',
	'bluesky',
	'instagram',
	'tiktok',
	'facebook',
	'all',
]);
const networks = (leftOut: string) =>
	z
		.array(network)
		.min(1)
		.describe(
			`Where to post. When left out: ${leftOut}. "all" means the networks of the social set that are on for new posts.`,
		);
const socialSet = z
	.string()
	.min(1)
	.describe(
		'Social set name, ID or one of its handles, from socialSets.list. Needed to write when the account has several.',
	);
// An ID is one part of the address, so only the form SupaBird uses gets through.
const id = z.string().regex(/^[\w-]+$/);

const text = z.string().min(1).max(25_000);
const platformTexts = z
	.strictObject({
		x: z.string(),
		linkedin: z.string(),
		threads: z.string(),
		bluesky: z.string(),
		instagram: z.string(),
		tiktok: z.string(),
		facebook: z.string(),
	})
	.partial()
	.describe('Text to use on one network instead of the shared text.');
const tiktok = z
	.strictObject({
		privacy: z.enum([
			'PUBLIC_TO_EVERYONE',
			'MUTUAL_FOLLOW_FRIENDS',
			'FOLLOWER_OF_CREATOR',
			'SELF_ONLY',
		]),
		music_consent: z.literal(true),
		commercial: z.enum(['none', 'your_brand', 'branded_content']).optional(),
		ai_generated: z.boolean().optional(),
	})
	.describe(
		"Required for TikTok. Ask the user for these, including their agreement to TikTok's Music Usage Confirmation; never choose them.",
	);
const content = {
	text: text.optional().describe('Post text. Give either text or thread.'),
	thread: z
		.array(z.string().min(1))
		.min(1)
		.max(25)
		.optional()
		.describe('Thread parts in order. Give either text or thread.'),
	platform_texts: platformTexts.optional(),
	media_urls: z
		.array(z.url({ protocol: /^https$/ }))
		.max(20)
		.optional()
		.describe('Public image addresses to attach, in order.'),
	social_set: socialSet.optional(),
	threads_topic_tag: z.string().min(1).max(50).optional(),
};
const time = {
	scheduled_at: z.iso
		.datetime({ offset: true })
		.optional()
		.describe(
			'Future time to publish, with a time zone, at most a year ahead. Give either scheduled_at or next_slot.',
		),
	next_slot: z
		.literal(true)
		.optional()
		.describe('Publish at the next free posting slot within 8 days.'),
};

const oneContent = (value: { text?: string; thread?: string[] }) =>
	(value.text === undefined) !== (value.thread === undefined);
const oneTime = (value: { scheduled_at?: string; next_slot?: true }) =>
	(value.scheduled_at === undefined) !== (value.next_slot === undefined);
const contentMessage = 'Give either text or thread';
const timeMessage = 'Give either scheduled_at or next_slot';

const page = (maximum: number) =>
	z.strictObject({
		social_set: socialSet.optional(),
		limit: z.number().int().min(1).max(maximum).optional(),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the previous page.'),
	});

export const SupabirdEndpointInputSchemas = {
	accountGet: z.strictObject({}),
	socialSetsList: z.strictObject({}),
	postsListScheduled: page(100),
	postsListPublished: page(25),
	postsGet: z.strictObject({ id }),
	postsSchedule: z
		.strictObject({
			...content,
			...time,
			networks: networks(
				'X only, or for a social set its networks that are on for new posts',
			).optional(),
			tiktok: tiktok.optional(),
		})
		.refine(oneContent, contentMessage)
		.refine(oneTime, timeMessage),
	postsUnschedule: z.strictObject({ id }),
	draftsList: page(50),
	draftsCreate: z
		.strictObject({
			...content,
			networks: networks('X only').optional(),
		})
		.refine(oneContent, contentMessage),
	draftsSchedule: z
		.strictObject({
			id,
			...time,
			networks: networks(
				'every network saved with the draft (X only if none were saved)',
			).optional(),
			platform_texts: platformTexts.optional(),
			threads_topic_tag: content.threads_topic_tag,
			tiktok: tiktok.optional(),
		})
		.refine(oneTime, timeMessage),
	jobsGet: z.strictObject({ job_id: id }),
} as const;

const socialSetRef = z
	.looseObject({ id: z.string(), name: z.string() })
	.nullish();
const post = z.looseObject({
	id: z.string(),
	text: z.string().nullish(),
	status: z.string().nullish(),
	scheduled_at: z.string().nullish(),
	posted_at: z.string().nullish(),
	social_set: socialSetRef,
});
const draft = z.looseObject({
	id: z.string(),
	content: z.string().nullish(),
	status: z.string().nullish(),
	schedulable: z.boolean().nullish(),
	social_set: socialSetRef,
});
const list = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		data: z.array(item),
		has_more: z.boolean(),
		next_cursor: z.string().nullable(),
	});
// A long call answers 202 with a job to check in place of the post.
const scheduled = z.union([
	post,
	z.looseObject({ job_id: z.string(), status: z.string() }),
]);

export const SupabirdEndpointOutputSchemas = {
	accountGet: z.looseObject({
		name: z.string().nullish(),
		x_username: z.string().nullish(),
		plan: z.string().nullish(),
		social_sets_count: z.number(),
	}),
	socialSetsList: z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				is_default: z.boolean().nullish(),
				can_post: z.boolean().nullish(),
				socials: z.array(z.looseObject({})).nullish(),
			}),
		),
	}),
	postsListScheduled: list(post),
	postsListPublished: list(post),
	postsGet: post,
	postsSchedule: scheduled,
	postsUnschedule: z.looseObject({
		id: z.string(),
		status: z.string().nullish(),
		previous_scheduled_at: z.string().nullish(),
		message: z.string().nullish(),
	}),
	draftsList: list(draft),
	draftsCreate: draft,
	draftsSchedule: scheduled,
	jobsGet: z.looseObject({
		id: z.string(),
		status: z.enum(['running', 'completed', 'failed']),
		http_status: z.number().nullish(),
		// unknown: the answer of whichever call started the job, so its shape varies.
		result: z.unknown().optional(),
		error: z.string().nullish(),
	}),
} as const;

export type SupabirdEndpointInputs = {
	[K in keyof typeof SupabirdEndpointInputSchemas]: z.input<
		(typeof SupabirdEndpointInputSchemas)[K]
	>;
};

export type SupabirdEndpointOutputs = {
	[K in keyof typeof SupabirdEndpointOutputSchemas]: z.output<
		(typeof SupabirdEndpointOutputSchemas)[K]
	>;
};
