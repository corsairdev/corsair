import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// Streams come back with the user's number in them. Inoreader takes them like that, or with a dash.
const owner = '(?:-|\\d+)';
const stream = z
	.string()
	.regex(
		new RegExp('^(?:feed/.+|user/' + owner + '/(?:label|state|team)/.+)$'),
	);
const folder = z.string().regex(new RegExp('^user/' + owner + '/label/.+$'));
const FEED = 'Such as feed/https://feeds.arstechnica.com/arstechnica/science.';
const LABEL = 'The full name, such as user/-/label/Tech.';
const BROADCAST = /\/state\/com\.google\/broadcast$/;
const feed = z
	.string()
	.regex(/^feed\/https?:\/\/\S+$/)
	.describe(FEED);
// A feed you follow, by the ID that feeds.list returns.
const followed = z
	.string()
	.regex(/^feed\/.+$/)
	.describe(FEED);
const mark = z
	.string()
	.regex(
		new RegExp(
			'^user/' +
				owner +
				'/(?:label/.+|state/com\\.google/(?:read|starred|like|broadcast))$',
		),
	)
	.describe(
		'A tag of your own, such as user/-/label/Tech, or user/-/state/com.google/ with read, starred or like.',
	);
// The long form ends in 16 hex digits, the short one is a whole number that can be negative.
const article = z
	.union([
		z.number().int(),
		z
			.string()
			.regex(/^(-?\d+|tag:google\.com,2005:reader\/item\/[0-9a-fA-F]+)$/),
	])
	.describe('The id of an article, long or short.');
// Seconds have up to 11 digits and microseconds 16. Milliseconds would be read as
// a time far in the future. One minute allows for a clock that runs ahead.
const seconds = (v: number) => (v < 1e11 ? v : v >= 1e15 ? v / 1e6 : Infinity);
const time = z
	.number()
	.int()
	.min(1)
	.refine(
		(v) => seconds(v) <= Date.now() / 1000 + 60,
		'Send a time that has passed, in seconds or microseconds',
	)
	.describe('Unix time in seconds or microseconds, not milliseconds.');
const flag = z.literal('1').optional();
const reading = {
	stream: stream
		.default('user/-/state/com.google/reading-list')
		.describe(
			'A feed, a folder or tag such as user/-/label/Tech, or a system stream such as user/-/state/com.google/starred. Everything you follow by default.',
		),
	order: z
		.literal('o')
		.optional()
		.describe(
			'o puts the oldest first, up to about a month back. The newest come first by default.',
		),
	since: time.optional().describe('Only articles after this Unix time.'),
	exclude: z
		.string()
		.optional()
		.describe('user/-/state/com.google/read leaves out what is read.'),
	include: z
		.string()
		.optional()
		.describe(
			'user/-/state/com.google/starred or user/-/state/com.google/like.',
		),
	continuation: z
		.string()
		.min(1)
		.optional()
		.describe('From the page before, for the next one.'),
	includeAllDirectStreamIds: z
		.boolean()
		.optional()
		.describe('false leaves out the tags that come from folders.'),
};
const link = z.array(
	z.looseObject({ href: z.string().nullish(), type: z.string().nullish() }),
);
const item = z.looseObject({
	id: reference,
	title: z.string().nullish(),
	author: z.string().nullish(),
	published: numeric.nullish(),
	updated: numeric.nullish(),
	crawlTimeMsec: numeric.nullish(),
	timestampUsec: numeric.nullish(),
	categories: z.array(z.string()).nullish(),
	canonical: link.nullish(),
	alternate: link.nullish(),
	summary: z
		.looseObject({
			direction: z.string().nullish(),
			content: z.string().nullish().describe('The article as HTML.'),
		})
		.nullish(),
	annotations: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				text: z.string().nullish(),
				note: z.string().nullish(),
				added_on: numeric.nullish(),
			}),
		)
		.nullish(),
	summaries: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				prompt_name: z.string().nullish(),
				summary: z.string().nullish(),
			}),
		)
		.nullish(),
	origin: z
		.looseObject({
			streamId: z.string().nullish(),
			title: z.string().nullish(),
			htmlUrl: z.string().nullish(),
		})
		.nullish(),
});
const subscription = z.looseObject({
	id: z.string(),
	title: z.string().nullish(),
	feedType: z.string().nullish(),
	categories: z
		.array(
			z.looseObject({ id: z.string().nullish(), label: z.string().nullish() }),
		)
		.nullish(),
	sortid: z.string().nullish(),
	firstitemmsec: numeric.nullish(),
	url: z.string().nullish(),
	htmlUrl: z.string().nullish(),
	iconUrl: z.string().nullish(),
});
const streamPreferences = z.array(
	z.looseObject({ id: z.string().nullish(), value: z.string().nullish() }),
);

