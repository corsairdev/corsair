import { z } from 'zod';
import { PostFormat, TargetOptions } from './target-options';

// Rizamo's documented shapes (https://docs.rizamo.com/openapi.json). Answers keep unknown keys: Rizamo may add fields.

const Profile = z
	.object({
		id: z.string(),
		name: z.string(),
		color: z.string(),
		initials: z.string(),
		timeZone: z
			.string()
			.describe(
				"The profile's IANA time zone: a post's `scheduledAt` without an offset is read in it.",
			),
	})
	.loose();

const QueueSlot = z
	.object({
		weekday: z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
		time: z
			.string()
			.describe(
				"A local time, HH:mm, in the profile's time zone: the same clock time all year, across summer time.",
			),
	})
	.loose();

const Queue = z
	.object({
		profileId: z.string(),
		timeZone: z
			.string()
			.describe("The profile's time zone, which the slots are read in."),
		slots: z
			.array(QueueSlot)
			.describe("Its posting times, Monday first, each day's in order."),
		next: z
			.array(
				z
					.object({
						at: z.string(),
						accountIds: z
							.array(z.string())
							.describe(
								"The profile's accounts free then: none of them has a post at that minute, and none would pass its network's daily cap.",
							),
					})
					.loose(),
			)
			.describe(
				"The next posting times free for at least one of the profile's accounts, to show what is open. Never copy one into `scheduledAt` to take it: two callers would take the same one. Create the post with `queue: true` instead.",
			),
		posts: z
			.array(
				z
					.object({
						id: z.string(),
						scheduledAt: z.string(),
						accountIds: z.array(z.string()),
					})
					.loose(),
			)
			.optional()
			.describe(
				"The queued posts still to go out, soonest first, the next 100 at most, with their accounts (`posts.get` has the rest). Left out for a key or agent without `posts:read`: the queue's own read scope is `accounts:read`.",
			),
	})
	.loose();

const Network = z.enum([
	'instagram',
	'facebook',
	'threads',
	'linkedin',
	'tiktok',
	'youtube',
	'x',
	'pinterest',
	'google',
	'bluesky',
	'telegram',
	'discord',
	'mastodon',
	'slack',
]);

const AccountBilling = z.enum(['active', 'awaiting_payment', 'paused']);

const Capability = z.enum([
	'publish',
	'delete_posts',
	'edit_posts',
	'comments',
	'messages',
	'reviews',
	'mentions',
	'analytics',
	'story_insights',
	'music',
	'long_posts',
]);

const Account = z
	.object({
		id: z.string(),
		profileId: z.string(),
		network: Network,
		handle: z.string(),
		name: z.string(),
		status: z
			.enum(['connected', 'expiring', 'disconnected'])
			.describe(
				'connected: works. expiring: reconnect before `reconnectBy`. disconnected: the network revoked access; reconnect to publish again.',
			),
		billing: AccountBilling,
		followers: z.number().int(),
		avatarUrl: z.string().nullable().describe('Its picture.'),
		connectionId: z
			.string()
			.describe(
				'The login this account came through. One login can bring several accounts, and one reconnect fixes them all.',
			),
		login: z
			.enum([
				'facebook',
				'instagram',
				'tiktok',
				'threads',
				'youtube',
				'linkedin',
				'google',
				'bluesky',
				'pinterest',
				'telegram',
				'x',
				'discord',
				'mastodon',
				'slack',
			])
			.describe(
				"The login it came through. An Instagram account comes through Facebook Login with its Page (facebook) or Instagram's own login (instagram). Both read and answer messages and run comment automations.",
			),
		reconnectBy: z
			.string()
			.nullable()
			.describe(
				"When the network will end access unless someone logs in again (TikTok: a year after the first login; LinkedIn: 60 days after each login; Threads: 90 days after the login, moved on while Rizamo refreshes a public profile's token).",
			),
		capabilities: z
			.array(Capability)
			.describe(
				"What this account can do, from its login, your role on the network and the account's level.",
			),
		formats: z
			.array(PostFormat)
			.describe('The formats this account can publish.'),
		textLimit: z
			.number()
			.int()
			.nullable()
			.describe(
				'The longest post this account takes, in characters, where its server sets its own limit (Mastodon). Null on every other network, whose limit is the same for every account, and where the server does not say (500 then).',
			),
		messagesOff: z
			.boolean()
			.describe(
				'True when the account\'s owner turned off Instagram\'s "Allow access to messages": Instagram then gives Rizamo none of its messages.',
			),
		mentionsNeedLogin: z
			.boolean()
			.describe(
				'True when the account gets no mentions only because of its login: it was connected before Rizamo asked its network for them (16 December 2026), or the person did not allow them.',
			),
		x: z
			.object({
				reads: z
					.boolean()
					.describe(
						"Whether Rizamo reads the account's numbers on X: each post's at 1 hour, 1 day, 7 days and 30 days after it went out, posts made outside Rizamo found every hour from the newest one known, and its followers once a day.",
					),
				replies: z
					.boolean()
					.describe(
						"Whether replies to the account's posts on X come into the inbox, as comments: X sends each one to Rizamo as it is written, for the inbox's threads, the comment events and webhooks.",
					),
				mentions: z
					.boolean()
					.describe(
						'Whether posts by others on X that @mention the account come into the inbox, as mention threads: X sends each one to Rizamo as it is written, with the `message.received` events and webhooks.',
					),
			})
			.loose()
			.nullable()
			.describe("An X account's settings. Null on other networks."),
	})
	.loose();

const TikTokCreatorInfo = z
	.object({
		accountId: z.string(),
		nickname: z
			.string()
			.nullable()
			.describe(
				"The creator's name on TikTok: show it, so the person knows which account posts.",
			),
		username: z.string().nullable(),
		avatarUrl: z.string().nullable(),
		privacyLevels: z
			.array(z.enum(['everyone', 'friends', 'followers', 'only_me']))
			.describe(
				'Who can see a photo post: the person picks one, with no default.',
			),
		commentDisabled: z
			.boolean()
			.describe(
				'The account turned comments off: posts must set `disableComments` to true.',
			),
		duetDisabled: z
			.boolean()
			.describe(
				'The account turned Duet off: videos must set `disableDuet` to true.',
			),
		stitchDisabled: z
			.boolean()
			.describe(
				'The account turned Stitch off: videos must set `disableStitch` to true.',
			),
		maxVideoSeconds: z
			.number()
			.int()
			.nullable()
			.describe('The longest video this account may post, in seconds.'),
	})
	.loose();

const DiscordChannel = z
	.object({
		id: z
			.string()
			.describe(
				"Discord's id for the channel: a post's `options.discord.channelId`.",
			),
		name: z.string(),
		kind: z
			.enum(['text', 'announcement', 'forum', 'media'])
			.describe(
				'text: messages in the channel. announcement: messages that following servers can receive. forum: each post a thread of its own, with a title and tags. media: a forum whose posts each carry a file.',
			),
		category: z
			.string()
			.nullable()
			.describe('The category it sits under in the server, or null.'),
		canPost: z
			.boolean()
			.describe(
				"Whether Rizamo's bot can post there now, with the permissions the server gives it in that channel.",
			),
		problem: z
			.string()
			.nullable()
			.describe(
				"Why Rizamo cannot post there, and what the server's admin changes in Discord; null when it can.",
			),
		note: z
			.string()
			.nullable()
			.describe(
				"Where Rizamo can post: what its posts there will not do, and what the server's admin changes in Discord, such as an announcement channel whose messages the bot cannot send on to following servers. Null when nothing.",
			),
		tags: z
			.array(
				z
					.object({
						id: z
							.string()
							.describe(
								"Discord's id for the tag: one of a post's `options.discord.tagIds`.",
							),
						name: z.string(),
						emoji: z
							.string()
							.nullable()
							.describe("The tag's emoji, when it has a standard one."),
					})
					.loose(),
			)
			.describe(
				"A forum or media channel's tags, which a post can carry (up to 5). Empty for other channels.",
			),
		requiresTag: z
			.boolean()
			.describe(
				'The forum or media channel asks every post for a tag: `options.discord.tagIds` needs one at least.',
			),
	})
	.loose();

const DiscordChannels = z
	.object({
		accountId: z.string(),
		items: z
			.array(DiscordChannel)
			.describe(
				"The server's text, announcement, forum and media channels, in the order Discord's app shows them, those Rizamo cannot post to included with why.",
			),
	})
	.loose();

