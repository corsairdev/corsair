import { z } from 'zod';

/** How a post shows on its network. */
export const PostFormat = z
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
		'What a target publishes: feed, carousel, reel, story, video, short, photo, document, pin, event or offer (event and offer: Google Business Profile, whose update is a feed post).',
	);

/** What only one network takes, such as Instagram collaborators or a Discord channel. */
export const TargetOptions = z
	.object({
		instagram: z
			.object({
				shareToFeed: z
					.boolean()
					.optional()
					.describe('Reels: also show in the profile grid. Default true.'),
				coverUrl: z
					.string()
					.max(2048)
					.optional()
					.describe(
						"Reels, and a single video sent as a feed post (Instagram makes it a reel): an image as the cover, at a public link Instagram downloads when the post goes out, so never a link to Rizamo's media, which expires: use `coverMediaId`. Not with `coverMediaId` or `coverOffsetMs`.",
					),
				coverMediaId: z
					.string()
					.max(100)
					.optional()
					.describe(
						'Reels, and a single video sent as a feed post: an image uploaded to Rizamo, by its media id, as the cover. Not with `coverUrl` or `coverOffsetMs`.',
					),
				coverOffsetMs: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						"Reels, and a single video sent as a feed post: the frame this many milliseconds in becomes the cover. Instagram's default is 0, the first frame. Not with `coverMediaId` or `coverUrl`.",
					),
				collaborators: z
					.array(z.string().max(100))
					.max(3)
					.optional()
					.describe(
						'Feed posts, carousels and reels: up to 3 usernames invited as collaborators. Not sent on stories.',
					),
				locationId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"Feed posts, carousels and reels: the id of a Facebook Page with an address, digits only (its Page ID in Facebook), tagged as the location. A Page Instagram does not take as a place is left out: the post goes out without it, and its target's `error` says so. Not sent on stories.",
					),
				fit: z
					.enum(['fill', 'crop'])
					.optional()
					.describe(
						'Feed images taller than 9:16 or wider than 1.91:1, which Instagram refuses: fill keeps all of the image over a blurred copy of itself (default), crop cuts it to the nearest shape.',
					),
				music: z
					.object({
						audioId: z
							.string()
							.min(1)
							.max(64)
							.describe("A track's `id` from `Search music` on this account."),
						volume: z
							.number()
							.int()
							.min(1)
							.max(100)
							.optional()
							.describe(
								"The music's volume, 1 to 100. Default 100 (Instagram's).",
							),
						videoVolume: z
							.number()
							.int()
							.min(1)
							.max(100)
							.optional()
							.describe(
								"The video's own sound under it, 1 to 100. Default 100 (Instagram's): lower it to let the music lead.",
							),
					})
					.optional()
					.describe(
						"Music from Instagram's library, for reels only. Accounts connected through Facebook Login only.",
					),
				isAiGenerated: z
					.boolean()
					.optional()
					.describe(
						'Labels the post as made with AI (Instagram\'s "AI info"): feed posts, carousels (the label covers the whole carousel), reels and stories.',
					),
				userTags: z
					.array(
						z.object({
							username: z
								.string()
								.regex(/^@?[A-Za-z0-9._]{1,30}$/)
								.describe(
									"A public Instagram account's username, with or without the @.",
								),
							x: z
								.number()
								.min(0)
								.max(1)
								.optional()
								.describe(
									'How far from the left edge, from 0 to 1. Required on images, with `y`; optional on stories; not on videos or reels.',
								),
							y: z
								.number()
								.min(0)
								.max(1)
								.optional()
								.describe('How far from the top edge, from 0 to 1.'),
							mediaIndex: z
								.number()
								.int()
								.min(0)
								.optional()
								.describe(
									'Carousels: which file the tag goes on, from 0 (the first, the default).',
								),
						}),
					)
					.max(200)
					.optional()
					.describe(
						'People tagged on the post, up to 20 on each file, public accounts only. Images need `x` and `y` for each tag; videos and reels take the username alone; on stories `x` and `y` are optional. On a carousel, `mediaIndex` picks the file.',
					),
				paidPartnership: z
					.object({
						sponsors: z
							.array(z.string().regex(/^@?[A-Za-z0-9._]{1,30}$/))
							.max(2)
							.optional()
							.describe(
								'Up to 2 usernames of the brands paying for the post: professional accounts, not the account itself. Left out, the label names no brand.',
							),
					})
					.optional()
					.describe(
						'Feed posts, carousels and reels, on accounts connected through Facebook Login: Instagram\'s "Paid partnership" label. `{}` for the label alone. A brand that has not approved the account before is asked by Instagram, and its name shows once it accepts. Instagram does not let every account name brands: then use the label alone. If Instagram refuses the label or a brand, the post does not go out, so it never goes out unlabelled.',
					),
				trialReel: z
					.enum(['manual', 'performance'])
					.optional()
					.describe(
						'Reels: publish it as a trial reel, shown to people who do not follow the account first. manual: someone shares it with followers in the Instagram app. performance: Instagram shares it with followers if it does well.',
					),
				poll: z
					.object({
						options: z
							.array(z.string().min(1))
							.min(2)
							.max(4)
							.describe(
								'2 to 4 answers, each up to 25 characters (an emoji counts as one), in order.',
							),
						extendedDuration: z
							.boolean()
							.optional()
							.describe(
								"Keeps the poll open longer than Instagram's default of 3 days. Instagram's API then gives no closing time, so `details.poll_closes_at` stays empty.",
							),
					})
					.optional()
					.describe(
						"Feed posts, carousels and reels, on accounts connected through Facebook Login: a poll under the caption, which is its question, so the post needs a text. Not on stories, and nothing of it changes once it is live. If Instagram publishes the post without it, its target's `error` says so.",
					),
			})
			.optional(),
		facebook: z
			.object({
				link: z
					.string()
					.max(2048)
					.optional()
					.describe(
						'Feed posts without files: a link shown as a preview card. Not sent with photos or a video. With `callToAction`, a button under it opens it too.',
					),
				callToAction: z
					.object({
						type: z
							.enum([
								'learn_more',
								'sign_up',
								'book_travel',
								'download',
								'install_app',
								'use_app',
								'listen_music',
								'watch_more',
								'watch_video',
							])
							.describe(
								'What the button says: learn_more (Learn More), sign_up (Sign Up), book_travel (Book Now), download (Download), install_app (Install Now), use_app (Use App), listen_music (Listen Music), watch_more (Watch More), watch_video (Watch Video). Meta keeps its other buttons (Shop Now, Call Now, Send Message, Get Quote...) for ads.',
							),
					})
					.optional()
					.describe(
						"Link posts (a feed post with `link` and no files): a button under the link card that opens the post's `link`, as Meta asks, so its clicks count with the card's. Not on photos, videos, reels or stories. Set before the post goes out: Meta cannot change it on a live post.",
					),
				locationId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"The id of a Facebook Page with an address, digits only (its Page ID in Facebook), tagged as the post's place: feed posts (text, a link or photos) and reels. A Page Facebook does not take as a place is left out: the post goes out without it, and its target's `error` says so. Not on a feed video or a story.",
					),
				isAiGenerated: z
					.boolean()
					.optional()
					.describe(
						"Reels: labels the reel as made or edited with AI. Facebook's API takes the label on reels only.",
					),
				thumbnailMediaId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"Reels, and a single video sent as a feed post: an image uploaded to Rizamo, by its media id, as the cover, set once the video is live. If Facebook refuses it, the post stays live with Facebook's own cover and its target's `error` says so.",
					),
			})
			.optional(),
		tiktok: z
			.object({
				disableComments: z
					.boolean()
					.optional()
					.describe(
						"Required. Turns comments off: the creator's choice, with no default; true when the account's creator info says comments are off.",
					),
				disableDuet: z
					.boolean()
					.optional()
					.describe(
						"Required for videos. Turns Duet off: the creator's choice, with no default; true when the account's creator info says Duet is off.",
					),
				disableStitch: z
					.boolean()
					.optional()
					.describe(
						"Required for videos. Turns Stitch off: the creator's choice, with no default; true when the account's creator info says Stitch is off.",
					),
				isYourBrand: z
					.boolean()
					.optional()
					.describe(
						'Required. The post promotes the person\'s own business: TikTok labels it "Promotional content".',
					),
				isBrandedContent: z
					.boolean()
					.optional()
					.describe(
						'Required. A paid partnership with a third party: TikTok labels it "Paid partnership". It cannot be private (`only_me`).',
					),
				isAiGenerated: z
					.boolean()
					.optional()
					.describe('Required for videos. Labels the video as AI-generated.'),
				privacyLevel: z
					.enum(['everyone', 'friends', 'followers', 'only_me'])
					.optional()
					.describe(
						"Required for photos (videos are always public): one of the account's `privacyLevels` from its creator info.",
					),
				title: z
					.string()
					.max(90)
					.optional()
					.describe(
						'Photos: a title shown above the caption, up to 90 characters.',
					),
				autoAddMusic: z
					.boolean()
					.optional()
					.describe(
						"Photos: true lets TikTok pick the music. TikTok is refusing photo posts without a track since 18 December 2026, so when it refuses one, Rizamo sends it with a calm lofi track from TikTok's Commercial Music Library, also when this is left out; the target's `error` names the track. false never adds one, and TikTok may refuse the post. Not together with `music`.",
					),
				music: z
					.object({
						trackId: z
							.string()
							.min(1)
							.max(64)
							.describe("A track's `id` from `Search music` on this account."),
						volume: z
							.number()
							.int()
							.min(0)
							.max(100)
							.optional()
							.describe(
								"Videos, required: the music's volume, 0 to 100. TikTok's app uses 50.",
							),
						videoVolume: z
							.number()
							.int()
							.min(0)
							.max(100)
							.optional()
							.describe(
								"Videos: the video's own sound under the music, 0 to 100. Default 50, as in TikTok's app; 0 mutes it.",
							),
						startMs: z
							.number()
							.int()
							.min(0)
							.max(3600000)
							.optional()
							.describe(
								'Videos: where in the track the music starts, in milliseconds. Default 0.',
							),
						endMs: z
							.number()
							.int()
							.min(0)
							.max(3600000)
							.optional()
							.describe(
								"Videos: where in the track it ends, in milliseconds, after startMs. Default: startMs plus the video's length.",
							),
					})
					.optional()
					.describe(
						"Music from TikTok's library, for a video or photo post that publishes (not a draft, not with autoAddMusic). Photos take only trackId.",
					),
				coverOffsetMs: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						"Videos: the frame this many milliseconds in becomes the cover. It must be within the video: TikTok fails a post whose cover is past its end. TikTok's default is 0, the first frame. Not with `coverMediaId`, nor in a draft, where TikTok ignores it.",
					),
				coverMediaId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"Videos: an image uploaded to Rizamo, by its media id, as the cover: JPG, PNG or WebP, at least 360 by 360 pixels. TikTok downloads covers only from Rizamo's own media links, so a cover is media, not a link. Not with `coverOffsetMs`.",
					),
				coverIndex: z
					.number()
					.int()
					.min(0)
					.max(34)
					.optional()
					.describe(
						"Photos: which photo is the cover, from 0 (the first, TikTok's default).",
					),
				draft: z
					.boolean()
					.optional()
					.describe(
						"Send it to the creator's TikTok inbox as a draft instead of publishing. The person finishes it in the TikTok app, where TikTok asks for every other choice; the target is published once it reaches the inbox, with no link.",
					),
				consent: z
					.literal(true)
					.optional()
					.describe(
						"Required to publish: true states that the person saw the post, the account's name and these choices, and agreed to TikTok's Music Usage Confirmation (and its Branded Content Policy for branded content).",
					),
			})
			.optional(),
		threads: z
			.object({
				linkAttachment: z
					.string()
					.max(2048)
					.optional()
					.describe(
						'Text posts (no image or video) without a poll: a link shown as a preview card. Left out, Threads makes the card from the first link in the text. A post takes at most 5 different links, this one included.',
					),
				poll: z
					.object({
						options: z
							.array(z.string().min(1).max(25))
							.min(2)
							.max(4)
							.describe('2 to 4 answers, each 1 to 25 characters.'),
					})
					.optional()
					.describe(
						'Text posts (no image or video) without a link card: a poll. Threads decides when it ends.',
					),
				topicTag: z
					.string()
					.min(1)
					.max(50)
					.regex(/^[^.&]+$/)
					.optional()
					.describe(
						"The post's topic, 1 to 50 characters, without periods (.) or ampersands (&). One per post. Threads refuses a video whose text's first hashtag is not its topic: it then goes out without the topic, and its target's `error` says so.",
					),
				replyControl: z
					.enum([
						'everyone',
						'accounts_you_follow',
						'mentioned_only',
						'parent_post_author_only',
						'followers_only',
					])
					.optional()
					.describe(
						"Who may reply: everyone (Threads' default), accounts_you_follow, mentioned_only, parent_post_author_only or followers_only. On a chain, every post of it.",
					),
				quotePostId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"Quote another Threads post, by its id on Threads (a network post's `networkPostId`).",
					),
				isAiGenerated: z
					.boolean()
					.optional()
					.describe(
						'Labels the post as made with AI (Threads\' "AI info"): text, image, video and carousel posts, and every post of its chain.',
					),
			})
			.optional(),
		linkedin: z
			.object({
				title: z
					.string()
					.min(1)
					.max(200)
					.optional()
					.describe(
						'Documents (required) and videos: the title LinkedIn shows on the file. Not on other posts.',
					),
				poll: z
					.object({
						question: z
							.string()
							.min(1)
							.max(140)
							.describe(
								'Up to 140 characters. LinkedIn bars questions on political opinions, health and other sensitive data.',
							),
						options: z
							.array(z.string().min(1).max(30))
							.min(2)
							.max(4)
							.describe('2 to 4 answers, each up to 30 characters.'),
						days: z
							.union([z.literal(1), z.literal(3), z.literal(7), z.literal(14)])
							.optional()
							.describe(
								'How long it stays open: 1, 3, 7 or 14 days. Left out: 7.',
							),
					})
					.optional()
					.describe(
						'Feed posts without files: a poll under the text. No link card goes with it, and nothing of it changes once it is live.',
					),
				thumbnailMediaId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"Videos: an image uploaded to Rizamo, by its media id, as the video's thumbnail.",
					),
				visibility: z
					.enum(['public', 'connections'])
					.optional()
					.describe(
						"Profiles only: who sees the post, anyone (public, the default) or the person's connections.",
					),
				disableComments: z
					.boolean()
					.optional()
					.describe(
						"Turns comments off, right after the post goes out: LinkedIn takes it as a second call, which deletes any comment made in between, so not with a first comment. If that call fails, the post stays live with comments on and the target's `error` says so.",
					),
				disableReshare: z
					.boolean()
					.optional()
					.describe('Stops other people from resharing the post.'),
				reshareOf: z
					.string()
					.max(100)
					.regex(/^urn:li:(share|ugcPost):\d+$/)
					.optional()
					.describe(
						"Reshare a LinkedIn post, by its URN (a network post's `networkId`), with the target's text above it. No files, poll or title.",
					),
				callToAction: z
					.object({
						label: z
							.enum([
								'learn_more',
								'sign_up',
								'register',
								'apply',
								'download',
								'subscribe',
								'join',
								'attend',
								'request_demo',
								'see_more',
								'view_quote',
								'buy_now',
								'shop_now',
							])
							.describe(
								"What the button says: learn_more (Learn more), sign_up (Sign up), register (Register), and LinkedIn's others.",
							),
					})
					.optional()
					.describe(
						"Link posts only: a button on the post's link card that opens its link, the first link in the text. Not with files, a poll or a reshare: LinkedIn shows none on images, videos or documents. If Rizamo cannot read the link's page to make the card, the post goes without the button and the target's `error` says so.",
					),
			})
			.optional(),
		youtube: z
			.object({
				title: z
					.string()
					.min(1)
					.max(100)
					.regex(/^[^<>]*$/)
					.optional()
					.describe(
						"The video's title, 1 to 100 characters, without < or >. Left out: the text's first line, cut at 100 characters. The text is the description.",
					),
				privacy: z
					.enum(['public', 'unlisted', 'private'])
					.optional()
					.describe(
						"Who can watch it: public (YouTube's default when left out), unlisted or private. With `publishAt`, private.",
					),
				madeForKids: z
					.boolean()
					.optional()
					.describe(
						"Whether the video is made for kids (YouTube's audience setting, COPPA). Required to schedule or publish, with no default: the person's own declaration. Made for kids turns off comments and personalized ads on YouTube.",
					),
				tags: z
					.array(
						z
							.string()
							.min(1)
							.max(100)
							.regex(/^[^<>,]*$/),
					)
					.max(100)
					.optional()
					.describe(
						'Keywords, at most 500 characters in all as YouTube counts them (a comma between tags, quotes around a tag with a space).',
					),
				categoryId: z
					.string()
					.regex(/^\d{1,4}$/)
					.optional()
					.describe(
						"YouTube's video category id, such as 22 (People & Blogs) or 28 (Science & Technology). Left out, YouTube picks the channel's default.",
					),
				publishAt: z
					.string()
					.optional()
					.describe(
						"When YouTube makes the video public, after Rizamo uploads it as private at the post's time (YouTube's own scheduling). In the future, and with `privacy` private or left out. To have Rizamo upload it later instead, schedule the post.",
					),
				isAiGenerated: z
					.boolean()
					.optional()
					.describe(
						"Discloses realistic altered or synthetic content (YouTube's `containsSyntheticMedia`).",
					),
				paidProductPlacement: z
					.boolean()
					.optional()
					.describe(
						"Whether the video has paid product placement (YouTube's `hasPaidProductPlacement`): true declares it, false declares there is none. Left out, Rizamo sends nothing and the video declares nothing: since November 16, 2026, YouTube no longer reads a missing answer as false. It is the person's own declaration.",
					),
				thumbnailMediaId: z
					.string()
					.max(100)
					.optional()
					.describe(
						'An image to use as the thumbnail (JPEG or PNG, up to 2 MB), set once the video is live. YouTube takes custom thumbnails only from channels it has verified.',
					),
				notifySubscribers: z
					.boolean()
					.optional()
					.describe(
						"Whether YouTube tells subscribers about the video. Left out: yes, YouTube's default.",
					),
				license: z
					.enum(['youtube', 'creativeCommon'])
					.optional()
					.describe(
						"The video's license: youtube (the standard YouTube license, the default) or creativeCommon.",
					),
				embeddable: z
					.boolean()
					.optional()
					.describe(
						"Whether other sites may embed it. Left out: yes, YouTube's default.",
					),
			})
			.optional(),
		google: z
			.object({
				callToAction: z
					.object({
						type: z
							.enum(['book', 'order', 'shop', 'learn_more', 'sign_up', 'call'])
							.describe(
								"What the button says: book (Book), order (Order online), shop (Buy), learn_more (Learn more), sign_up (Sign up), call (Call now, which dials the profile's phone number).",
							),
						url: z
							.string()
							.max(2048)
							.optional()
							.describe(
								'Where the button opens: required for every button but call, which takes none.',
							),
					})
					.optional()
					.describe(
						'Updates and events: a button under the post. Not on offers, where Google shows its own View offer button.',
					),
				title: z
					.string()
					.min(1)
					.max(58)
					.optional()
					.describe(
						'Events and offers (required): the title Google shows, up to 58 characters. Not on updates.',
					),
				startsAt: z
					.string()
					.optional()
					.describe(
						"Events and offers (required): when it starts, sent to Google in the profile's time zone. Not on updates.",
					),
				endsAt: z
					.string()
					.optional()
					.describe(
						'Events and offers (required): when it ends, after it starts and after the post goes out. Not on updates.',
					),
				couponCode: z
					.string()
					.min(1)
					.max(58)
					.optional()
					.describe(
						'Offers: a code people show in store or type online, up to 58 characters. An offer needs at least one of couponCode, redeemUrl and terms.',
					),
				redeemUrl: z
					.string()
					.max(2048)
					.optional()
					.describe(
						'Offers: where people redeem it online. An offer needs at least one of couponCode, redeemUrl and terms.',
					),
				terms: z
					.string()
					.min(1)
					.max(1500)
					.optional()
					.describe(
						'Offers: terms and conditions, up to 1,500 characters. An offer needs at least one of couponCode, redeemUrl and terms.',
					),
			})
			.optional(),
		bluesky: z
			.object({
				linkCard: z
					.boolean()
					.optional()
					.describe(
						'Posts without files: the preview card of the first link in the text. Left out, the post has it; false leaves it out, in every post of a thread.',
					),
			})
			.optional(),
		telegram: z
			.object({
				format: z
					.enum(['html'])
					.optional()
					.describe(
						"html: the text is Telegram's HTML (<b>, <i>, <u>, <s>, <a href>, <code>, <pre>, <blockquote>, <tg-spoiler>), which Telegram checks when it goes out. Left out: plain text, Telegram finding links, mentions and hashtags itself.",
					),
				silent: z
					.boolean()
					.optional()
					.describe(
						'Sends the message without a sound: subscribers get a notification that makes none.',
					),
				linkPreview: z
					.boolean()
					.optional()
					.describe(
						'Messages without files: the preview of the first link in the text. Left out, the message has it; false leaves it out.',
					),
				topicId: z
					.number()
					.int()
					.gt(0)
					.optional()
					.describe(
						"Groups with topics: the topic the message goes to, by Telegram's id (its message thread id). Left out: the group's General topic.",
					),
				protectContent: z
					.boolean()
					.optional()
					.describe('Stops people from forwarding or saving the message.'),
			})
			.optional(),
		x: z
			.object({
				whoCanReply: z
					.enum([
						'everyone',
						'following',
						'mentioned',
						'subscribers',
						'verified',
					])
					.optional()
					.describe(
						"Who may reply: everyone (X's default), following (accounts it follows), mentioned (accounts the post mentions), subscribers or verified. Set by the first post for its whole thread.",
					),
				poll: z
					.object({
						options: z
							.array(z.string().min(1).max(25))
							.min(2)
							.max(4)
							.describe('2 to 4 answers, each up to 25 characters.'),
						minutes: z
							.number()
							.int()
							.min(5)
							.max(10080)
							.describe(
								'How long it stays open, in minutes: 5 to 10,080 (7 days).',
							),
					})
					.optional()
					.describe(
						'Posts without files: a poll under the text. Nothing of it changes once it is live.',
					),
				madeWithAi: z
					.boolean()
					.optional()
					.describe(
						'Labels the post as made with AI, on every post of its thread.',
					),
				paidPartnership: z
					.boolean()
					.optional()
					.describe('Labels the post as a paid partnership.'),
			})
			.optional(),
		discord: z
			.object({
				channelId: z
					.string()
					.max(100)
					.optional()
					.describe(
						"Required: the channel the message goes to, by Discord's id (its digits). `accounts.listDiscordChannels` gives the server's channels, for the person to choose; there is no default.",
					),
				title: z
					.string()
					.min(1)
					.max(100)
					.optional()
					.describe(
						"A forum or media channel's post: its title, up to 100 characters, required there. Other channels take none.",
					),
				tagIds: z
					.array(z.string().max(100))
					.max(5)
					.optional()
					.describe(
						"A forum or media channel's post: up to 5 of the channel's tags, by Discord's id, from its listing. A channel that requires a tag needs one.",
					),
				threadName: z
					.string()
					.min(1)
					.max(100)
					.optional()
					.describe(
						"A text or announcement channel's message: opens a thread under it with this name, up to 100 characters, for replies.",
					),
				poll: z
					.object({
						question: z
							.string()
							.min(1)
							.max(300)
							.describe('Up to 300 characters.'),
						answers: z
							.array(z.string().min(1).max(55))
							.min(2)
							.max(10)
							.describe('2 to 10 answers, each up to 55 characters.'),
						hours: z
							.number()
							.int()
							.min(1)
							.max(768)
							.optional()
							.describe(
								'How long it stays open, in hours: 1 to 768 (32 days). Left out: 24.',
							),
						multiple: z
							.boolean()
							.optional()
							.describe('People may pick more than one answer. Left out: one.'),
					})
					.optional()
					.describe(
						'A poll in the message, which takes no files. The text, if any, goes above it. Nothing of it changes once it is live.',
					),
				silent: z
					.boolean()
					.optional()
					.describe(
						"Sends the message without notifying anyone (Discord's @silent): mentions still show, with no sound or push.",
					),
				linkPreview: z
					.boolean()
					.optional()
					.describe(
						'The previews of the links in the text. Left out, the message has them; false leaves them out.',
					),
				crosspost: z
					.boolean()
					.optional()
					.describe(
						"An announcement channel's message: also sent to every server that follows the channel. Left out, it is; false keeps it in this server. Other channels ignore it.",
					),
				username: z
					.string()
					.min(1)
					.max(80)
					.optional()
					.describe(
						'The name the message shows, up to 80 characters, without "clyde" or "discord". Left out: the server\'s name.',
					),
				pictureUrl: z
					.string()
					.max(2048)
					.optional()
					.describe(
						"The picture the message shows, by a link to an image. Left out: the server's icon.",
					),
			})
			.optional(),
		mastodon: z
			.object({
				poll: z
					.object({
						options: z
							.array(z.string().min(1).max(50))
							.min(2)
							.max(4)
							.describe(
								'2 to 4 answers, each different and up to 50 characters.',
							),
						minutes: z
							.number()
							.int()
							.min(5)
							.max(43829)
							.describe(
								'How long it stays open, in minutes: 5 to 43,829 (a month).',
							),
						multiple: z
							.boolean()
							.optional()
							.describe('People may pick more than one answer. Left out: one.'),
						hideTotals: z
							.boolean()
							.optional()
							.describe(
								'The counts stay hidden until the poll closes. Left out: they show.',
							),
					})
					.optional()
					.describe('Posts without files: a poll under the text.'),
				contentWarning: z
					.string()
					.min(1)
					.max(500)
					.optional()
					.describe(
						"A line shown in place of the post until the person opens it (Mastodon's content warning), on every post of a thread. It counts toward the post's length.",
					),
				sensitive: z
					.boolean()
					.optional()
					.describe(
						'The images or video show blurred until the person opens them. A content warning does it too.',
					),
				visibility: z
					.enum(['public', 'unlisted', 'followers'])
					.optional()
					.describe(
						"public: everyone, and the server's public timelines. unlisted: everyone, but not in those timelines or in search. followers: the account's followers only. Left out: the account's own default.",
					),
				language: z
					.string()
					.regex(/^[a-z]{2,3}$/)
					.optional()
					.describe(
						"The post's language, an ISO 639 code (en, pt, de), for people who filter by language. Left out: the account's own default.",
					),
			})
			.optional(),
	})
	.describe(
		"Each network's own choices, by network. A network only reads its own.",
	);