export const inoreaderEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'feeds.list': z.strictObject({ team_assets: flag }),
	'feeds.follow': z.strictObject({ feed: feed }),
	'feeds.followInFolder': z.strictObject({
		feed: feed,
		title: z.string().min(1).optional(),
		add_folder: folder.optional().describe(LABEL),
	}),
	'feeds.update': z
		.strictObject({
			feed: followed,
			title: z.string().min(1).optional(),
			add_folder: folder.optional().describe(LABEL),
			remove_folder: folder.optional().describe(LABEL),
		})
		.refine((v) => Boolean(v.title || v.add_folder || v.remove_folder), {
			path: ['title'],
			message: 'Send a title or a folder',
		}),
	'feeds.unfollow': z.strictObject({ feed: followed }),
	'articles.list': z.strictObject({
		...reading,
		count: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 by default.'),
		annotations: flag.describe('1 adds your highlights and notes.'),
		summaries: flag.describe('1 adds the summaries Inoreader made for you.'),
	}),
	'articles.listIds': z.strictObject({
		...reading,
		count: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('20 by default.'),
	}),
	'unreadCounts.list': z.strictObject({}),
	'articles.updateTags': z
		.strictObject({
			articles: z.array(article).min(1).max(100),
			add: mark
				.refine((v) => !BROADCAST.test(v), 'Use articles.broadcast')
				.optional(),
			remove: mark.optional(),
		})
		.refine((v) => Boolean(v.add || v.remove), {
			path: ['add'],
			message: 'Send a tag to add or remove',
		})
		.refine(
			(v) =>
				!(
					v.remove?.endsWith('/state/com.google/read') && v.articles.length > 1
				),
			{ path: ['articles'], message: 'Mark one article at a time as unread' },
		),
	'articles.broadcast': z.strictObject({ article: article }),
	'articles.markAllRead': z.strictObject({
		stream: stream.describe(
			'A feed, or a folder or tag such as user/-/label/Tech. user/-/state/com.google/reading-list is everything.',
		),
		before: time.describe(
			'Unix time when you last loaded the list. Newer articles stay unread.',
		),
	}),
	'tags.list': z.strictObject({ counts: flag, team_assets: flag }),
	'tags.rename': z.strictObject({
		tag: folder.describe(LABEL),
		name: z
			.string()
			.min(1)
			.regex(/^(?!user\/)/)
			.describe('Only the new name, such as Technology.'),
	}),
	'tags.delete': z.strictObject({ tag: folder.describe(LABEL) }),
	'feedOrder.list': z.strictObject({}),
	'feedOrder.set': z.strictObject({
		folder: stream.describe(
			'user/-/state/com.google/root for the top level, or a folder such as user/-/label/MIT.',
		),
		order: z
			.string()
			.regex(/^(?:[0-9A-F]{8})+$/)
			.describe('The sort IDs in the new order, joined without spaces.'),
	}),
};
export const inoreaderEndpointOutputSchemas = {
	'account.get': z.looseObject({
		userId: reference,
		userName: z.string().nullish(),
		userEmail: z.string().nullish(),
		signupTimeSec: numeric.nullish(),
	}),
	'feeds.list': z.looseObject({ subscriptions: z.array(subscription) }),
	'feeds.follow': z.looseObject({
		query: z.string().nullish(),
		numResults: numeric,
		streamId: z.string().nullish(),
		streamName: z.string().nullish(),
	}),
	'feeds.followInFolder': z.null(),
	'feeds.update': z.null(),
	'feeds.unfollow': z.null(),
	'articles.list': z.looseObject({
		id: z.string().nullish(),
		title: z.string().nullish(),
		items: z.array(item),
		continuation: z.string().nullish(),
	}),
	'articles.listIds': z.looseObject({
		itemRefs: z.array(
			z.looseObject({
				id: reference,
				directStreamIds: z.array(z.string()).nullish(),
				timestampUsec: numeric.nullish(),
			}),
		),
		continuation: z.string().nullish(),
	}),
	'unreadCounts.list': z.looseObject({
		max: numeric.nullish(),
		unreadcounts: z.array(
			z.looseObject({
				id: z.string(),
				count: numeric.nullish(),
				newestItemTimestampUsec: numeric.nullish(),
			}),
		),
	}),
	'articles.updateTags': z.null(),
	'articles.broadcast': z.null(),
	'articles.markAllRead': z.null(),
	'tags.list': z.looseObject({
		tags: z.array(
			z.looseObject({
				id: z.string(),
				type: z.string().nullish(),
				sortid: z.string().nullish(),
				unread_count: numeric.nullish(),
				unseen_count: numeric.nullish(),
				organization_id: z.string().nullish(),
			}),
		),
	}),
	'tags.rename': z.null(),
	'tags.delete': z.null(),
	'feedOrder.list': z.looseObject({
		streamprefs: z.union([
			z.record(z.string(), streamPreferences),
			z.array(z.json()).max(0),
		]),
	}),
	'feedOrder.set': z.null(),
};