const Media = z
	.object({
		id: z.string(),
		type: z
			.enum(['image', 'video', 'document'])
			.describe(
				'document: a PDF, which LinkedIn publishes as a document post.',
			),
		url: z
			.string()
			.nullable()
			.describe(
				'A link that expires after a few hours: get the media again for a fresh one. Null until the file is uploaded.',
			),
		alt: z.string(),
		status: z
			.enum(['uploading', 'ready', 'failed'])
			.describe(
				'uploading: waiting for its file. Only ready media can go on a post.',
			),
		contentType: z.string(),
		size: z.number().int().describe('Bytes, once uploaded.'),
		width: z
			.number()
			.int()
			.nullable()
			.describe('Pixels, as shown: read from the file once it is uploaded.'),
		height: z.number().int().nullable(),
		duration: z.number().nullable().describe('Seconds, for video.'),
		pages: z
			.number()
			.int()
			.nullable()
			.describe(
				'Pages, for a PDF: read from the file once it is uploaded. Null when they could not be read.',
			),
		profileId: z
			.string()
			.nullable()
			.describe(
				"The profile it belongs to: the one it was added for, or else the first post that used it. Null until then, when only whoever added it and people who reach every profile reach it. Keys and people limited to some profiles reach their own media and their profiles'.",
			),
	})
	.loose();

const PostStatus = z
	.enum(['draft', 'scheduled', 'published', 'partially_published', 'failed'])
	.describe(
		"partially_published: some targets went out and others failed, or a target's chain stopped partway (its `chainResults` say where); each target has its own status.",
	);

const ChainPart = z
	.object({
		text: z.string(),
		media: z
			.array(Media)
			.describe(
				'Its files: none, one image or video, or several as a carousel where the network takes one.',
			),
	})
	.loose();

const ChainPartResult = z
	.object({
		status: z
			.enum(['published', 'failed', 'unknown'])
			.describe(
				'published: live, as a reply to the part before it. failed: the network refused it (`error` says why) and the parts after it did not go. unknown: the network did not confirm it; check the account before publishing again.',
			),
		url: z.string().nullable(),
		error: z.string().nullable(),
	})
	.loose();

const MediaChange = z
	.object({
		mediaId: z.string(),
		kinds: z
			.array(
				z.enum(['format', 'size', 'width', 'fill', 'crop', 'fps', 'faststart']),
			)
			.describe(
				"format: another file type, or for video H.264 and AAC. size: compressed under the limit. width: made narrower. fill: all of it over a blurred copy, in the shape the network takes. crop: cut to that shape. fps: another frame rate. faststart: the video's header moved to the front for streaming, nothing else changed.",
			),
		message: z.string(),
	})
	.loose();

const PostTarget = z
	.object({
		accountId: z.string(),
		network: Network,
		format: z
			.enum([
				'feed',
				'carousel',
				'reel',
				'story',
				'video',
				'short',
				'photo',
				'document',
				'pin',
				'event',
				'offer',
			])
			.describe(
				'The format asked for, or the one its media leads to: one video is a reel or video, several images a carousel, otherwise a feed post.',
			),
		text: z.string().nullable(),
		media: z.array(Media).nullable(),
		options: TargetOptions,
		firstComment: z.string().nullable(),
		chain: z
			.array(ChainPart)
			.nullable()
			.describe(
				"Its own chain instead of the post's; null uses the post's. Networks that publish chains only (Threads).",
			),
		chainResults: z
			.array(ChainPartResult)
			.describe(
				'How each part of its chain went, in order, once the first post is live: a part missing here has not gone out. A part that failed stops the rest, the parts before it stay live, and publishing the post again goes on from the part that failed. Empty without a chain.',
			),
		changes: z
			.array(MediaChange)
			.describe(
				"What Rizamo does to this target's files so the network takes them. Empty when they go as they are.",
			),
		scheduledAt: z
			.string()
			.nullable()
			.describe(
				"When this target goes out. Today it is always the post's `scheduledAt`; a time per target may come later, so read a target's time here.",
			),
		status: z
			.enum(['pending', 'publishing', 'published', 'failed', 'unknown'])
			.describe(
				"pending: waiting for its time, or with `waiting`, for the team's balance (X). publishing: going out now, or held at a posting limit until there is room (`waiting` says which). unknown: the network did not confirm and we could not tell whether it went out; check the account before publishing again.",
			),
		url: z.string().nullable(),
		error: z.string().nullable().describe('Why it failed or is unknown.'),
		waiting: z.string().nullable().describe('Why it is held back.'),
		removal: z.enum(['removed', 'not_supported', 'failed', 'kept']).nullable(),
		accountRemoved: z
			.object({
				handle: z
					.string()
					.describe(
						"The account's handle when it was removed, which names the part for as long as the post exists.",
					),
				at: z.string(),
			})
			.loose()
			.nullable()
			.describe("Set when the target's account was removed from Rizamo."),
	})
	.loose();

const Actor = z.discriminatedUnion('type', [
	z
		.object({
			type: z.literal('agent'),
			agent: z
				.enum([
					'claude',
					'chatgpt',
					'claudecode',
					'cursor',
					'codex',
					'gemini',
					'perplexity',
					'openclaw',
					'hermes',
					'antigravity',
					'vscode',
					'lovable',
					'muse',
					'okou',
					'n8n',
					'make',
					'zapier',
				])
				.nullable(),
			name: z.string(),
			agentId: z.string().optional(),
			onBehalfOf: z
				.object({ userId: z.string(), name: z.string() })
				.loose()
				.optional()
				.describe(
					'The person whose agent it is, who connected it and whom it acts as, with their role: "Ana via Claude Code".',
				),
		})
		.loose(),
	z
		.object({
			type: z.literal('user'),
			userId: z.string(),
			name: z.string(),
			initials: z.string(),
		})
		.loose(),
	z
		.object({ type: z.literal('api_key'), keyId: z.string(), name: z.string() })
		.loose(),
	z
		.object({
			type: z.literal('automation'),
			automationId: z.string(),
			name: z.string(),
		})
		.loose(),
]);

const PostMetrics = z
	.object({
		views: z
			.number()
			.int()
			.optional()
			.describe(
				'Times it was played or shown on its networks, replays included: the main number. Missing where no network gives it, such as a Facebook Page read without insights, or every network hides it (`masked`).',
			),
		reach: z
			.number()
			.int()
			.optional()
			.describe(
				'People who saw it, added up per network: one person on two networks counts twice.',
			),
		impressions: z
			.number()
			.int()
			.optional()
			.describe(
				'Only from networks that still count impressions (not Instagram or Facebook since 2025).',
			),
		engagements: z.number().int().optional(),
		likes: z.number().int().optional(),
		comments: z.number().int().optional(),
		shares: z.number().int().optional(),
		saves: z.number().int().optional(),
		clicks: z.number().int().optional(),
		follows: z
			.number()
			.int()
			.optional()
			.describe(
				'Accounts that followed from it: Instagram feed posts and stories, Facebook reels, TikTok posts. Missing unless a target gave a number the network did not hide.',
			),
		profileVisits: z
			.number()
			.int()
			.optional()
			.describe(
				'Visits to the profile from it (`profile_visits` on a network post): Instagram feed posts and stories, TikTok posts. Missing unless a target gave a number the network did not hide.',
			),
		engagementRate: z
			.number()
			.optional()
			.describe(
				'Engagements per 100 people reached, to two decimals, over the targets whose reach is above 0 (their engagements over their reach), as Analytics rates each post.',
			),
		masked: z
			.array(z.string())
			.optional()
			.describe(
				'The numbers every target that has them hides because they are small (Meta: under 5), by the names above: missing from the totals rather than 0. Missing when none is.',
			),
	})
	.loose()
	.describe(
		"The totals of the post's targets on their networks, from each network post's latest numbers: a number is there when at least one network gives a value it does not hide.",
	);

