import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
// An ID is a part of the address, so only the form the vendor uses gets through. It is encoded once, and never decoded.
const segment = identifier.refine((value) => /^[\w-]+$/.test(String(value)));
const workspaceId = z.union([z.string().min(1), z.number()]);
const when = z.iso.datetime({ offset: true });
// Publer's own examples also leave out the seconds.
const moment = z
	.string()
	.refine(
		(v) =>
			z.iso
				.datetime({ offset: true })
				.safeParse(v.replace(/T(\d{2}:\d{2})(?=Z|[+-])/, 'T$1:00')).success,
		{
			message:
				'Use a date and time with a time zone, such as 2027-05-15T14:30:00Z.',
		},
	);
const day = z.iso.date();
// The plan of an account is passed on as Publer sends it.
const custom = z.record(z.string(), z.json());
// When a follow-up runs, as https://publer.com/docs/posting/create-posts/content-types/post-callbacks.md describes it.
const span = z.strictObject({
	duration: z.number().int().min(0),
	unit: z.enum(['Minute', 'Hour', 'Day', 'Week']),
});
const limit = z.strictObject({
	comparison: z
		.enum(['gt', 'lt'])
		.describe('gt for more than, lt for less than.'),
	value: z.number().min(0),
});
const conditions = z.strictObject({
	relation: z
		.enum(['AND', 'OR'])
		.optional()
		.describe('Whether all clauses must hold, or one.'),
	clauses: z
		.strictObject({
			age: span.optional().describe('Time since the post went out.'),
			engagements: limit.optional(),
			reach: limit.optional(),
		})
		.refine((v) => Boolean(v.age || v.engagements || v.reach), {
			message: 'Give at least one clause: age, engagements or reach.',
		}),
});
const share = z
	.strictObject({
		account_ids: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Accounts to share the post to, from accounts.list.'),
		crossshare: z
			.strictObject({ enabled: z.boolean(), dark_mode: z.boolean().optional() })
			.optional()
			.describe(
				'For a Threads account: also share the post to the Story of its linked Instagram account.',
			),
		text: z
			.string()
			.optional()
			.describe('Text of the share. Google Business Profiles need one.'),
		conditions: conditions.optional(),
		delay: span.optional().describe('Time between two shares.'),
	})
	.refine((v) => Boolean(v.account_ids || v.crossshare), {
		message: 'Name the accounts to share to, or crossshare for Threads.',
	});
const removal = z.strictObject({
	conditions,
	hide: z
		.boolean()
		.optional()
		.describe('true hides the post instead, where the network can.'),
});
// Every post of one call goes to the same accounts, in the same order. Publer doesn't say what happens otherwise.
const sameAccounts = (posts: { accounts: { id: string }[] }[]) =>
	posts.every(
		(p) =>
			JSON.stringify(p.accounts.map((a) => a.id)) ===
			JSON.stringify(posts[0]?.accounts.map((a) => a.id)),
	);