const Post = z
	.object({
		id: z.string(),
		profileId: z.string(),
		status: PostStatus,
		text: z.string(),
		media: z.array(Media),
		chain: z
			.array(ChainPart)
			.describe(
				'More posts after this one, each published as a reply to the one before: a thread on Threads. Networks that publish chains get every part; the others get the first post alone. Empty for a single post.',
			),
		targets: z.array(PostTarget),
		scheduledAt: z.string().nullable(),
		queued: z
			.boolean()
			.describe(
				"It took `scheduledAt` from its profile's queue (`queue: true`): the time stays as it was given when the queue's times change.",
			),
		publishedAt: z.string().nullable(),
		createdBy: Actor,
		createdAt: z.string(),
		updatedAt: z.string(),
		fields: z.record(
			z.string(),
			z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.nullable(),
		),
		metrics: PostMetrics.nullable(),
		deletedAt: z
			.string()
			.nullable()
			.describe(
				'It can be restored in Rizamo for 30 days. After that it goes for good, unless a target is still live on its network.',
			),
		sharedUntil: z
			.string()
			.nullable()
			.describe(
				'When its preview links stop working, while it is shared. Null when it is not.',
			),
	})
	.loose();

const TargetEdit = z
	.object({
		accountId: z.string(),
		format: PostFormat,
		result: z.enum(['applied', 'not_supported', 'skipped', 'failed']),
		error: z.string().nullable().describe('Why it failed, from the network.'),
	})
	.loose();

const Kpi = z
	.object({
		value: z.number().optional(),
		previous: z
			.number()
			.optional()
			.describe(
				"The same number for the period before. Missing when Rizamo does not have all of it, and `notes` says why: an account connected after it began (what its posts gathered before then is on no day), an account's own days starting later, or posts not known that far back.",
			),
	})
	.loose();

const AudienceShare = z
	.object({
		value: z
			.string()
			.describe(
				'The group: an age range (25-34), a gender (female, male, unknown), a country code (PT), a city (Lisbon, Lisbon District) or, on LinkedIn, a market area (Greater Lisbon), an industry, a job function, a seniority or a company size (2-10 employees), as LinkedIn names them.',
			),
		count: z
			.number()
			.int()
			.describe(
				"People in the group; views where the network counts views (YouTube's countries, a Facebook reel's viewers). 0 where the network gives only a share (`percent`).",
			),
		percent: z
			.number()
			.optional()
			.describe(
				"The group's share in percent, where the network gives shares and no counts: YouTube's viewers by age and gender, of the views of signed-in viewers.",
			),
	})
	.loose();

const AudienceBreakdowns = z
	.object({
		age: z.array(AudienceShare),
		gender: z.array(AudienceShare),
		country: z
			.array(AudienceShare)
			.describe(
				'The top 45, as the network gives them (LinkedIn its top 100).',
			),
		city: z
			.array(AudienceShare)
			.describe(
				'The top 45, as the network gives them; on LinkedIn, its market areas, its top 100.',
			),
		industry: z
			.array(AudienceShare)
			.optional()
			.describe("LinkedIn only: a Page's followers by industry, its top 100."),
		jobFunction: z
			.array(AudienceShare)
			.optional()
			.describe("LinkedIn only: a Page's followers by job function."),
		seniority: z
			.array(AudienceShare)
			.optional()
			.describe("LinkedIn only: a Page's followers by seniority."),
		companySize: z
			.array(AudienceShare)
			.optional()
			.describe(
				"LinkedIn only: a Page's followers by the size of the company they work at.",
			),
	})
	.loose();

const PostDetails = z
	.object({
		skip_rate: z
			.number()
			.optional()
			.describe(
				'The share of views skipped in the first 3 seconds, in percent. From Instagram reels.',
			),
		completion_rate: z
			.number()
			.optional()
			.describe(
				'The share of viewers who watched the whole video, in percent. From TikTok videos.',
			),
		avg_view_percentage: z
			.number()
			.optional()
			.describe(
				'How much of the video a view watched on average, in percent. From YouTube posts.',
			),
		traffic_sources: z
			.array(
				z
					.object({
						source: z
							.string()
							.describe(
								"Where the views came from: `for_you`, `following`, `profile`, `search`, `sound`, `hashtag`, `direct_message`, `other`, or the network's own name in lower case with underscores.",
							),
						percent: z
							.number()
							.optional()
							.describe(
								'Its share of the views, in percent, where the network gives shares.',
							),
						views: z
							.number()
							.int()
							.optional()
							.describe(
								'Its views, where the network gives counts. Never worked out from a share, or a share from them.',
							),
					})
					.loose(),
			)
			.optional()
			.describe(
				"Where its views came from, as the network gives it: each source's share of the views in percent (`percent`), or its views (`views`), never one worked out from the other. From TikTok posts and YouTube posts. Largest first.",
			),
		viewer_types: z
			.array(
				z
					.object({
						type: z
							.enum(['new', 'returning', 'followers', 'non_followers'])
							.describe(
								'new and returning viewers make one split, followers and non_followers another: each adds up to the whole on its own.',
							),
						percent: z
							.number()
							.optional()
							.describe(
								'Its share of the views, in percent, where the network gives shares.',
							),
						views: z
							.number()
							.int()
							.optional()
							.describe(
								'Its views, where the network gives counts. Never worked out from a share, or a share from them.',
							),
					})
					.loose(),
			)
			.optional()
			.describe(
				"New and returning viewers, followers and non-followers: each type's share of the viewers in percent (`percent`), or its views (`views`), as the network gives it. From TikTok posts.",
			),
		retention: z
			.object({
				unit: z
					.enum(['second', 'fraction'])
					.describe(
						'second: `at` is seconds into the video. fraction: `at` is the share of its length, from 0 to 1.',
					),
				points: z
					.array(
						z
							.object({
								at: z.number(),
								percent: z
									.number()
									.describe(
										'Viewers still watching, in percent of those who started.',
									),
							})
							.loose(),
					)
					.describe(
						"In order of `at`, at most 100: a longer curve (TikTok's, one a second) is picked down to that many of the network's own points, evenly along it, the first and last kept.",
					),
			})
			.loose()
			.optional(),
		viewer_demographics: AudienceBreakdowns.optional(),
		poll: z
			.array(
				z
					.object({
						answer: z.string().describe('The answer, as the poll shows it.'),
						percent: z
							.number()
							.describe(
								'Its share of the votes, in percent, as the network gives it.',
							),
					})
					.loose(),
			)
			.optional()
			.describe(
				"Its poll's answers in their order, each with its share of the votes in percent, as the network gives it; the votes themselves are the `votes` metric. From Instagram feeds and carousels and reels and Threads feeds.",
			),
		poll_closes_at: z
			.string()
			.optional()
			.describe(
				'When its poll stops taking votes, in UTC, as the network gives it. A read an hour or more after that has the final votes (and shares, where the network gives them), and Rizamo reads them no more. From Instagram feeds and carousels and reels, Threads feeds and Discord posts.',
			),
	})
	.loose()
	.describe(
		'What the network says about the post that is not a count: rates in percent, where its views came from, who watched and for how long.',
	);

const DetailsAt = z
	.record(z.string(), z.string())
	.describe(
		'When each of `details` was read, by its key. A read that does not bring a detail (TikTok stops giving them after a week with no views) leaves its last value and time, so a detail read before `metricsAt` is from an earlier read than the numbers. Null when `details` is.',
	);

const PostResult = z
	.object({
		networkPostId: z.string().describe('The post on its network.'),
		postId: z
			.string()
			.nullable()
			.describe(
				'The Rizamo post it went out as. Null when it was made elsewhere.',
			),
		accountId: z.string(),
		network: Network,
		format: PostFormat,
		caption: z.string().nullable(),
		url: z.string().nullable(),
		thumbnailUrl: z
			.string()
			.nullable()
			.describe(
				"A small copy of its picture on Rizamo's media host: the link works for a few hours.",
			),
		publishedAt: z.string(),
		deletedAt: z
			.string()
			.nullable()
			.describe(
				'When Rizamo found it gone from the network: its numbers are the last read, and it keeps no caption or picture.',
			),
		metricsAt: z
			.string()
			.nullable()
			.describe(
				'When its numbers were read. Null until the first read, an hour after it went out.',
			),
		views: z.number().int().optional().describe('Its views so far.'),
		reach: z.number().int().optional().describe('People it reached so far.'),
		engagements: z
			.number()
			.int()
			.optional()
			.describe('Its engagements so far.'),
		engagementRate: z
			.number()
			.optional()
			.describe('Engagements per 100 people reached, to two decimals.'),
		metrics: z.record(z.string(), z.number().int().nullable()).nullable(),
		masked: z
			.array(z.string())
			.describe(
				'Its numbers the network hides because they are small (Meta: under 5): they count as nothing.',
			),
		metricsUnavailable: z
			.string()
			.nullable()
			.describe(
				'Why it has no numbers and will get none: a Facebook story that ended before Rizamo read it, or a post deleted with no numbers kept. Null otherwise.',
			),
		details: PostDetails.nullable().optional(),
		detailsAt: DetailsAt.nullable().optional(),
	})
	.loose();

const AnalyticsNote = z
	.object({
		accountId: z
			.string()
			.nullable()
			.describe(
				'The account it is about. Null when it is about every account.',
			),
		metric: z
			.string()
			.nullable()
			.describe(
				'The number it is about, such as views or followers. Null when it is about all of them.',
			),
		reason: z.string(),
	})
	.loose();

const AnalyticsOverview = z
	.object({
		from: z.string().describe("The period's first day, in `timeZone`."),
		to: z
			.string()
			.describe(
				'Its last day: yesterday, the last complete day in `timeZone`, unless `to` was given.',
			),
		timeZone: z.string().describe('The time zone the days are in.'),
		attribution: z
			.enum(['received', 'publish'])
			.describe(
				'received (the default): what arrived in the period, on posts of any age, on the day it arrived. publish: the posts published in the period, with their numbers so far, on the day each went out.',
			),
		previous: z
			.object({ from: z.string(), to: z.string() })
			.loose()
			.describe('The period compared against: as many days, right before.'),
		kpis: z
			.object({
				views: z
					.object({
						value: z.number().optional(),
						previous: z
							.number()
							.optional()
							.describe(
								"The same number for the period before. Missing when Rizamo does not have all of it, and `notes` says why: an account connected after it began (what its posts gathered before then is on no day), an account's own days starting later, or posts not known that far back.",
							),
					})
					.loose()
					.describe('The main number.'),
				reach: z
					.object({
						value: z.number().optional(),
						previous: z
							.number()
							.optional()
							.describe(
								"The same number for the period before. Missing when Rizamo does not have all of it, and `notes` says why: an account connected after it began (what its posts gathered before then is on no day), an account's own days starting later, or posts not known that far back.",
							),
					})
					.loose()
					.describe(
						'People reached, per post and per network: one person who saw two posts counts twice.',
					),
				engagements: z
					.object({
						value: z.number().optional(),
						previous: z
							.number()
							.optional()
							.describe(
								"The same number for the period before. Missing when Rizamo does not have all of it, and `notes` says why: an account connected after it began (what its posts gathered before then is on no day), an account's own days starting later, or posts not known that far back.",
							),
					})
					.loose(),
				engagementRate: z
					.object({
						value: z.number().optional(),
						previous: z
							.number()
							.optional()
							.describe(
								"The same number for the period before. Missing when Rizamo does not have all of it, and `notes` says why: an account connected after it began (what its posts gathered before then is on no day), an account's own days starting later, or posts not known that far back.",
							),
					})
					.loose(),
				posts: z
					.object({
						value: z.number().int(),
						previous: z
							.number()
							.int()
							.optional()
							.describe(
								"Missing when Rizamo's post history does not reach back that far: it reads each account's posts back 12 months from its connection.",
							),
					})
					.loose()
					.describe(
						'Posts published in the period, made in Rizamo or anywhere else.',
					),
				followers: z
					.object({
						value: z
							.number()
							.int()
							.optional()
							.describe(
								"Followers on the period's last day, every account added up.",
							),
						change: z
							.number()
							.int()
							.optional()
							.describe('Followers gained in the period, net of those lost.'),
						previous: z
							.number()
							.int()
							.optional()
							.describe('The change in the period before.'),
					})
					.loose()
					.describe(
						"From each account's own days. Missing, with a note, where they were not collected.",
					),
			})
			.loose(),
		accountMetrics: z.record(z.string(), Kpi),
		google: z
			.object({
				metrics: z.record(z.string(), Kpi),
				locations: z
					.array(
						z
							.object({
								accountId: z.string(),
								metrics: z
									.record(z.string(), z.number())
									.describe(
										"The location's own numbers over the period's days, as `metrics` adds them up.",
									),
								rating: z
									.number()
									.optional()
									.describe(
										"Its average review rating, 1 to 5 stars, as last read up to the period's last day. Missing before it was read.",
									),
								reviewCount: z
									.number()
									.int()
									.optional()
									.describe(
										"Its reviews on Google, as last read up to the period's last day. Missing before it was read.",
									),
							})
							.loose(),
					)
					.describe('Each location in reach, with its own numbers.'),
			})
			.loose()
			.optional()
			.describe(
				"Google Business Profile's own numbers, apart from every other network's, as Google asks: by Google's day, which come up to 6 days late (the last days fill in later). Missing when no Google Business Profile location is in reach. Google gives no numbers per post.",
			),
		series: z
			.array(
				z
					.object({
						date: z
							.string()
							.describe(
								'The day. With `interval` week or month, the first day the point covers.',
							),
						to: z
							.string()
							.optional()
							.describe(
								'With `interval` week or month: the last day the point covers, so a point is its week or month cut to the period. Missing by day, where a point covers `date` alone.',
							),
						views: z
							.number()
							.int()
							.optional()
							.describe(
								"received: the accounts' own views that day (posts' gains for an account whose days give none). publish: the views so far of the posts published that day.",
							),
						engagements: z
							.number()
							.int()
							.optional()
							.describe(
								'received: engagements that arrived that day. publish: those so far on the posts published that day.',
							),
						followers: z
							.number()
							.int()
							.optional()
							.describe(
								"Followers at the end of the network's day of that date (Meta's and YouTube's run on Pacific time, TikTok's on UTC), every account added up.",
							),
						accountReach: z
							.number()
							.int()
							.optional()
							.describe(
								"People who saw the accounts' content on the network's day of that date, each account's count added up: Instagram, Facebook Pages, and TikTok accounts with advanced access. Missing on a day none of them gives it.",
							),
						accountsEngaged: z
							.number()
							.int()
							.optional()
							.describe(
								"Accounts that interacted with the accounts' content on the network's day of that date, added up: Instagram, and TikTok accounts with advanced access. Missing on a day none gives it.",
							),
						byNetwork: z
							.array(
								z
									.object({
										network: Network,
										views: z
											.number()
											.int()
											.optional()
											.describe("That network's part of the day's `views`."),
										engagements: z
											.number()
											.int()
											.optional()
											.describe(
												"That network's part of the day's `engagements`.",
											),
									})
									.loose(),
							)
							.optional()
							.describe(
								"The day's views and engagements by network, which add up to `views` and `engagements`: every network in reach that gives them, 0 on a day with none, and a network's views missing on a day not in yet.",
							),
					})
					.loose(),
			)
			.describe(
				'Every day of the period, or with `interval` week or month every ISO week or calendar month, cut to the period.',
			),
		combined: z.array(
			z
				.object({
					from: z.string(),
					to: z.string(),
					views: z
						.number()
						.int()
						.optional()
						.describe('Views that arrived over these days.'),
					engagements: z
						.number()
						.int()
						.optional()
						.describe('Engagements that arrived over these days.'),
				})
				.loose(),
		),
		byNetwork: z.array(
			z
				.object({
					network: Network,
					views: z.number().int().optional().describe('Views, as in `kpis`.'),
					engagements: z
						.number()
						.int()
						.optional()
						.describe('Engagements, as in `kpis`.'),
					posts: z.number().int().describe('Posts published in the period.'),
					followers: z
						.number()
						.int()
						.optional()
						.describe("Followers on the period's last day."),
					accountReach: z
						.number()
						.int()
						.optional()
						.describe(
							"Its accounts' own reach, each day's added up over the period: someone reached on two days counts twice. Missing where its accounts give none (Threads, YouTube, TikTok without advanced access).",
						),
					accountsEngaged: z
						.number()
						.int()
						.optional()
						.describe(
							"Its accounts engaged, each day's added up over the period. Instagram, and TikTok with advanced access; missing elsewhere.",
						),
				})
				.loose(),
		),
		topPosts: z
			.array(PostResult)
			.describe(
				'Up to 10 posts published in the period and still on their network, by their views so far; then posts whose network gives no views, by engagements. Every post of the period: `analytics.listPosts`.',
			),
		notes: z
			.array(AnalyticsNote)
			.describe(
				'Why a number is missing or partial, such as a Facebook Page read without insights, or an account that needs a new login.',
			),
	})
	.loose();

const ProfilesListInputSchema = z.object({});
export type ProfilesListInput = z.infer<typeof ProfilesListInputSchema>;

const ProfilesListResponseSchema = z
	.object({ items: z.array(Profile) })
	.loose();
export type ProfilesListResponse = z.infer<typeof ProfilesListResponseSchema>;