const same = {
	message:
		'Every post of one call needs the same accounts in the same order. Use one call per set of accounts.',
};
const blocks = z.array(
	z.looseObject({
		id: identifier.describe('Block unique identifier'),
		type: z
			.enum([
				'paragraph',
				'header',
				'list',
				'media',
				'table',
				'delimiter',
				'code',
				'html',
				'quote',
			])
			.describe('Block type'),
		data: z
			.looseObject({
				text: z
					.string()
					.optional()
					.describe('Text content for paragraph, header, quote blocks'),
				level: z.number().int().optional().describe('Header level (1-6)'),
				style: z
					.enum(['ordered', 'unordered'])
					.optional()
					.describe('List style'),
				items: z.array(z.string()).optional().describe('List items'),
				url: z.string().optional().describe('Media URL'),
				type: z.enum(['photo', 'video']).optional().describe('Media type'),
				stretched: z
					.boolean()
					.optional()
					.describe('Whether media is stretched'),
				withHeadings: z
					.boolean()
					.optional()
					.describe('Whether table has headings'),
				content: z.array(z.string()).optional().describe('Table content'),
				code: z.string().optional().describe('Code content'),
				html: z.string().optional().describe('HTML content'),
				caption: z
					.string()
					.nullable()
					.optional()
					.describe('Quote caption/author'),
			})
			.describe('Block-specific data'),
	}),
);
const mediaItems = z.array(
	z.looseObject({
		id: identifier
			.optional()
			.describe(
				'Media ID from Media Upload or Listing Media, or `"external"` together with `path`',
			),
		type: z.enum(['photo', 'video', 'gif']).optional(),
		caption: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Alt text for the image. There is no `alt_text` field: alt text is the media item's `caption`. Used as alt text on Instagram, Threads, LinkedIn, Bluesky, Mastodon, X and Facebook, and on the first image only on Pinterest. Telegram shows it as a visible photo caption. TikTok and Google Business Profile ignore it.",
			),
		path: z
			.string()
			.optional()
			.describe('Public URL of the file. Required when `id` is `"external"`.'),
	}),
);
const cards = z.array(
	z.looseObject({
		url: z.string().describe('URL of the link'),
		provider_display: z
			.string()
			.optional()
			.describe('Display name of the link provider (typically domain name)'),
		original_description: z
			.string()
			.optional()
			.describe('Original meta description of the linked webpage'),
		original_title: z
			.string()
			.optional()
			.describe('Original meta title of the linked webpage'),
		original_images: z
			.array(z.string())
			.optional()
			.describe('Array of original images found on the linked webpage'),
		original_url: z
			.string()
			.optional()
			.describe('Original URL without protocol'),
		description: z
			.string()
			.describe('Description to use in the link preview (can be customized)'),
		title: z
			.string()
			.describe('Title to use in the link preview (can be customized)'),
		images: z
			.array(z.string())
			.describe('Images to use in the link preview (can be customized)'),
		default_image: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Index of the default image to display in the preview (0-based)',
			),
		caption: z
			.string()
			.nullable()
			.optional()
			.describe('Additional caption for the link'),
		call_to_action: z
			.enum([
				'NO_BUTTON',
				'SHOP_NOW',
				'BOOK_TRAVEL',
				'LEARN_MORE',
				'SIGN_UP',
				'DOWNLOAD',
				'GET_OFFER',
				'GET_DIRECTIONS',
				'BUY_NOW',
				'CALL_NOW',
				'APPLY_NOW',
				'MESSAGE_PAGE',
				'SEND_MESSAGE',
				'CONTACT_US',
				'SUBSCRIBE',
				'USE_APP',
				'PLAY_GAME',
				'WATCH_VIDEO',
				'WATCH_MORE',
				'OPEN_LINK',
			])
			.optional()
			.describe('Call-to-action button type for the link preview'),
		phone_number: z
			.string()
			.optional()
			.describe('Phone number to use with CALL_NOW call-to-action button'),
		customized: z
			.boolean()
			.optional()
			.describe(
				'Whether this sublink has been customized from the original link preview',
			),
	}),
);
const network = {
	facebook: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link', 'gif', 'carousel'])
				.describe(
					'Content type for Facebook. `carousel` is the multi-link post: Pages only, needs `sublinks`. For reels and stories set `details.type`.',
				),
			text: z.string().optional().describe('Post text content'),
			title: z
				.string()
				.optional()
				.describe('Video title (for videos, truncated to 255 chars)'),
			excerpt: z.string().optional().describe('Post excerpt'),
			url: z.string().optional().describe('Link URL for link posts'),
			question: z.string().optional().describe('Poll question'),
			duration: z.number().int().optional().describe('Poll duration in hours'),
			details: z
				.looseObject({
					type: z
						.enum(['reel', 'story'])
						.optional()
						.describe('Network-specific content type'),
					text_format_preset_id: z
						.enum([
							'106018623298955',
							'365653833956649',
							'618093735238824',
							'191761991491375',
							'2193627793985415',
							'200521337465306',
							'1821844087883360',
							'177465482945164',
							'160419724814650',
							'248623902401250',
							'240401816771706',
							'1868855943417360',
							'255989551804163',
							'1792915444087912',
							'1654916007940525',
							'1679248482160767',
							'518948401838663',
							'423339708139719',
							'204187940028597',
							'621731364695726',
							'518596398537417',
							'134273813910336',
							'217321755510854',
							'323371698179784',
							'901751159967576',
							'552118025129095',
							'263789377694911',
							'606643333067842',
							'458988134561491',
							'548109108916650',
							'175493843120364',
							'338976169966519',
							'206513879997925',
							'168373304017982',
							'1271157196337260',
							'174496469882866',
							'862667370603267',
							'127541261450947',
							'218067308976029',
							'688479024672716',
							'238863426886624',
							'301029513638534',
							'154977255088164',
							'1941912679424590',
							'396343990807392',
							'143093446467972',
							'161409924510923',
							'145893972683590',
							'217761075370932',
							'931584293685988',
							'148862695775447',
							'100114277230063',
							'558836317844129',
							'172497526576609',
							'433967226963128',
							'197865920864520',
							'643122496026756',
							'762009070855346',
							'228164237768720',
							'146487026137131',
							'221828835275596',
							'1903718606535395',
							'1881421442117417',
							'249307305544279',
							'1777259169190672',
							'303063890126415',
							'122708641613922',
							'319468561816672',
							'121945541697934',
							'288211338285858',
							'446330032368780',
							'219266485227663',
							'1289741387813798',
							'1365883126823705',
						])
						.optional()
						.describe('Background color for the post'),
					reminder: z
						.boolean()
						.optional()
						.describe('Use reminder publishing instead of API'),
					sponsor: z
						.looseObject({
							id: identifier.optional().describe('Sponsor Facebook ID'),
							name: z.string().optional().describe('Sponsor name'),
							verified: z
								.boolean()
								.optional()
								.describe('Whether sponsor is verified'),
							boost: z
								.boolean()
								.optional()
								.describe('Whether post can be boosted'),
						})
						.optional()
						.describe('Sponsor information for branded content'),
				})
				.optional()
				.describe('Details for the post'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
			sublinks: cards.optional().describe('Facebook carousel sublinks'),
			tags: z.array(z.string()).optional().describe('Post tags'),
			categories: z.array(z.string()).optional().describe('Post categories'),
			featured_media: z
				.looseObject({
					path: z.string().optional().describe('Path to featured media'),
				})
				.optional()
				.describe('Featured media information'),
			options: z.array(z.string()).optional().describe('Poll options'),
		})
		.optional(),
	instagram: z
		.looseObject({
			type: z
				.enum(['photo', 'video', 'multimedia'])
				.describe(
					'Content type for Instagram. `photo` with 1 image, or 2–20 images for a carousel (extra images are dropped). `video` is published as a Reel. For stories and reels set `details.type`. There is no `carousel` type for Instagram. `multimedia`: a carousel mixing photos and videos.',
				),
			text: z.string().optional().describe('Caption text'),
			media: mediaItems.optional().describe('Media items to include'),
			details: z
				.looseObject({
					type: z
						.enum(['reel', 'story'])
						.optional()
						.describe('Network-specific content type'),
					audio: z.string().optional().describe('Audio name for the reel'),
					feed: z
						.boolean()
						.optional()
						.describe('Whether to share the reel to feed'),
					audio_configuration: z
						.looseObject({
							audio_id: identifier.describe(
								'ID of the sound, from `GET /sounds/instagram`',
							),
							audio_volume: z
								.number()
								.int()
								.min(1)
								.max(100)
								.optional()
								.describe(
									"Volume of the added sound, 1–100. Values outside the range are clamped. Omit it for Instagram's default (100).",
								),
							video_volume: z
								.number()
								.int()
								.min(1)
								.max(100)
								.optional()
								.describe(
									"Volume of the video's own audio, 1–100. Values outside the range are clamped. Omit it for Instagram's default (100).",
								),
							title: z.string().optional(),
							display_artist: z.string().optional(),
							ig_username: z.string().optional(),
							download_url: z.string().optional(),
							cover_artwork_thumbnail_uri: z.string().optional(),
							cover_artwork_thumbnail_url: z.string().optional(),
							profile_picture_url: z.string().optional(),
							on_platform_audio_preview_link: z.string().optional(),
						})
						.optional()
						.describe(
							'Instagram Reels only: adds a sound from the Instagram audio library to the Reel. Only `audio_id`, `audio_volume` and `video_volume` are sent to Instagram. The other fields are optional and are stored with the post so Publer can show the sound. Ignored for accounts connected with Instagram Login.',
						),
				})
				.optional()
				.describe('Details for the post'),
		})
		.optional(),
	twitter: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link', 'gif', 'poll', 'multimedia'])
				.describe(
					"Content type for Twitter/X. `photo`: up to 20 photos (extra photos are dropped). `video`: one video. `gif`: one GIF. `multimedia`: 2–20 photos, videos and GIFs in one post, in the order of `media`, with each item's own `type` (extra items are dropped).",
				),
			text: z.string().optional().describe('Tweet text'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
			options: z
				.array(z.string())
				.optional()
				.describe("Options for poll posts (required when type='poll')"),
			duration: z
				.number()
				.int()
				.optional()
				.describe("Duration of the poll in days (required when type='poll')"),
			details: z
				.looseObject({
					type: z
						.enum(['long_post'])
						.optional()
						.describe('Specific tweet type for long posts'),
					community: z
						.looseObject({
							id: identifier.optional().describe('Community ID'),
							name: z.string().optional().describe('Community name'),
							share_with_followers: z
								.boolean()
								.optional()
								.describe(
									'Also share the post with your followers. Missing = `true`',
								),
						})
						.optional()
						.describe('Community to post in'),
				})
				.optional()
				.describe('Twitter-specific publishing details'),
		})
		.optional(),
	linkedin: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link', 'poll', 'gif'])
				.describe('Content type for LinkedIn'),
			text: z.string().optional().describe('Post text content'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
			options: z
				.array(z.string())
				.optional()
				.describe("Options for poll posts (required when type='poll')"),
			duration: z
				.number()
				.int()
				.optional()
				.describe("Duration of the poll in days (required when type='poll')"),
			question: z
				.string()
				.optional()
				.describe("Poll question (required for LinkedIn when type='poll')"),
			details: z
				.looseObject({
					type: z.enum(['document']).optional().describe('PDF document type'),
				})
				.optional()
				.describe('Details for the post'),
		})
		.optional(),
	pinterest: z
		.looseObject({
			type: z
				.enum(['photo', 'video', 'gif'])
				.describe('Content type for Pinterest'),
			text: z.string().optional().describe('Pin description'),
			url: z.string().optional().describe('Destination link of the Pin'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
			title: z.string().optional().describe('Title of the pin'),
		})
		.optional(),
	google: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link'])
				.describe('Content type for Google Business'),
			text: z.string().optional().describe('Post text content'),
			title: z.string().optional().describe('Post title'),
			url: z.string().optional().describe('URL to link to'),
			media: mediaItems.optional().describe('Media items to include'),
			details: z
				.looseObject({
					type: z
						.enum(['photo', 'event', 'offer'])
						.optional()
						.describe('Content type'),
					title: z.string().optional().describe('Event title'),
					start: z.string().optional().describe('Event start time'),
					end: z.string().optional().describe('Event end time'),
					coupon: z.string().optional().describe('Coupon code for the offer'),
					terms: z
						.string()
						.optional()
						.describe('Terms and conditions Url for the offer'),
				})
				.optional()
				.describe('Details for the post'),
		})
		.optional(),
	youtube: z
		.looseObject({
			type: z.enum(['video']).describe('Content type for YouTube'),
			media: mediaItems.optional().describe('Video to upload'),
			title: z.string().optional().describe('Video title'),
			text: z
				.string()
				.optional()
				.describe(
					'Video description, up to 5,000 characters (longer text is cut). If `title` is empty, the start of this text is used as the title.',
				),
			details: z
				.looseObject({
					type: z
						.enum(['short'])
						.optional()
						.describe('Network-specific content type'),
					privacy: z
						.enum(['public', 'unlisted', 'private'])
						.optional()
						.describe('Privacy setting for the short'),
				})
				.optional()
				.describe('Details for the post'),
		})
		.optional(),
	tiktok: z
		.looseObject({
			type: z
				.enum(['video', 'photo'])
				.describe(
					'Content type for TikTok. Several images in a `photo` post make a photo carousel.',
				),
			text: z.string().optional().describe('Caption text'),
			title: z.string().optional().describe('Video title (for video type)'),
			media: mediaItems.optional().describe('Media items to include'),
			details: z
				.looseObject({
					privacy: z
						.enum([
							'PUBLIC_TO_EVERYONE',
							'MUTUAL_FOLLOW_FRIENDS',
							'FOLLOWER_OF_CREATOR',
							'SELF_ONLY',
						])
						.optional()
						.describe('Privacy level for the post'),
					comment: z
						.boolean()
						.optional()
						.describe('Enable comments (true = enable, false = disable)'),
					duet: z.boolean().optional().describe('Enable duets'),
					stitch: z.boolean().optional().describe('Enable stitch'),
					promotional: z
						.boolean()
						.optional()
						.describe('Mark as branded/promotional content'),
					paid: z.boolean().optional().describe('Mark as paid partnership'),
					auto_add_music: z
						.boolean()
						.optional()
						.describe('Auto add music to photo posts'),
					reminder: z
						.boolean()
						.optional()
						.describe('Use reminder publishing instead of direct API'),
				})
				.optional()
				.describe('TikTok-specific publishing details'),
		})
		.optional(),
	wordpress_oauth: z
		.looseObject({
			type: z.enum(['article']).describe('Content type for WordPress'),
			text: z.string().optional().describe('Post text content'),
			excerpt: z.string().optional().describe('Short excerpt of the article'),
			title: z.string().optional().describe('Article title'),
			url: z.string().optional().describe('Article URL slug'),
			content: blocks,
			categories: z
				.array(z.string())
				.optional()
				.describe('Article category IDs'),
			tags: z.array(z.string()).optional().describe('Article tag IDs'),
			featured_media: z
				.looseObject({
					path: z.string().optional().describe('Path to featured media'),
				})
				.optional()
				.describe('Featured media information'),
		})
		.optional(),
	wordpress_basic: z
		.looseObject({
			type: z.enum(['article']).describe('Content type for WordPress'),
			text: z.string().optional().describe('Post text content'),
			excerpt: z.string().optional().describe('Short excerpt of the article'),
			title: z.string().optional().describe('Article title'),
			url: z.string().optional().describe('Article URL slug'),
			content: blocks,
			categories: z
				.array(z.string())
				.optional()
				.describe('Article category IDs'),
			tags: z.array(z.string()).optional().describe('Article tag IDs'),
			featured_media: z
				.looseObject({
					path: z.string().optional().describe('Path to featured media'),
				})
				.optional()
				.describe('Featured media information'),
		})
		.optional(),
	telegram: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link', 'gif'])
				.describe('Content type for Telegram'),
			text: z.string().optional().describe('Message text'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
		})
		.optional(),
	mastodon: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link', 'gif', 'poll'])
				.describe('Content type for Mastodon'),
			title: z
				.string()
				.optional()
				.describe(
					'Content warning shown before the post. Not used on link posts.',
				),
			text: z.string().optional().describe('Post text content'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
			options: z
				.array(z.string())
				.optional()
				.describe("Options for poll posts (required when type='poll')"),
			duration: z
				.number()
				.int()
				.optional()
				.describe("Duration of the poll in days (required when type='poll')"),
		})
		.optional(),
	threads: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link', 'multimedia'])
				.describe('Content type for Threads'),
			text: z.string().optional().describe('Post text content'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
		})
		.optional(),
	bluesky: z
		.looseObject({
			type: z
				.enum(['status', 'photo', 'video', 'link'])
				.describe('Content type for Bluesky'),
			text: z.string().optional().describe('Post text content'),
			media: mediaItems.optional().describe('Media items to include'),
			link: z
				.looseObject({
					url: z.string().optional().describe('URL to link to'),
					title: z.string().optional().describe('Title of the link'),
					description: z
						.string()
						.optional()
						.describe('Description of the link'),
					image_id: identifier
						.optional()
						.describe('ID of the image to use for link preview'),
				})
				.optional()
				.describe('Link details for link posts'),
		})
		.optional(),
};
const anyNetwork = z
	.looseObject({
		type: z.string(),
		text: z.string().optional(),
		media: mediaItems.optional(),
	})
	.describe('Content for every account that has no entry of its own.');