const ProfilesGetQueueInputSchema = z.object({
	id: z.string().max(100).describe("The profile's id (`prof_`)."),
	count: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('How many free times to list.'),
});
export type ProfilesGetQueueInput = z.infer<typeof ProfilesGetQueueInputSchema>;

const ProfilesGetQueueResponseSchema = Queue;
export type ProfilesGetQueueResponse = z.infer<
	typeof ProfilesGetQueueResponseSchema
>;

const AccountsListInputSchema = z.object({
	profileId: z
		.string()
		.max(100)
		.optional()
		.describe(
			"Only this profile's (`prof_`): one brand or client, from `profiles.list`. A profile you do not reach is refused as not found.",
		),
	status: z
		.enum(['connected', 'expiring', 'disconnected'])
		.optional()
		.describe(
			'connected: works. expiring: reconnect before `reconnectBy`. disconnected: the network revoked access; reconnect to publish again.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe('How many to return. Left out: every account.'),
	cursor: z
		.string()
		.max(1000)
		.optional()
		.describe('`nextCursor` from the page before, with the same filters.'),
});
export type AccountsListInput = z.infer<typeof AccountsListInputSchema>;

const AccountsListResponseSchema = z
	.object({
		items: z.array(Account),
		nextCursor: z
			.string()
			.nullable()
			.describe('Null on the last page, and without `limit`.'),
	})
	.loose();
export type AccountsListResponse = z.infer<typeof AccountsListResponseSchema>;

const AccountsGetTiktokCreatorInfoInputSchema = z.object({
	id: z.string().max(100).describe("The TikTok account's id (`acc_`)."),
});
export type AccountsGetTiktokCreatorInfoInput = z.infer<
	typeof AccountsGetTiktokCreatorInfoInputSchema
>;

const AccountsGetTiktokCreatorInfoResponseSchema = TikTokCreatorInfo;
export type AccountsGetTiktokCreatorInfoResponse = z.infer<
	typeof AccountsGetTiktokCreatorInfoResponseSchema
>;

const AccountsListDiscordChannelsInputSchema = z.object({
	id: z.string().max(100).describe("The Discord account's id (`acc_`)."),
});
export type AccountsListDiscordChannelsInput = z.infer<
	typeof AccountsListDiscordChannelsInputSchema
>;

const AccountsListDiscordChannelsResponseSchema = DiscordChannels;
export type AccountsListDiscordChannelsResponse = z.infer<
	typeof AccountsListDiscordChannelsResponseSchema
>;

const MediaCreateInputSchema = z.object({
	url: z
		.string()
		.max(2048)
		.optional()
		.describe(
			'Import: a public http or https address. Rizamo downloads the file during this call; `contentType` and `size` are then ignored.',
		),
	contentType: z
		.enum([
			'image/jpeg',
			'image/png',
			'image/webp',
			'video/mp4',
			'video/quicktime',
			'application/pdf',
		])
		.optional()
		.describe(
			"Upload: the file's type, such as image/jpeg or video/mp4, with `size`.",
		),
	size: z
		.number()
		.int()
		.gt(0)
		.max(4294967296)
		.optional()
		.describe("Upload: the file's bytes, up to 4 GB. With `contentType`."),
	alt: z
		.string()
		.max(1000)
		.optional()
		.describe('Describes the image for people who cannot see it.'),
	profileId: z
		.string()
		.max(100)
		.optional()
		.describe(
			"Optional: a profile you reach, which the media joins at once. Left out, the media is yours (the person, key or agent that added it) until a post uses it, and then joins that post's profile.",
		),
	idempotencyKey: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[\x21-\x7E]+$/)
		.optional()
		.describe(
			'Sent as the `Idempotency-Key` header: for 24 hours a repeat with the same key and input gets the first answer instead of running again. Also lets the plugin retry the call when Rizamo cannot be reached. Use a new one, such as a UUID, for each new request.',
		),
});
export type MediaCreateInput = z.infer<typeof MediaCreateInputSchema>;

const MediaCreateResponseSchema = z
	.object({
		media: Media,
		upload: z
			.object({
				parts: z
					.array(
						z
							.object({
								url: z.string(),
								method: z.literal('PUT'),
								headers: z.record(z.string(), z.string()),
								size: z.number().int(),
							})
							.loose(),
					)
					.describe(
						"The file's bytes in order: the first part takes the first `size` bytes, and so on. Files up to 64 MB are one part. Parts can go up at the same time.",
					),
				complete: z
					.object({ url: z.string(), method: z.literal('POST') })
					.loose()
					.nullable()
					.describe(
						'For a file in several parts: call it once every part is up, and the media is ready. Null for one part, which finishes on its own.',
					),
				expiresAt: z.string(),
			})
			.loose()
			.nullable(),
	})
	.loose();
export type MediaCreateResponse = z.infer<typeof MediaCreateResponseSchema>;

const MediaGetInputSchema = z.object({
	id: z.string().max(100).describe("The media's id (`med_`)."),
});
export type MediaGetInput = z.infer<typeof MediaGetInputSchema>;

const MediaGetResponseSchema = Media;
export type MediaGetResponse = z.infer<typeof MediaGetResponseSchema>;

const PostsListInputSchema = z.object({
	status: PostStatus.optional().describe('Only posts with this status.'),
	profileId: z
		.string()
		.max(100)
		.optional()
		.describe(
			"Only this profile's (`prof_`): one brand or client, from `profiles.list`. A profile you do not reach is refused as not found.",
		),
	accountId: z
		.string()
		.max(100)
		.optional()
		.describe('Posts with a target on this account (`acc_`).'),
	from: z
		.string()
		.optional()
		.describe(
			"Posts whose time is this or later. A post's time is its `scheduledAt` (when it goes or went out; publishing now sets it), or its `createdAt` when it has none, such as a draft with no date. Inclusive.",
		),
	to: z
		.string()
		.optional()
		.describe(
			'Posts whose time, as for `from`, is this or earlier. Inclusive.',
		),
	q: z
		.string()
		.max(200)
		.optional()
		.describe('Posts whose text has this, in any case.'),
	fields: z
		.record(z.string(), z.string().max(5000))
		.optional()
		.describe(
			'Only posts whose custom fields have these values, for example `fields[campaign]=Winter menu`. A multi_select field matches when it has the value.',
		),
	deleted: z
		.enum(['exclude', 'include', 'only'])
		.optional()
		.describe(
			'Deleted posts are left out unless asked: `only` lists the ones that can still be restored.',
		),
	order: z
		.enum(['desc', 'asc'])
		.optional()
		.describe(
			'`desc`, the latest first, or `asc`, the earliest first: with `from` and `to`, `asc` reads a period forward.',
		),
	cursor: z
		.string()
		.max(1000)
		.optional()
		.describe(
			'`nextCursor` from the page before, with the same filters and `order`.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe('How many to return, up to 200: 100 when left out.'),
});
export type PostsListInput = z.infer<typeof PostsListInputSchema>;

const PostsListResponseSchema = z
	.object({
		items: z.array(Post),
		nextCursor: z.string().nullable().describe('Null on the last page.'),
	})
	.loose();
export type PostsListResponse = z.infer<typeof PostsListResponseSchema>;

const PostsGetInputSchema = z.object({
	id: z.string().max(100).describe("The post's id (`post_`)."),
});
export type PostsGetInput = z.infer<typeof PostsGetInputSchema>;

const PostsGetResponseSchema = Post;
export type PostsGetResponse = z.infer<typeof PostsGetResponseSchema>;

const PostsValidateInputSchema = z.object({
	profileId: z
		.string()
		.max(100)
		.describe(
			'The profile (`prof_`) the post is for: the brand whose accounts it goes to.',
		),
	text: z
		.string()
		.max(25000)
		.describe(
			'The caption, on every target that has no text of its own. A draft may have none; to go out, each target needs a text or a file (or for Facebook a `link`).',
		),
	targets: z
		.array(
			z.object({
				accountId: z
					.string()
					.max(100)
					.describe('The account (`acc_`) it goes to, from `accounts.list`.'),
				format: PostFormat.optional().describe(
					'Left out, it follows the media: one video is a reel or video, several images a carousel, otherwise a feed post.',
				),
				text: z
					.string()
					.max(25000)
					.nullable()
					.optional()
					.describe(
						"Its own text instead of the post's. Tags: on Facebook, `@[Name](<Page id>)` tags a Page; on LinkedIn, `@[Name](urn:li:organization:<id>)` does. Other networks show those as typed, so write them here, not in the post's `text`.",
					),
				mediaIds: z
					.array(z.string().max(100))
					.max(50)
					.nullable()
					.optional()
					.describe("Its own media (`med_`) instead of the post's."),
				options: TargetOptions.optional(),
				firstComment: z
					.string()
					.max(2200)
					.nullable()
					.optional()
					.describe(
						'Posted as the first comment right after publishing: on Threads, the first reply. Not with a chain, whose next part is its first reply.',
					),
				chain: z
					.array(
						z.object({
							text: z.string().max(25000),
							mediaIds: z
								.array(z.string().max(100))
								.max(50)
								.optional()
								.describe(
									'Its files (`med_`): none, one image or video, or several as a carousel where the network takes one.',
								),
						}),
					)
					.max(24)
					.describe(
						'More posts after the first, each published as a reply to the one before: a thread on Threads (up to 24 more). Networks that publish chains get every part; the others get the first post alone.',
					)
					.nullable()
					.optional()
					.describe(
						"Its own chain instead of the post's, on a network that publishes chains (Threads). An empty list sends the first post alone.",
					),
			}),
		)
		.min(1)
		.max(100)
		.describe(
			'Where the post goes, up to 100. Each target is one account and format: one Instagram account can take a reel and a story of the same post.',
		),
	mediaIds: z
		.array(z.string().max(100))
		.max(50)
		.optional()
		.describe(
			'Its files (`med_`, from `media.create`), in order: on every target that has none of its own.',
		),
	chain: z
		.array(
			z.object({
				text: z.string().max(25000),
				mediaIds: z
					.array(z.string().max(100))
					.max(50)
					.optional()
					.describe(
						'Its files (`med_`): none, one image or video, or several as a carousel where the network takes one.',
					),
			}),
		)
		.max(24)
		.optional()
		.describe(
			'More posts after the first, each published as a reply to the one before: a thread on Threads (up to 24 more). Networks that publish chains get every part; the others get the first post alone.',
		),
	scheduledAt: z
		.string()
		.describe(
			"When it goes out. With `Z` or an offset (`2026-11-03T09:00:00+01:00`) it is exact. Without one (`2026-11-03T09:00`) it is a local time in `timeZone`, or in the profile's time zone. Answers are in UTC.",
		)
		.nullable()
		.optional()
		.describe(
			"When it goes out, with `status` scheduled: exact with `Z` or an offset, else a local time in `timeZone` or the profile's. Never with `queue: true`.",
		),
	timeZone: z
		.string()
		.max(64)
		.optional()
		.describe(
			"Reads a `scheduledAt` without an offset; the profile's time zone when left out.",
		),
	fields: z
		.record(
			z.string(),
			z
				.union([
					z.string().max(5000),
					z.number(),
					z.boolean(),
					z.array(z.string().max(60)).max(100),
				])
				.nullable(),
		)
		.optional()
		.describe(
			'Custom field values by key (set up in Rizamo), such as `{ "campaign": "Winter menu" }`.',
		),
	status: z
		.enum(['draft', 'scheduled'])
		.optional()
		.describe(
			'draft (the default) never publishes. scheduled needs a future `scheduledAt`, or `queue: true`.',
		),
	queue: z
		.boolean()
		.optional()
		.describe(
			"Schedules it at the next time of its profile's queue (`profiles.getQueue`) when none of its accounts has a post then and none would pass its network's daily cap, up to 90 days ahead. Instead of `scheduledAt`, never with it; `status` becomes scheduled, and the answer's `scheduledAt` is the time it took. A queue with no times answers `queue_empty`, one with none free `queue_full`.",
		),
});
export type PostsValidateInput = z.infer<typeof PostsValidateInputSchema>;

const PostsValidateResponseSchema = z
	.object({
		ok: z
			.boolean()
			.describe('True when there are no problems: creating it would work.'),
		problems: z.array(
			z
				.object({ accountId: z.string().nullable(), message: z.string() })
				.loose(),
		),
		warnings: z.array(
			z
				.object({ accountId: z.string().nullable(), message: z.string() })
				.loose(),
		),
		targets: z.array(
			z
				.object({
					accountId: z.string(),
					network: Network,
					format: PostFormat,
					changes: z.array(MediaChange),
					cost: z
						.object({
							usd: z.number().describe('In US dollars.'),
							message: z
								.string()
								.describe(
									'The price in words, such as "$0.23: this post has a link". Rizamo never moves a link or changes the text.',
								),
						})
						.loose()
						.nullable()
						.describe(
							'What the network charges for this target, where it charges per post (X). Null on every other network.',
						),
				})
				.loose(),
		),
		scheduledAt: z
			.string()
			.nullable()
			.describe(
				"When it would go out: its `scheduledAt` in UTC, or with `queue: true` the time its profile's queue would give it now (another post can take it first). Null without either.",
			),
	})
	.loose();
export type PostsValidateResponse = z.infer<typeof PostsValidateResponseSchema>;

const PostsCreateInputSchema = z.object({
	profileId: z
		.string()
		.max(100)
		.describe(
			'The profile (`prof_`) the post is for: the brand whose accounts it goes to.',
		),
	text: z
		.string()
		.max(25000)
		.describe(
			'The caption, on every target that has no text of its own. A draft may have none; to go out, each target needs a text or a file (or for Facebook a `link`).',
		),
	targets: z
		.array(
			z.object({
				accountId: z
					.string()
					.max(100)
					.describe('The account (`acc_`) it goes to, from `accounts.list`.'),
				format: PostFormat.optional().describe(
					'Left out, it follows the media: one video is a reel or video, several images a carousel, otherwise a feed post.',
				),
				text: z
					.string()
					.max(25000)
					.nullable()
					.optional()
					.describe(
						"Its own text instead of the post's. Tags: on Facebook, `@[Name](<Page id>)` tags a Page; on LinkedIn, `@[Name](urn:li:organization:<id>)` does. Other networks show those as typed, so write them here, not in the post's `text`.",
					),
				mediaIds: z
					.array(z.string().max(100))
					.max(50)
					.nullable()
					.optional()
					.describe("Its own media (`med_`) instead of the post's."),
				options: TargetOptions.optional(),
				firstComment: z
					.string()
					.max(2200)
					.nullable()
					.optional()
					.describe(
						'Posted as the first comment right after publishing: on Threads, the first reply. Not with a chain, whose next part is its first reply.',
					),
				chain: z
					.array(
						z.object({
							text: z.string().max(25000),
							mediaIds: z
								.array(z.string().max(100))
								.max(50)
								.optional()
								.describe(
									'Its files (`med_`): none, one image or video, or several as a carousel where the network takes one.',
								),
						}),
					)
					.max(24)
					.describe(
						'More posts after the first, each published as a reply to the one before: a thread on Threads (up to 24 more). Networks that publish chains get every part; the others get the first post alone.',
					)
					.nullable()
					.optional()
					.describe(
						"Its own chain instead of the post's, on a network that publishes chains (Threads). An empty list sends the first post alone.",
					),
			}),
		)
		.min(1)
		.max(100)
		.describe(
			'Where the post goes, up to 100. Each target is one account and format: one Instagram account can take a reel and a story of the same post.',
		),
	mediaIds: z
		.array(z.string().max(100))
		.max(50)
		.optional()
		.describe(
			'Its files (`med_`, from `media.create`), in order: on every target that has none of its own.',
		),
	chain: z
		.array(
			z.object({
				text: z.string().max(25000),
				mediaIds: z
					.array(z.string().max(100))
					.max(50)
					.optional()
					.describe(
						'Its files (`med_`): none, one image or video, or several as a carousel where the network takes one.',
					),
			}),
		)
		.max(24)
		.optional()
		.describe(
			'More posts after the first, each published as a reply to the one before: a thread on Threads (up to 24 more). Networks that publish chains get every part; the others get the first post alone.',
		),
	scheduledAt: z
		.string()
		.describe(
			"When it goes out. With `Z` or an offset (`2026-11-03T09:00:00+01:00`) it is exact. Without one (`2026-11-03T09:00`) it is a local time in `timeZone`, or in the profile's time zone. Answers are in UTC.",
		)
		.nullable()
		.optional()
		.describe(
			"When it goes out, with `status` scheduled: exact with `Z` or an offset, else a local time in `timeZone` or the profile's. Never with `queue: true`.",
		),
	timeZone: z
		.string()
		.max(64)
		.optional()
		.describe(
			"Reads a `scheduledAt` without an offset; the profile's time zone when left out.",
		),
	fields: z
		.record(
			z.string(),
			z
				.union([
					z.string().max(5000),
					z.number(),
					z.boolean(),
					z.array(z.string().max(60)).max(100),
				])
				.nullable(),
		)
		.optional()
		.describe(
			'Custom field values by key (set up in Rizamo), such as `{ "campaign": "Winter menu" }`.',
		),
	status: z
		.enum(['draft', 'scheduled'])
		.optional()
		.describe(
			'draft (the default) never publishes. scheduled needs a future `scheduledAt`, or `queue: true`.',
		),
	queue: z
		.boolean()
		.optional()
		.describe(
			"Schedules it at the next time of its profile's queue (`profiles.getQueue`) when none of its accounts has a post then and none would pass its network's daily cap, up to 90 days ahead. Instead of `scheduledAt`, never with it; `status` becomes scheduled, and the answer's `scheduledAt` is the time it took. A queue with no times answers `queue_empty`, one with none free `queue_full`.",
		),
	idempotencyKey: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[\x21-\x7E]+$/)
		.optional()
		.describe(
			'Sent as the `Idempotency-Key` header: for 24 hours a repeat with the same key and input gets the first answer instead of running again. Also lets the plugin retry the call when Rizamo cannot be reached. Use a new one, such as a UUID, for each new request.',
		),
});
export type PostsCreateInput = z.infer<typeof PostsCreateInputSchema>;