export const publerEndpointInputSchemas = {
	'users.me': z.strictObject({}),
	'workspaces.list': z.strictObject({}),
	'workspaces.get': z.strictObject({
		id: segment.describe('ID of the workspace'),
	}),
	'workspaces.listSignatures': z.strictObject({
		workspace_id: segment.describe(
			'ID of the workspace to retrieve signatures from',
		),
		accounts: z
			.array(z.string())
			.describe('Array of account IDs to filter signatures by'),
	}),
	'workspaces.listMediaOptions': z.strictObject({
		workspace_id: segment.describe(
			'ID of the workspace to retrieve media options from',
		),
		accounts: z
			.array(z.string())
			.describe('Array of account IDs to filter media options by'),
	}),
	'accounts.list': z.strictObject({
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'accounts.get': z.strictObject({
		id: segment.describe('ID of the account'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.list': z
		.strictObject({
			state: z
				.array(
					z.enum([
						'all',
						'scheduled',
						'scheduled_approved',
						'scheduled_pending',
						'scheduled_declined',
						'scheduled_reauth',
						'scheduled_locked',
						'published',
						'published_posted',
						'published_deleted',
						'published_hidden',
						'draft',
						'draft_dated',
						'draft_undated',
						'draft_private',
						'draft_public',
						'failed',
						'recycling',
						'recycling_active',
						'recycling_paused',
						'recycling_expired',
						'recycling_failed',
						'recycling_pending',
						'recycling_declined',
						'recycling_reauth',
						'recycling_locked',
						'recurring',
					]),
				)
				.optional()
				.describe(
					'Only posts in these states. scheduled, published, draft and recycling each cover all their own sub-states.',
				),
			from: z
				.union([day, when])
				.optional()
				.describe(
					'Filter posts scheduled/published after this date - Example: 2025-05-15 Required if `to` is provided',
				),
			to: z
				.union([day, when])
				.optional()
				.describe(
					'Filter posts scheduled/published before this date - Example: 2025-05-15 Required if `from` is provided',
				),
			page: z.number().int().optional().describe('Page number for pagination'),
			account_ids: z
				.array(z.string())
				.optional()
				.describe('Filter posts by multiple account IDs'),
			query: z
				.string()
				.optional()
				.describe('Search query to filter posts by content'),
			postType: z
				.enum([
					'status',
					'link',
					'photo',
					'gif',
					'video',
					'reel',
					'story',
					'short',
					'poll',
					'document',
					'carousel',
					'article',
				])
				.optional()
				.describe(
					'Filter by post type Available options: `status`, `link`, `photo`, `gif`, `video`, `reel`, `story`, `short`, `poll`, `document`, `carousel`, `article` `photo` and `video` also return multimedia posts.',
				),
			member_id: identifier
				.optional()
				.describe('Filter posts by team member ID'),
			workspace_id: workspaceId
				.optional()
				.describe(
					'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
				),
		})
		.refine((v) => (v.from === undefined) === (v.to === undefined), {
			message: 'Send from and to together.',
		}),
	'posts.get': z.strictObject({
		id: segment.describe('ID of the post to retrieve'),
		analytics: z
			.boolean()
			.optional()
			.describe(
				'Include analytics data. Only applies to imported/synced posts; ignored for posts created through Publer.',
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.schedule': z.strictObject({
		posts: z
			.array(
				z.strictObject({
					id: z
						.string()
						.optional()
						.describe(
							'Your own name for the post. Failures in the job are listed under it.',
						),
					networks: z
						.looseObject({ ...network, default: anyNetwork.optional() })
						.refine((v) => Object.keys(v).length > 0)
						.describe(
							'Content for each network, such as {"facebook":{"type":"status","text":"Hello"}}.',
						),
					accounts: z
						.array(
							z.looseObject({
								id: z
									.string()
									.min(1)
									.describe('Account ID, from accounts.list.'),
								scheduled_at: moment
									.optional()
									.describe('When to publish, such as 2027-05-15T14:30:00Z.'),
								comments: z
									.array(
										z.looseObject({
											text: z.string().optional(),
											language: z.string().optional(),
											media: mediaItems.optional(),
											conditions: conditions.optional(),
										}),
									)
									.optional()
									.describe('Follow-up comments to post under the post.'),
								share: share
									.optional()
									.describe(
										'Also publish the post on these other accounts, under the conditions you set.',
									),
								delete: removal
									.optional()
									.describe(
										'Delete or hide the published post by itself once the conditions hold. With only a limit such as fewer than 10 engagements it can go right away, so give an age too. Not for Instagram, TikTok and stories.',
									),
								ai_generated: z
									.boolean()
									.optional()
									.describe('Label the post as made with AI.'),
							}),
						)
						.min(1),
					labels: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								color: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							'Labels for the post. A name that does not exist yet is created.',
						),
					auto: z
						.boolean()
						.optional()
						.describe('Pick the time from the posting schedule.'),
					range: z
						.strictObject({
							start_date: moment.describe('Earliest time.'),
							end_date: moment.nullable().optional().describe('Latest time.'),
						})
						.optional()
						.describe('Period to pick a time from.'),
					share_next: z
						.boolean()
						.optional()
						.describe('Take the very next free slot.'),
					recycling: z
						.looseObject({
							solo: z
								.boolean()
								.optional()
								.describe('Whether to recycle as a solo post'),
							gap: z.number().int().min(1).describe('Gap between recycles'),
							gap_freq: z
								.enum(['Day', 'Week', 'Month'])
								.optional()
								.describe('Frequency of the gap'),
							start_date: day.optional().describe('Start date for recycling'),
							expire_count: z
								.union([
									z.number().int().min(1),
									z.string().regex(/^[1-9]\d*$/),
								])
								.optional()
								.describe('Number of times to recycle'),
							expire_date: day
								.optional()
								.describe('Date when recycling expires'),
						})
						.refine(
							(v) =>
								v.expire_count !== undefined || v.expire_date !== undefined,
							{
								message:
									'Set expire_count or expire_date, or the post repeats without an end.',
							},
						)
						.refine(
							(v) =>
								!v.start_date || !v.expire_date || v.start_date < v.expire_date,
							{ message: 'expire_date must be after start_date.' },
						)
						.optional()
						.describe('Publish the post again and again.'),
				}),
			)
			.min(1)
			.max(500)
			.refine(sameAccounts, same),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.scheduleRecurring': z.strictObject({
		posts: z
			.array(
				z.strictObject({
					id: z
						.string()
						.optional()
						.describe(
							'Your own name for the post. Failures in the job are listed under it.',
						),
					networks: z
						.looseObject({ ...network, default: anyNetwork.optional() })
						.refine((v) => Object.keys(v).length > 0)
						.describe(
							'Content for each network, such as {"facebook":{"type":"status","text":"Hello"}}.',
						),
					accounts: z
						.array(
							z
								.looseObject({
									id: z
										.string()
										.min(1)
										.describe('Account ID, from accounts.list.'),
									comments: z
										.array(
											z.looseObject({
												text: z.string().optional(),
												language: z.string().optional(),
												media: mediaItems.optional(),
												conditions: conditions.optional(),
											}),
										)
										.optional()
										.describe('Follow-up comments to post under the post.'),
									share: share
										.optional()
										.describe(
											'Also publish the post on these other accounts, under the conditions you set.',
										),
									delete: removal
										.optional()
										.describe(
											'Delete or hide the published post by itself once the conditions hold. With only a limit such as fewer than 10 engagements it can go right away, so give an age too. Not for Instagram, TikTok and stories.',
										),
									ai_generated: z
										.boolean()
										.optional()
										.describe('Label the post as made with AI.'),
								})
								.refine((v) => !('scheduled_at' in v), {
									message:
										'This call takes no scheduled_at. Use posts.schedule for a set time.',
								}),
						)
						.min(1),
					labels: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								color: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							'Labels for the post. A name that does not exist yet is created.',
						),
					recurring: z.strictObject({
						start_date: moment.describe('First time.'),
						end_date: moment.describe('Last time.'),
						repeat: z.enum(['daily', 'weekly', 'monthly', 'yearly']),
						repeat_rate: z
							.number()
							.int()
							.min(1)
							.describe(
								'1 for every day, week, month or year, 2 for every other one.',
							),
						days_of_week: z
							.array(z.number().int().min(0).max(6))
							.optional()
							.describe(
								'For weekly posts: the days. 0 is Monday and 6 is Sunday.',
							),
					}),
				}),
			)
			.length(1),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.publish': z.strictObject({
		posts: z
			.array(
				z.strictObject({
					id: z
						.string()
						.optional()
						.describe(
							'Your own name for the post. Failures in the job are listed under it.',
						),
					networks: z
						.looseObject({ ...network, default: anyNetwork.optional() })
						.refine((v) => Object.keys(v).length > 0)
						.describe(
							'Content for each network, such as {"facebook":{"type":"status","text":"Hello"}}.',
						),
					accounts: z
						.array(
							z
								.looseObject({
									id: z
										.string()
										.min(1)
										.describe('Account ID, from accounts.list.'),
									comments: z
										.array(
											z.looseObject({
												text: z.string().optional(),
												language: z.string().optional(),
												media: mediaItems.optional(),
												conditions: conditions.optional(),
											}),
										)
										.optional()
										.describe('Follow-up comments to post under the post.'),
									share: share
										.optional()
										.describe(
											'Also publish the post on these other accounts, under the conditions you set.',
										),
									delete: removal
										.optional()
										.describe(
											'Delete or hide the published post by itself once the conditions hold. With only a limit such as fewer than 10 engagements it can go right away, so give an age too. Not for Instagram, TikTok and stories.',
										),
									ai_generated: z
										.boolean()
										.optional()
										.describe('Label the post as made with AI.'),
								})
								.refine((v) => !('scheduled_at' in v), {
									message:
										'This call takes no scheduled_at. Use posts.schedule for a set time.',
								}),
						)
						.min(1),
					labels: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								color: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							'Labels for the post. A name that does not exist yet is created.',
						),
				}),
			)
			.min(1)
			.max(500)
			.refine(sameAccounts, same),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.saveDrafts': z.strictObject({
		posts: z
			.array(
				z.strictObject({
					id: z
						.string()
						.optional()
						.describe(
							'Your own name for the post. Failures in the job are listed under it.',
						),
					networks: z
						.looseObject({ ...network, default: anyNetwork.optional() })
						.refine((v) => Object.keys(v).length > 0)
						.describe(
							'Content for each network, such as {"facebook":{"type":"status","text":"Hello"}}.',
						),
					accounts: z
						.array(
							z.looseObject({
								id: z
									.string()
									.min(1)
									.describe('Account ID, from accounts.list.'),
								scheduled_at: moment
									.optional()
									.describe('Date to show the draft at in the calendar.'),
								comments: z
									.array(
										z.looseObject({
											text: z.string().optional(),
											language: z.string().optional(),
											media: mediaItems.optional(),
											conditions: conditions.optional(),
										}),
									)
									.optional()
									.describe('Follow-up comments to post under the post.'),
								share: share
									.optional()
									.describe(
										'Also publish the post on these other accounts, under the conditions you set.',
									),
								delete: removal
									.optional()
									.describe(
										'Delete or hide the published post by itself once the conditions hold. With only a limit such as fewer than 10 engagements it can go right away, so give an age too. Not for Instagram, TikTok and stories.',
									),
								ai_generated: z
									.boolean()
									.optional()
									.describe('Label the post as made with AI.'),
							}),
						)
						.min(1),
					labels: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								color: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							'Labels for the post. A name that does not exist yet is created.',
						),
				}),
			)
			.min(1)
			.max(500)
			.refine(sameAccounts, same),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.saveIdeas': z.strictObject({
		visibility: z
			.enum(['public', 'private'])
			.describe(
				'public shows the ideas to the whole workspace, private only to you.',
			),
		ideas: z
			.array(
				z.strictObject({
					type: z.enum(['article', 'status', 'photo', 'video', 'link']),
					name: z.string().optional().describe('Title of the idea.'),
					text: z
						.string()
						.optional()
						.describe('Text, for every type but article.'),
					content: blocks
						.optional()
						.describe('Content blocks, for type article.'),
					media: mediaItems.optional(),
					link: z.looseObject({ url: z.string() }).optional(),
				}),
			)
			.min(1),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.update': z.strictObject({
		id: segment.describe('ID of the post to update'),
		body: z.strictObject({
			post: z
				.strictObject({
					text: z
						.string()
						.optional()
						.describe('The main content text of the post'),
					title: z
						.string()
						.optional()
						.describe('Title for the post (used in some networks)'),
					type: z
						.enum([
							'status',
							'link',
							'photo',
							'gif',
							'video',
							'poll',
							'carousel',
							'article',
							'multimedia',
						])
						.optional()
						.describe(
							'New post type. Send `media` that matches it. Reels, stories, shorts and documents are not types: send `video` (or `photo`) with `details.type`.',
						),
					url: z
						.string()
						.optional()
						.describe('Destination URL (for example the Pinterest pin link)'),
					name: z.string().optional().describe('Idea name (ideas only)'),
					media: z
						.array(
							z.looseObject({
								id: identifier.describe(
									"Media ID (from upload, or from the post's current `media`)",
								),
								type: z
									.enum(['photo', 'video', 'gif'])
									.optional()
									.describe('Required for multimedia posts'),
								caption: z
									.string()
									.nullable()
									.optional()
									.describe('Alt text for the photo'),
							}),
						)
						.optional()
						.describe(
							'Replaces all media of the post. To keep an item, include it: copy `media` from Get Post and edit it.',
						),
					link: z
						.looseObject({
							url: z.string().optional(),
							title: z.string().optional(),
							description: z.string().optional(),
							images: z.array(z.string()).optional(),
						})
						.optional()
						.describe(
							'Link details for link posts. Merged into the current link, so send `title`, `description` and `images` again when you change `url` (fetch them with Extract Link Metadata).',
						),
					details: z
						.looseObject({
							type: z
								.enum(['story', 'reel', 'short', 'document'])
								.optional()
								.describe('Format variant of a photo or video post'),
							privacy: z
								.string()
								.optional()
								.describe('TikTok or YouTube privacy'),
							comment: z
								.boolean()
								.optional()
								.describe('TikTok: allow comments'),
							duet: z.boolean().optional().describe('TikTok: allow duets'),
							stitch: z.boolean().optional().describe('TikTok: allow stitches'),
							ai_generated: z
								.boolean()
								.optional()
								.describe('Label the post as AI-generated content'),
							language: z
								.string()
								.optional()
								.describe('Mastodon post language'),
							reminder: z
								.boolean()
								.optional()
								.describe(
									'Publish via reminder (push notification) instead of automatically',
								),
						})
						.optional()
						.describe(
							"Network options. Merged into the post's current details: keys you don't send keep their values.",
						),
					question: z.string().optional().describe('Poll question (LinkedIn)'),
					options: z.array(z.string()).optional().describe('Poll options'),
					duration: z
						.number()
						.int()
						.optional()
						.describe('Poll duration in days'),
					excerpt: z.string().optional().describe('WordPress excerpt'),
					content: z
						.array(z.record(z.string(), z.json()))
						.optional()
						.describe('WordPress content blocks'),
					tags: z.array(z.string()).optional().describe('WordPress tags'),
					categories: z
						.array(z.string())
						.optional()
						.describe('WordPress categories'),
					featured_media: z
						.strictObject({ path: z.string().optional() })
						.optional()
						.describe('WordPress featured image'),
					sublinks: z
						.array(z.record(z.string(), z.json()))
						.optional()
						.describe('Carousel cards (Facebook link carousel)'),
					labels: z
						.array(
							z.strictObject({
								name: z.string(),
								color: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							"Replaces the post's labels. `[]` removes them all; leave the field out to keep them.",
						),
					location: z
						.strictObject({
							id: identifier.optional(),
							name: z.string().optional(),
						})
						.optional()
						.describe('Location tag (Facebook, Instagram, Threads, X)'),
				})
				.describe(
					'Only the fields you send are changed. Scheduling and state are not changed here: use Reschedule Post and Change Post State.',
				),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.reschedule': z.strictObject({
		id: segment.describe('ID of the post to reschedule'),
		body: z.strictObject({
			scheduled_at: when.describe('New time, such as 2026-10-14T09:30:00Z.'),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.changeState': z.strictObject({
		id: segment.describe('ID of the post'),
		body: z.strictObject({
			post: z.strictObject({
				state: z.enum(['scheduled', 'draft', 'draft_private', 'draft_public']),
			}),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.publishNow': z.strictObject({
		id: segment.describe('ID of the post to publish'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.remove': z.strictObject({
		post_ids: z
			.array(z.string().regex(/\S/))
			.min(1)
			.describe(
				'Array of post IDs to delete. Can include both MongoDB ObjectIDs and PostgreSQL IDs.',
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'posts.removePublished': z.strictObject({
		id: segment.describe('ID of a published post.'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'jobs.get': z.strictObject({
		job_id: segment.describe('ID of the job to check'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'links.preview': z.strictObject({
		url: z.url({ protocol: /^https?$/ }),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'labels.list': z.strictObject({
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'labels.listByType': z.strictObject({
		type: z
			.enum(['post', 'medium', 'timeslot'])
			.describe('medium means media library items.'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'labels.update': z.strictObject({
		id: segment.describe('ID of the label to update'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				color: z.string().optional().describe('Hex color, such as #2C6A4C.'),
			})
			.refine((b) => b.name !== undefined || b.color !== undefined),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'labels.remove': z.strictObject({
		id: segment.describe('ID of the label to delete'),
		type: z
			.enum(['post', 'medium', 'timeslot'])
			.describe('Label type. Required - the request is rejected without it.'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.list': z.strictObject({
		ids: z
			.array(z.string())
			.optional()
			.describe(
				'Specific media IDs to retrieve. If provided, pagination and other filters are ignored',
			),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number for pagination (0-based)'),
		types: z
			.array(z.enum(['photo', 'video', 'gif']))
			.default(['photo', 'video', 'gif'])
			.describe('Filter by media types'),
		used: z
			.array(z.boolean())
			.default([true, false])
			.describe('Filter by used status'),
		source: z
			.array(
				z.enum([
					'canva',
					'vista',
					'postnitro',
					'contentdrips',
					'openai',
					'favorites',
				]),
			)
			.optional()
			.describe('Filter by source'),
		search: z
			.string()
			.optional()
			.describe('Search term to filter media by name or caption'),
		folder_id: identifier
			.optional()
			.describe(
				'Restrict results to one folder. Omit for items not filed in any folder.',
			),
		labels: z.array(z.string()).optional().describe('Filter by label IDs'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.get': z.strictObject({
		id: segment.describe('ID of the media item'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.upload': z.strictObject({
		file: FileInputSchema.describe('Photo, video, GIF or PDF, up to 200 MB.'),
		in_library: z
			.boolean()
			.optional()
			.describe(
				'Also save it to the media library. It can be used in a post either way.',
			),
		folder_id: z
			.string()
			.optional()
			.describe('Library folder to save it in. Needs in_library.'),
		direct_upload: z
			.boolean()
			.optional()
			.describe('Wait for the final address of the file. This is slower.'),
		source: z.string().optional().describe('Where the file comes from.'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.importFromUrl': z.strictObject({
		body: z.strictObject({
			media: z
				.array(
					z.strictObject({
						url: z.url({ protocol: /^https?$/ }),
						name: z.string().min(1).describe('Name for the file.'),
						caption: z.string().optional().describe('Alt text.'),
						source: z
							.string()
							.optional()
							.describe('Where the file comes from.'),
					}),
				)
				.min(1),
			type: z
				.enum(['single', 'bulk'])
				.describe('single for one file, bulk for several.'),
			in_library: z
				.boolean()
				.optional()
				.describe('Also save the files to the media library.'),
			folder_id: z
				.string()
				.optional()
				.describe('Library folder to save them in. Needs in_library.'),
			direct_upload: z
				.boolean()
				.optional()
				.describe('Wait for the final address of the files. This is slower.'),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.update': z.strictObject({
		id: segment.describe('ID of the media item'),
		body: z.strictObject({
			media: z.strictObject({
				name: z
					.string()
					.optional()
					.describe('Display name, used by library search'),
				caption: z.string().optional().describe('Caption, also searchable'),
				favorite: z.boolean().optional(),
				folder_id: identifier
					.optional()
					.describe('Move the item to this folder'),
				labels: z
					.array(
						z.strictObject({
							id: identifier.optional(),
							name: z.string().optional(),
							color: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.listFolders': z.strictObject({
		parent_folder_id: identifier
			.optional()
			.describe(
				'Return the direct children of this folder. Omit to return root-level folders.',
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.createFolder': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('Folder name, 1 to 150 characters'),
			parent_folder_id: identifier
				.optional()
				.describe('Create inside this folder. Omit for a root-level folder.'),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.updateFolder': z.strictObject({
		id: segment.describe('ID of the folder'),
		body: z
			.strictObject({
				name: z.string().min(1).max(150).optional(),
				parent_folder_id: z
					.string()
					.optional()
					.describe('Folder to move it into.'),
			})
			.refine((b) => b.name !== undefined || b.parent_folder_id !== undefined),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.removeFolder': z.strictObject({
		id: segment.describe('ID of the folder'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'media.moveToFolder': z.strictObject({
		id: identifier
			.optional()
			.describe(
				'Destination folder ID. Pass a non-ID value (or omit) to move items to the library root.',
			),
		media_ids: z
			.array(z.string().min(1))
			.min(1)
			.describe('IDs of the media items to move'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'sounds.list': z.strictObject({
		account_id: identifier.describe(
			'ID of the Instagram account (from `GET /accounts`). It must belong to the workspace and be connected through Facebook.',
		),
		type: z
			.enum(['all', 'music', 'original_sound'])
			.optional()
			.describe('Which sounds to return'),
		q: z
			.string()
			.optional()
			.describe('Search keywords. Omit to get trending sounds.'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'sounds.get': z.strictObject({
		audio_id: segment.describe("The sound's `audio_id` (digits only)"),
		account_id: identifier.describe(
			'ID of the Instagram account (from `GET /accounts`). It must belong to the workspace and be connected through Facebook.',
		),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'locations.searchFacebook': z.strictObject({
		q: z.string().describe('Search query for Facebook locations'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'locations.searchInstagram': z.strictObject({
		q: z.string().describe('Search query for Instagram locations'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'locations.searchThreads': z.strictObject({
		q: z.string().describe('Search query for Threads locations'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.listCharts': z.strictObject({
		account_type: z
			.enum([
				'ig_business',
				'fb_page',
				'twitter',
				'linkedin',
				'youtube',
				'tiktok',
				'google',
				'pin_business',
				'pin_personal',
				'threads',
				'wordpress_oauth',
				'in_profile',
				'in_page',
				'mastodon',
				'bluesky',
			])
			.optional()
			.describe(
				"Social media platform type to filter charts for (e.g., 'ig_business', 'fb_page', 'twitter', 'linkedin', 'youtube', 'tiktok', 'google', 'pin_business')",
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.getChartData': z.strictObject({
		chart_ids: z
			.array(z.string())
			.describe(
				'Array of chart IDs to retrieve data for. Use chart IDs from the /analytics/charts endpoint',
			),
		account_id: segment
			.optional()
			.describe(
				'Account ID, from accounts.list. The whole workspace if you leave it out.',
			),
		from: day
			.optional()
			.describe('Start date for analytics data (YYYY-MM-DD format)'),
		to: day
			.optional()
			.describe('End date for analytics data (YYYY-MM-DD format)'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.listPostInsights': z.strictObject({
		competitors: z
			.enum(['true', 'false'])
			.optional()
			.describe(
				"Include competitor analysis data. Set to 'true' to retrieve competitor post insights",
			),
		account_id: segment
			.optional()
			.describe(
				'Account ID, from accounts.list. The whole workspace if you leave it out.',
			),
		competitor_id: identifier
			.optional()
			.describe(
				'Specific competitor account ID to analyze when competitors=true. Works in conjunction with account_id parameter',
			),
		from: day.describe(
			'Start date for post insights data range (YYYY-MM-DD format). Filters posts scheduled on or after this date',
		),
		to: day.describe(
			'End date for post insights data range (YYYY-MM-DD format). Filters posts scheduled on or before this date',
		),
		query: z
			.string()
			.optional()
			.describe(
				'Search query to filter posts by text content, title, link description, or video title using case-insensitive matching',
			),
		postType: z
			.enum([
				'poll',
				'status',
				'link',
				'carousel',
				'photo',
				'gif',
				'video',
				'reel',
				'document',
				'short',
				'article',
				'story',
			])
			.optional()
			.describe(
				'Filter posts by specific post type (e.g., image, video, link, text, carousel)',
			),
		sort_by: z
			.enum([
				'scheduled_at',
				'reach',
				'engagement',
				'engagement_rate',
				'click_through_rate',
				'reach_rate',
				'postType',
				'likes',
				'video_views',
				'comments',
				'shares',
				'saves',
				'link_clicks',
				'post_clicks',
			])
			.optional()
			.describe(
				'Field to sort results by. Supports various engagement and performance metrics',
			),
		sort_type: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort order direction'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Page number for pagination (0-based indexing). Each page contains 10 posts',
			),
		member_id: identifier
			.optional()
			.describe(
				'Filter posts by specific workspace member/user ID who created or manages the posts',
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.listHashtags': z.strictObject({
		from: day
			.optional()
			.describe(
				'Start date for hashtag insights data range (YYYY-MM-DD format). Filters posts scheduled on or after this date',
			),
		to: day
			.optional()
			.describe(
				'End date for hashtag insights data range (YYYY-MM-DD format). Filters posts scheduled on or before this date',
			),
		sort_by: z
			.enum(['posts', 'reach', 'likes', 'comments', 'shares', 'video_views'])
			.optional()
			.describe(
				'Field to sort hashtag results by. Supports various engagement and performance metrics',
			),
		sort_type: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort order direction'),
		account_id: segment
			.optional()
			.describe(
				'Account ID, from accounts.list. The whole workspace if you leave it out.',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Page number for pagination (0-based indexing). Each page contains 10 hashtags',
			),
		query: z
			.string()
			.optional()
			.describe(
				'Search query to filter hashtags by name using case-insensitive matching',
			),
		member_id: identifier
			.optional()
			.describe('Filter hashtags by specific workspace member ID'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.listHashtagPosts': z.strictObject({
		hashtag: z
			.string()
			.describe(
				'The hashtag to retrieve performing posts for (with # symbol). This parameter is required to filter posts by the specific hashtag',
			),
		from: day
			.optional()
			.describe(
				'Start date for posts data range (YYYY-MM-DD format). Filters posts scheduled on or after this date',
			),
		to: day
			.optional()
			.describe(
				'End date for posts data range (YYYY-MM-DD format). Filters posts scheduled on or before this date',
			),
		sort_by: z
			.enum([
				'scheduled_at',
				'reach',
				'engagement',
				'engagement_rate',
				'click_through_rate',
				'reach_rate',
				'postType',
				'likes',
				'video_views',
				'comments',
				'shares',
				'saves',
				'link_clicks',
				'post_clicks',
			])
			.optional()
			.describe(
				'Field to sort post results by. Supports various engagement and performance metrics',
			),
		sort_type: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort order direction'),
		account_id: segment
			.optional()
			.describe(
				'Account ID, from accounts.list. The whole workspace if you leave it out.',
			),
		member_id: identifier
			.optional()
			.describe('Filter posts by specific workspace member ID'),
		query: z
			.string()
			.optional()
			.describe(
				'Search query to filter posts by content text, title, or link information using case-insensitive matching',
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.getBestTimes': z.strictObject({
		account_id: segment.describe(
			"Social media account ID to analyze posting times for. When provided, analysis is specific to this account's performance data",
		),
		competitors: z
			.enum(['true', 'false'])
			.optional()
			.describe(
				"Include competitor data in best times analysis. Set to 'true' to analyze competitor posting patterns",
			),
		competitor_id: identifier
			.optional()
			.describe(
				'Specific competitor ID to analyze. Used in conjunction with competitors=true parameter',
			),
		from: day.describe(
			'Start date for analytics data range (YYYY-MM-DD format). Filters data from this date onwards',
		),
		to: day.describe(
			'End date for analytics data range (YYYY-MM-DD format). Filters data up to this date',
		),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.listMembers': z.strictObject({
		from: day.describe(
			'Start date for analytics data range (YYYY-MM-DD format). Filters data from this date onwards',
		),
		to: day.describe(
			'End date for analytics data range (YYYY-MM-DD format). Filters data up to this date',
		),
		account_id: identifier
			.optional()
			.describe(
				'Optional account ID to filter analytics data for a specific social media account',
			),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'analytics.export': z.strictObject({
		body: z.strictObject({
			format: z
				.enum(['csv', 'pdf'])
				.optional()
				.describe('Output format. Anything other than "csv" produces a PDF.'),
			from: day.optional().describe('Start of the reporting period'),
			to: day.optional().describe('End of the reporting period'),
			tab: z
				.string()
				.optional()
				.describe('Analytics tab to export, for example "overview"'),
			account_id: identifier
				.optional()
				.describe(
					'Limit the export to one account. When omitted, the export covers all accounts in the workspace.',
				),
			account_type: z.string().optional().describe('Filter by account type'),
			postType: z
				.string()
				.optional()
				.describe('Filter by post type. May be null.'),
			type: z.string().optional().describe('Filter by type'),
			query: z.string().optional().describe('Full-text search on post content'),
			member_id: identifier.optional().describe('Filter by workspace member'),
			sort_by: z.string().optional().describe('Field to sort by'),
			sort_type: z.string().optional().describe('Sort direction'),
			labels: z.array(z.string()).optional().describe('Filter by label IDs'),
			columns: z
				.array(z.string())
				.optional()
				.describe('Columns to include in a CSV export'),
		}),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'competitors.list': z.strictObject({
		account_id: segment.describe(
			'ID of the social media account to retrieve competitors for.',
		),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
	'competitors.getAnalytics': z.strictObject({
		account_id: segment.describe('Account ID, from accounts.list.'),
		competitor_id: identifier
			.optional()
			.describe('Specific competitor account ID to analyze'),
		query: z
			.string()
			.optional()
			.describe('Search filter for competitor account names'),
		from: z
			.union([day, when])
			.optional()
			.describe(
				'Start date for analytics data (ISO 8601 format, e.g., 2023-01-01)',
			),
		to: z
			.union([day, when])
			.optional()
			.describe(
				'End date for analytics data (ISO 8601 format, e.g., 2023-12-31)',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number for pagination (default: 0)'),
		sort_by: z
			.enum([
				'followers',
				'reach',
				'engagement',
				'posts_count',
				'videos_count',
				'photos_count',
				'links_count',
				'statuses_count',
			])
			.optional()
			.describe('Field to sort results by'),
		sort_type: z.enum(['asc', 'desc']).optional().describe('Sort direction'),
		workspace_id: workspaceId
			.optional()
			.describe(
				'Workspace to work in, from workspaces.list. The saved one if you leave it out.',
			),
	}),
};
export const publerEndpointOutputSchemas = {
	'users.me': z.looseObject({
		id: identifier,
		email: z.string().nullish(),
		name: z.string().nullish(),
		first_name: z.string().nullish(),
		picture: z.string().nullish(),
	}),
	'workspaces.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			owner: z
				.looseObject({
					id: identifier.nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					picture: z.string().nullish(),
				})
				.nullish(),
			name: z.string().nullish(),
			members: z.array(z.record(z.string(), z.json())).nullish(),
			plan: z.string().nullish(),
			picture: z.string().nullish(),
		}),
	),
	'workspaces.get': z.looseObject({
		id: identifier,
		owner: z
			.looseObject({
				id: identifier.nullish(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				first_name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		members: z.array(z.record(z.string(), z.json())).nullish(),
		plan: z.string().nullish(),
		picture: z.string().nullish(),
	}),
	'workspaces.listSignatures': z.array(
		z.looseObject({
			account_id: identifier.nullish(),
			signatures: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						label: z.string().nullish(),
						text: z.string().nullish(),
						default: z.boolean().nullish(),
						in_photo_captions: z.boolean().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'workspaces.listMediaOptions': z.array(
		z.looseObject({
			id: identifier.nullish(),
			albums: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			watermarks: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						opacity: z.union([z.number(), z.string()]).nullish(),
						size: z.union([z.number(), z.string()]).nullish(),
						position: z.string().nullish(),
						default: z.boolean().nullish(),
						image: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'accounts.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			provider: z.string().nullish(),
			name: z.string().nullish(),
			social_id: identifier.nullish(),
			picture: z.string().nullish(),
			type: z.string().nullish(),
			privacy_settings: z
				.looseObject({
					privacy: z.string().nullish(),
					comment: z.boolean().nullish(),
					duet: z.boolean().nullish(),
					stitch: z.boolean().nullish(),
					promotional: z.boolean().nullish(),
					paid: z.boolean().nullish(),
					trial_reel: z.string().nullish(),
					feed: z.boolean().nullish(),
					ai_generated: z.boolean().nullish(),
					community: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							share_with_followers: z.boolean().nullish(),
						})
						.nullish(),
					sponsor: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							verified: z.boolean().nullish(),
							boost: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			auto_add_music: z.boolean().nullish(),
		}),
	),
	'accounts.get': z.looseObject({
		id: identifier,
		provider: z.string().nullish(),
		name: z.string().nullish(),
		social_id: identifier.nullish(),
		picture: z.string().nullish(),
		type: z.string().nullish(),
		privacy_settings: z
			.looseObject({
				privacy: z.string().nullish(),
				comment: z.boolean().nullish(),
				duet: z.boolean().nullish(),
				stitch: z.boolean().nullish(),
				promotional: z.boolean().nullish(),
				paid: z.boolean().nullish(),
				trial_reel: z.string().nullish(),
				feed: z.boolean().nullish(),
				ai_generated: z.boolean().nullish(),
				community: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						share_with_followers: z.boolean().nullish(),
					})
					.nullish(),
				sponsor: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						verified: z.boolean().nullish(),
						boost: z.boolean().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		auto_add_music: z.boolean().nullish(),
	}),
	'posts.list': z.looseObject({
		posts: z.array(
			z.looseObject({
				id: identifier.nullish(),
				text: z.string().nullish(),
				url: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				account_id: identifier.nullish(),
				user: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						picture: z.string().nullish(),
					})
					.nullish(),
				scheduled_at: z.string().nullish(),
				has_media: z.boolean().nullish(),
				network: z.string().nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
	}),
	'posts.get': z.looseObject({
		id: identifier,
		text: z.string().nullish(),
		state: z.string().nullish(),
		type: z.string().nullish(),
		account_id: identifier.nullish(),
		account: z
			.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		user: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		scheduled_at: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		media: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					path: z.string().nullish(),
					caption: z.string().nullish(),
				}),
			)
			.nullish(),
		link: z
			.looseObject({
				url: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				image_url: z.string().nullish(),
			})
			.nullish(),
		labels: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				}),
			)
			.nullish(),
		auto: z.boolean().nullish(),
		recycling: z
			.looseObject({
				solo: z.boolean().nullish(),
				gap: z.union([z.number(), z.string()]).nullish(),
				gap_freq: z.string().nullish(),
				start_date: z.string().nullish(),
				expire_count: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		recurring: z
			.looseObject({
				frequency: z.string().nullish(),
				repeat_every: z.union([z.number(), z.string()]).nullish(),
				weekdays: z.array(z.string().nullable()).nullish(),
				start_date: z.string().nullish(),
			})
			.nullish(),
	}),
	'posts.schedule': z.looseObject({ job_id: identifier }),
	'posts.scheduleRecurring': z.looseObject({ job_id: identifier }),
	'posts.publish': z.looseObject({ job_id: identifier }),
	'posts.saveDrafts': z.looseObject({ job_id: identifier }),
	'posts.saveIdeas': z.looseObject({ job_id: identifier }),
	'posts.update': z.looseObject({
		id: identifier,
		text: z.string().nullish(),
		state: z.string().nullish(),
		type: z.string().nullish(),
		account_id: identifier.nullish(),
		account: z
			.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		user: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		scheduled_at: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		media: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					path: z.string().nullish(),
					caption: z.string().nullish(),
				}),
			)
			.nullish(),
		link: z
			.looseObject({
				url: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				image_url: z.string().nullish(),
			})
			.nullish(),
		labels: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				}),
			)
			.nullish(),
		auto: z.boolean().nullish(),
		recycling: z
			.looseObject({
				solo: z.boolean().nullish(),
				gap: z.union([z.number(), z.string()]).nullish(),
				gap_freq: z.string().nullish(),
				start_date: z.string().nullish(),
				expire_count: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		recurring: z
			.looseObject({
				frequency: z.string().nullish(),
				repeat_every: z.union([z.number(), z.string()]).nullish(),
				weekdays: z.array(z.string().nullable()).nullish(),
				start_date: z.string().nullish(),
			})
			.nullish(),
	}),
	'posts.reschedule': z.looseObject({
		id: identifier,
		state: z.string().nullish(),
		scheduled_at: z.string().nullish(),
		details: z.record(z.string(), z.json()).nullish(),
	}),
	'posts.changeState': z.looseObject({
		id: identifier,
		text: z.string().nullish(),
		state: z.string().nullish(),
		type: z.string().nullish(),
		account_id: identifier.nullish(),
		account: z
			.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		user: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				picture: z.string().nullish(),
			})
			.nullish(),
		scheduled_at: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		media: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					path: z.string().nullish(),
					caption: z.string().nullish(),
				}),
			)
			.nullish(),
		link: z
			.looseObject({
				url: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				image_url: z.string().nullish(),
			})
			.nullish(),
		labels: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				}),
			)
			.nullish(),
		auto: z.boolean().nullish(),
		recycling: z
			.looseObject({
				solo: z.boolean().nullish(),
				gap: z.union([z.number(), z.string()]).nullish(),
				gap_freq: z.string().nullish(),
				start_date: z.string().nullish(),
				expire_count: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		recurring: z
			.looseObject({
				frequency: z.string().nullish(),
				repeat_every: z.union([z.number(), z.string()]).nullish(),
				weekdays: z.array(z.string().nullable()).nullish(),
				start_date: z.string().nullish(),
			})
			.nullish(),
	}),
	'posts.publishNow': z.looseObject({ job_id: identifier.nullish() }),
	'posts.remove': z.looseObject({
		deleted_ids: z.array(z.string().nullable()).nullish(),
	}),
	'posts.removePublished': z.looseObject({ job_id: identifier }),
	'jobs.get': z.looseObject({
		status: z.string(),
		payload: z
			.looseObject({
				failures: z
					.union([
						z.array(
							z.looseObject({
								account_id: z.string().nullish(),
								account_name: z.string().nullish(),
								provider: z.string().nullish(),
								message: z.string().nullish(),
							}),
						),
						z.record(
							z.string(),
							z.union([
								z.array(
									z.looseObject({
										account_id: z.string().nullish(),
										account_name: z.string().nullish(),
										provider: z.string().nullish(),
										message: z.string().nullish(),
									}),
								),
								z.json(),
							]),
						),
					])
					.nullish(),
			})
			.nullish(),
		plan: custom.nullish(),
	}),
	'links.preview': z.looseObject({
		link: z.looseObject({
			title: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			original_url: z.string().nullish(),
			images: z.array(z.string().nullable()).nullish(),
			favicon: z.string().nullish(),
			provider_display: z.string().nullish(),
			type: z.string().nullish(),
		}),
	}),
	'labels.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			}),
		),
	}),
	'labels.listByType': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			}),
		),
		type: z.string().nullish(),
	}),
	'labels.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		color: z.string().nullish(),
	}),
	'labels.remove': z.looseObject({
		id: identifier,
		type: z.string().nullish(),
	}),
	'media.list': z.looseObject({
		media: z.array(
			z.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				caption: z.string().nullish(),
				path: z.string().nullish(),
				thumbnails: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							small: z.string().nullish(),
							real: z.string().nullish(),
						}),
					)
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				favorite: z.boolean().nullish(),
				in_library: z.boolean().nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'media.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		caption: z.string().nullish(),
		type: z.string().nullish(),
		path: z.string().nullish(),
		favorite: z.boolean().nullish(),
		in_library: z.boolean().nullish(),
		width: z.union([z.number(), z.string()]).nullish(),
		height: z.union([z.number(), z.string()]).nullish(),
		size: z.union([z.number(), z.string()]).nullish(),
		source: z.string().nullish(),
		folder_id: identifier.nullish(),
		created_at: z.string().nullish(),
		labels: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				}),
			)
			.nullish(),
		thumbnail: z.string().nullish(),
		thumbnails: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					small: z.string().nullish(),
					real: z.string().nullish(),
				}),
			)
			.nullish(),
		validity: z.record(z.string(), z.json()).nullish(),
	}),
	'media.upload': z.looseObject({
		id: identifier,
		path: z.string().nullish(),
		thumbnail: z.string().nullish(),
		validity: z.record(z.string(), z.json()).nullish(),
		width: z.union([z.number(), z.string()]).nullish(),
		height: z.union([z.number(), z.string()]).nullish(),
		source: z.string().nullish(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		caption: z.string().nullish(),
	}),
	'media.importFromUrl': z.looseObject({ job_id: identifier.nullish() }),
	'media.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		caption: z.string().nullish(),
		type: z.string().nullish(),
		path: z.string().nullish(),
		favorite: z.boolean().nullish(),
		in_library: z.boolean().nullish(),
		width: z.union([z.number(), z.string()]).nullish(),
		height: z.union([z.number(), z.string()]).nullish(),
		size: z.union([z.number(), z.string()]).nullish(),
		source: z.string().nullish(),
		folder_id: identifier.nullish(),
		created_at: z.string().nullish(),
		labels: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				}),
			)
			.nullish(),
		thumbnail: z.string().nullish(),
		thumbnails: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					small: z.string().nullish(),
					real: z.string().nullish(),
				}),
			)
			.nullish(),
		validity: z.record(z.string(), z.json()).nullish(),
	}),
	'media.listFolders': z.looseObject({
		folders: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				parent_folder_id: identifier.nullish(),
				created_at: z.string().nullish(),
			}),
		),
		previous_folders: z
			.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
	}),
	'media.createFolder': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		parent_folder_id: identifier.nullish(),
		created_at: z.string().nullish(),
	}),
	'media.updateFolder': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		parent_folder_id: identifier.nullish(),
		created_at: z.string().nullish(),
	}),
	'media.removeFolder': z.null(),
	'media.moveToFolder': z.looseObject({
		updated_ids: z.array(z.string().nullable()).nullish(),
		folder_id: identifier.nullish(),
	}),
	'sounds.list': z.array(
		z.looseObject({
			audio_id: identifier.nullish(),
			audio_type: z.string().nullish(),
			title: z.string().nullish(),
			display_artist: z.string().nullish(),
			duration_in_ms: z.union([z.number(), z.string()]).nullish(),
			download_url: z.string().nullish(),
			cover_artwork_thumbnail_uri: z.string().nullish(),
			cover_artwork_thumbnail_url: z.string().nullish(),
			ig_username: z.string().nullish(),
			profile_picture_url: z.string().nullish(),
			is_ads_eligible: z.boolean().nullish(),
			on_platform_audio_preview_link: z.string().nullish(),
		}),
	),
	'sounds.get': z.looseObject({
		audio_id: identifier,
		audio_type: z.string().nullish(),
		title: z.string().nullish(),
		display_artist: z.string().nullish(),
		duration_in_ms: z.union([z.number(), z.string()]).nullish(),
		download_url: z.string().nullish(),
		cover_artwork_thumbnail_uri: z.string().nullish(),
		cover_artwork_thumbnail_url: z.string().nullish(),
		ig_username: z.string().nullish(),
		profile_picture_url: z.string().nullish(),
		is_ads_eligible: z.boolean().nullish(),
		on_platform_audio_preview_link: z.string().nullish(),
	}),
	'locations.searchFacebook': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			info: z.string().nullish(),
			verified: z.boolean().nullish(),
		}),
	),
	'locations.searchInstagram': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			info: z.string().nullish(),
			verified: z.boolean().nullish(),
		}),
	),
	'locations.searchThreads': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			info: z.string().nullish(),
		}),
	),
	'analytics.listCharts': z.array(
		z.looseObject({
			id: identifier.nullish(),
			title: z.string().nullish(),
			group_id: identifier.nullish(),
			tooltip: z.string().nullish(),
			type: z.string().nullish(),
			last_value: z.boolean().nullish(),
			show_percentage: z.boolean().nullish(),
		}),
	),
	'analytics.getChartData': z.looseObject({
		current: z.record(z.string(), z.record(z.string(), z.json())),
		previous: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	}),
	'analytics.listPostInsights': z.looseObject({
		posts: z.array(
			z.looseObject({
				id: identifier.nullish(),
				text: z.string().nullish(),
				title: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				post_type: z.string().nullish(),
				account_id: identifier.nullish(),
				details: z
					.looseObject({
						labels: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									color: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				analytics: z
					.looseObject({
						reach: z.union([z.number(), z.string()]).nullish(),
						engagement: z.union([z.number(), z.string()]).nullish(),
						engagement_rate: z.union([z.number(), z.string()]).nullish(),
						likes: z.union([z.number(), z.string()]).nullish(),
						comments: z.union([z.number(), z.string()]).nullish(),
						shares: z.union([z.number(), z.string()]).nullish(),
						saves: z.union([z.number(), z.string()]).nullish(),
						video_views: z.union([z.number(), z.string()]).nullish(),
						link_clicks: z.union([z.number(), z.string()]).nullish(),
						post_clicks: z.union([z.number(), z.string()]).nullish(),
						click_through_rate: z.union([z.number(), z.string()]).nullish(),
						reach_rate: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'analytics.listHashtags': z.looseObject({
		records: z.array(
			z.looseObject({
				hashtag: z.string().nullish(),
				posts: z.union([z.number(), z.string()]).nullish(),
				recent_posts: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							text: z.string().nullish(),
							scheduled_at: z.string().nullish(),
						}),
					)
					.nullish(),
				reach: z.union([z.number(), z.string()]).nullish(),
				likes: z.union([z.number(), z.string()]).nullish(),
				comments: z.union([z.number(), z.string()]).nullish(),
				shares: z.union([z.number(), z.string()]).nullish(),
				engagement: z.union([z.number(), z.string()]).nullish(),
				video_views: z.union([z.number(), z.string()]).nullish(),
				link_clicks: z.union([z.number(), z.string()]).nullish(),
				post_clicks: z.union([z.number(), z.string()]).nullish(),
				saves: z.union([z.number(), z.string()]).nullish(),
				hashtag_score: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'analytics.listHashtagPosts': z.array(
		z.looseObject({
			id: identifier.nullish(),
			text: z.string().nullish(),
			title: z.string().nullish(),
			scheduled_at: z.string().nullish(),
			account_id: identifier.nullish(),
			hashtags: z.array(z.string().nullable()).nullish(),
			analytics: z
				.looseObject({
					reach: z.union([z.number(), z.string()]).nullish(),
					likes: z.union([z.number(), z.string()]).nullish(),
					comments: z.union([z.number(), z.string()]).nullish(),
					shares: z.union([z.number(), z.string()]).nullish(),
					engagement: z.union([z.number(), z.string()]).nullish(),
					engagement_rate: z.union([z.number(), z.string()]).nullish(),
					video_views: z.union([z.number(), z.string()]).nullish(),
					link_clicks: z.union([z.number(), z.string()]).nullish(),
					post_clicks: z.union([z.number(), z.string()]).nullish(),
					saves: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			details: z
				.looseObject({
					labels: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	'analytics.getBestTimes': z.record(
		z.string(),
		z.array(z.union([z.number(), z.string()]).nullable()),
	),
	'analytics.listMembers': z.array(
		z.looseObject({
			engagements: z.union([z.number(), z.string()]).nullish(),
			posts: z.union([z.number(), z.string()]).nullish(),
			reach: z.union([z.number(), z.string()]).nullish(),
			account_ids: z.array(z.string().nullable()).nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					picture: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'analytics.export': z.looseObject({ job_id: identifier.nullish() }),
	'competitors.list': z.array(
		z.looseObject({
			provider: z.string().nullish(),
			name: z.string().nullish(),
			social_id: identifier.nullish(),
			picture: z.string().nullish(),
			type: z.string().nullish(),
			competitor_sync_in_queue: z.boolean().nullish(),
			username: z.string().nullish(),
			verified: z.boolean().nullish(),
		}),
	),
	'competitors.getAnalytics': z.looseObject({
		insights: z.array(
			z.looseObject({
				account: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						provider: z.string().nullish(),
						competitor_sync_in_queue: z.boolean().nullish(),
						picture: z.string().nullish(),
						my_account: z.boolean().nullish(),
					})
					.nullish(),
				followers: z.union([z.number(), z.string()]).nullish(),
				followers_growth: z.union([z.number(), z.string()]).nullish(),
				engagement: z.union([z.number(), z.string()]).nullish(),
				engagement_rate: z.union([z.number(), z.string()]).nullish(),
				reach: z.union([z.number(), z.string()]).nullish(),
				posts_count: z.union([z.number(), z.string()]).nullish(),
				videos_count: z.union([z.number(), z.string()]).nullish(),
				photos_count: z.union([z.number(), z.string()]).nullish(),
				links_count: z.union([z.number(), z.string()]).nullish(),
				statuses_count: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
};