const PostsCreateResponseSchema = Post;
export type PostsCreateResponse = z.infer<typeof PostsCreateResponseSchema>;

const PostsUpdateInputSchema = z.object({
	id: z.string().max(100).describe("The post's id (`post_`)."),
	text: z
		.string()
		.max(25000)
		.optional()
		.describe('The new caption, on every target that has no text of its own.'),
	mediaIds: z
		.array(z.string().max(100))
		.max(50)
		.optional()
		.describe(
			'Its files (`med_`, from `media.create`), in order: on every target that has none of its own.',
		),
	chain: z
		.array(
			z.object({
				text: z.string().max(25000),
				mediaIds: z
					.array(z.string().max(100))
					.max(50)
					.optional()
					.describe(
						'Its files (`med_`): none, one image or video, or several as a carousel where the network takes one.',
					),
			}),
		)
		.max(24)
		.optional()
		.describe(
			"The chain as it should be: targets not live yet take it. A live target's chain does not change.",
		),
	status: z
		.enum(['draft', 'scheduled'])
		.optional()
		.describe(
			'scheduled schedules a draft (with a future `scheduledAt`, or `queue: true`); draft moves a scheduled post back.',
		),
	scheduledAt: z
		.string()
		.describe(
			"When it goes out. With `Z` or an offset (`2026-11-03T09:00:00+01:00`) it is exact. Without one (`2026-11-03T09:00`) it is a local time in `timeZone`, or in the profile's time zone. Answers are in UTC.",
		)
		.nullable()
		.optional()
		.describe(
			"A new time: exact with `Z` or an offset, else a local time in `timeZone` or the profile's. Null takes a draft's time away. Never with `queue: true`.",
		),
	queue: z
		.boolean()
		.optional()
		.describe(
			"Schedules it at the next time of its profile's queue (`profiles.getQueue`) when none of its accounts has a post then and none would pass its network's daily cap, up to 90 days ahead. Instead of `scheduledAt`, never with it; `status` becomes scheduled, and the answer's `scheduledAt` is the time it took. A queue with no times answers `queue_empty`, one with none free `queue_full`.",
		),
	timeZone: z
		.string()
		.max(64)
		.optional()
		.describe(
			"Reads a `scheduledAt` without an offset; the profile's time zone when left out.",
		),
	fields: z
		.record(
			z.string(),
			z
				.union([
					z.string().max(5000),
					z.number(),
					z.boolean(),
					z.array(z.string().max(60)).max(100),
				])
				.nullable(),
		)
		.optional()
		.describe(
			'Custom field values by key (set up in Rizamo), such as `{ "campaign": "Winter menu" }`.',
		),
	targets: z
		.array(
			z.object({
				accountId: z
					.string()
					.max(100)
					.describe('The account (`acc_`) it goes to, from `accounts.list`.'),
				format: PostFormat.optional().describe(
					'Left out, it follows the media: one video is a reel or video, several images a carousel, otherwise a feed post.',
				),
				text: z
					.string()
					.max(25000)
					.nullable()
					.optional()
					.describe(
						"Its own text instead of the post's. Tags: on Facebook, `@[Name](<Page id>)` tags a Page; on LinkedIn, `@[Name](urn:li:organization:<id>)` does. Other networks show those as typed, so write them here, not in the post's `text`.",
					),
				mediaIds: z
					.array(z.string().max(100))
					.max(50)
					.nullable()
					.optional()
					.describe("Its own media (`med_`) instead of the post's."),
				options: TargetOptions.optional(),
				firstComment: z
					.string()
					.max(2200)
					.nullable()
					.optional()
					.describe(
						'Posted as the first comment right after publishing: on Threads, the first reply. Not with a chain, whose next part is its first reply.',
					),
				chain: z
					.array(
						z.object({
							text: z.string().max(25000),
							mediaIds: z
								.array(z.string().max(100))
								.max(50)
								.optional()
								.describe(
									'Its files (`med_`): none, one image or video, or several as a carousel where the network takes one.',
								),
						}),
					)
					.max(24)
					.describe(
						'More posts after the first, each published as a reply to the one before: a thread on Threads (up to 24 more). Networks that publish chains get every part; the others get the first post alone.',
					)
					.nullable()
					.optional()
					.describe(
						"Its own chain instead of the post's, on a network that publishes chains (Threads). An empty list sends the first post alone.",
					),
			}),
		)
		.min(1)
		.max(100)
		.optional()
		.describe(
			'The targets as they should be. Pending ones not listed are dropped and new ones added; live ones stay and change only with `applyToPublished`.',
		),
	applyToPublished: z
		.boolean()
		.optional()
		.describe(
			"Also edit targets already live, where the network allows it. Each one's result is in `edits`.",
		),
});
export type PostsUpdateInput = z.infer<typeof PostsUpdateInputSchema>;

const PostsUpdateResponseSchema = z
	.object({
		id: z.string(),
		profileId: z.string(),
		status: PostStatus,
		text: z.string(),
		media: z.array(Media),
		chain: z
			.array(ChainPart)
			.describe(
				'More posts after this one, each published as a reply to the one before: a thread on Threads. Networks that publish chains get every part; the others get the first post alone. Empty for a single post.',
			),
		targets: z.array(PostTarget),
		scheduledAt: z.string().nullable(),
		queued: z
			.boolean()
			.describe(
				"It took `scheduledAt` from its profile's queue (`queue: true`): the time stays as it was given when the queue's times change.",
			),
		publishedAt: z.string().nullable(),
		createdBy: Actor,
		createdAt: z.string(),
		updatedAt: z.string(),
		fields: z.record(
			z.string(),
			z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.nullable(),
		),
		metrics: PostMetrics.nullable(),
		deletedAt: z
			.string()
			.nullable()
			.describe(
				'It can be restored in Rizamo for 30 days. After that it goes for good, unless a target is still live on its network.',
			),
		sharedUntil: z
			.string()
			.nullable()
			.describe(
				'When its preview links stop working, while it is shared. Null when it is not.',
			),
		edits: z
			.array(TargetEdit)
			.describe(
				'When the text, media or targets change: one per target whose version differs from the one it had.',
			),
	})
	.loose();
export type PostsUpdateResponse = z.infer<typeof PostsUpdateResponseSchema>;

const PostsPublishInputSchema = z.object({
	id: z.string().max(100).describe("The post's id (`post_`)."),
	idempotencyKey: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[\x21-\x7E]+$/)
		.optional()
		.describe(
			'Sent as the `Idempotency-Key` header: for 24 hours a repeat with the same key and input gets the first answer instead of running again. Also lets the plugin retry the call when Rizamo cannot be reached. Use a new one, such as a UUID, for each new request.',
		),
});
export type PostsPublishInput = z.infer<typeof PostsPublishInputSchema>;

const PostsPublishResponseSchema = Post;
export type PostsPublishResponse = z.infer<typeof PostsPublishResponseSchema>;

const PostsDeleteInputSchema = z.object({
	id: z.string().max(100).describe("The post's id (`post_`)."),
});
export type PostsDeleteInput = z.infer<typeof PostsDeleteInputSchema>;

const PostsDeleteResponseSchema = Post;
export type PostsDeleteResponse = z.infer<typeof PostsDeleteResponseSchema>;

const AnalyticsGetOverviewInputSchema = z.object({
	days: z
		.number()
		.int()
		.min(1)
		.max(365)
		.optional()
		.describe(
			'The last this many complete days, up to yesterday in `timeZone`: today is not over, so it is left out. 30 when neither this nor `from` is given.',
		),
	from: z
		.string()
		.optional()
		.describe('Instead of `days`: the first day, such as 2026-10-01.'),
	to: z
		.string()
		.optional()
		.describe(
			'With `from`: the last day, yesterday when left out (today when `from` is today). Up to 365 days in all.',
		),
	profileId: z
		.string()
		.max(100)
		.optional()
		.describe(
			"Only this profile's (`prof_`): one brand or client, from `profiles.list`. A profile you do not reach is refused as not found.",
		),
	timeZone: z
		.string()
		.max(64)
		.optional()
		.describe(
			"The time zone the days are in. Left out: the profile's with `profileId`; else the one every profile in reach shares, or UTC when they differ.",
		),
	fields: z
		.record(z.string(), z.string().max(5000))
		.optional()
		.describe(
			"Only posts made in Rizamo whose custom fields have these values, for example `fields[campaign]=Winter menu`: posts made in the networks' own apps have no fields, so they are left out, and so are followers.",
		),
	attribution: z
		.enum(['received', 'publish'])
		.optional()
		.describe(
			'received (the default): what arrived in the period, on posts of any age, on the day it arrived. publish: the posts published in the period, with their numbers so far, on the day each went out.',
		),
	interval: z
		.enum(['day', 'week', 'month'])
		.optional()
		.describe(
			"How `series` groups the days: day (the default), week (ISO weeks, Monday to Sunday) or month (calendar months). A week's or month's point counts its days as `kpis` counts a period's, from `date` to `to`, and the first and last can hold fewer days. Week or month keeps a long period short.",
		),
});
export type AnalyticsGetOverviewInput = z.infer<
	typeof AnalyticsGetOverviewInputSchema
>;

const AnalyticsGetOverviewResponseSchema = AnalyticsOverview;
export type AnalyticsGetOverviewResponse = z.infer<
	typeof AnalyticsGetOverviewResponseSchema
>;

const AnalyticsListPostsInputSchema = z.object({
	days: z
		.number()
		.int()
		.min(1)
		.max(365)
		.optional()
		.describe(
			'The last this many complete days, up to yesterday in `timeZone`: today is not over, so it is left out. 30 when neither this nor `from` is given.',
		),
	from: z
		.string()
		.optional()
		.describe('Instead of `days`: the first day, such as 2026-10-01.'),
	to: z
		.string()
		.optional()
		.describe(
			'With `from`: the last day, yesterday when left out (today when `from` is today). Up to 365 days in all.',
		),
	profileId: z
		.string()
		.max(100)
		.optional()
		.describe(
			"Only this profile's (`prof_`): one brand or client, from `profiles.list`. A profile you do not reach is refused as not found.",
		),
	timeZone: z
		.string()
		.max(64)
		.optional()
		.describe(
			"The time zone the days are in. Left out: the profile's with `profileId`; else the one every profile in reach shares, or UTC when they differ.",
		),
	fields: z
		.record(z.string(), z.string().max(5000))
		.optional()
		.describe(
			"Only posts made in Rizamo whose custom fields have these values, for example `fields[campaign]=Winter menu`: posts made in the networks' own apps have no fields, so they are left out, and so are followers.",
		),
	sort: z
		.enum(['views', 'reach', 'engagements', 'engagementRate', 'publishedAt'])
		.optional()
		.describe(
			'What to sort by. Posts without that number (a network that does not give it, one it hides, one not read yet) come last.',
		),
	order: z
		.enum(['desc', 'asc'])
		.optional()
		.describe('desc (the default): the highest first. asc: the lowest first.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return, up to 100: 25 when left out.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'How many to skip: the next page starts at `offset` plus `limit`.',
		),
});
export type AnalyticsListPostsInput = z.infer<
	typeof AnalyticsListPostsInputSchema
>;

const AnalyticsListPostsResponseSchema = z
	.object({
		from: z.string(),
		to: z.string(),
		timeZone: z.string().describe('The time zone the days are in.'),
		total: z.number().int().describe('How many posts the period has in all.'),
		items: z.array(PostResult),
	})
	.loose();
export type AnalyticsListPostsResponse = z.infer<
	typeof AnalyticsListPostsResponseSchema
>;

export type RizamoEndpointInputs = {
	profilesList: ProfilesListInput;
	profilesGetQueue: ProfilesGetQueueInput;
	accountsList: AccountsListInput;
	accountsGetTiktokCreatorInfo: AccountsGetTiktokCreatorInfoInput;
	accountsListDiscordChannels: AccountsListDiscordChannelsInput;
	mediaCreate: MediaCreateInput;
	mediaGet: MediaGetInput;
	postsList: PostsListInput;
	postsGet: PostsGetInput;
	postsValidate: PostsValidateInput;
	postsCreate: PostsCreateInput;
	postsUpdate: PostsUpdateInput;
	postsPublish: PostsPublishInput;
	postsDelete: PostsDeleteInput;
	analyticsGetOverview: AnalyticsGetOverviewInput;
	analyticsListPosts: AnalyticsListPostsInput;
};

export type RizamoEndpointOutputs = {
	profilesList: ProfilesListResponse;
	profilesGetQueue: ProfilesGetQueueResponse;
	accountsList: AccountsListResponse;
	accountsGetTiktokCreatorInfo: AccountsGetTiktokCreatorInfoResponse;
	accountsListDiscordChannels: AccountsListDiscordChannelsResponse;
	mediaCreate: MediaCreateResponse;
	mediaGet: MediaGetResponse;
	postsList: PostsListResponse;
	postsGet: PostsGetResponse;
	postsValidate: PostsValidateResponse;
	postsCreate: PostsCreateResponse;
	postsUpdate: PostsUpdateResponse;
	postsPublish: PostsPublishResponse;
	postsDelete: PostsDeleteResponse;
	analyticsGetOverview: AnalyticsGetOverviewResponse;
	analyticsListPosts: AnalyticsListPostsResponse;
};

export const RizamoEndpointInputSchemas = {
	profilesList: ProfilesListInputSchema,
	profilesGetQueue: ProfilesGetQueueInputSchema,
	accountsList: AccountsListInputSchema,
	accountsGetTiktokCreatorInfo: AccountsGetTiktokCreatorInfoInputSchema,
	accountsListDiscordChannels: AccountsListDiscordChannelsInputSchema,
	mediaCreate: MediaCreateInputSchema,
	mediaGet: MediaGetInputSchema,
	postsList: PostsListInputSchema,
	postsGet: PostsGetInputSchema,
	postsValidate: PostsValidateInputSchema,
	postsCreate: PostsCreateInputSchema,
	postsUpdate: PostsUpdateInputSchema,
	postsPublish: PostsPublishInputSchema,
	postsDelete: PostsDeleteInputSchema,
	analyticsGetOverview: AnalyticsGetOverviewInputSchema,
	analyticsListPosts: AnalyticsListPostsInputSchema,
} as const;

export const RizamoEndpointOutputSchemas = {
	profilesList: ProfilesListResponseSchema,
	profilesGetQueue: ProfilesGetQueueResponseSchema,
	accountsList: AccountsListResponseSchema,
	accountsGetTiktokCreatorInfo: AccountsGetTiktokCreatorInfoResponseSchema,
	accountsListDiscordChannels: AccountsListDiscordChannelsResponseSchema,
	mediaCreate: MediaCreateResponseSchema,
	mediaGet: MediaGetResponseSchema,
	postsList: PostsListResponseSchema,
	postsGet: PostsGetResponseSchema,
	postsValidate: PostsValidateResponseSchema,
	postsCreate: PostsCreateResponseSchema,
	postsUpdate: PostsUpdateResponseSchema,
	postsPublish: PostsPublishResponseSchema,
	postsDelete: PostsDeleteResponseSchema,
	analyticsGetOverview: AnalyticsGetOverviewResponseSchema,
	analyticsListPosts: AnalyticsListPostsResponseSchema,
} as const;
