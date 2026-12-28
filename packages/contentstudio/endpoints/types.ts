import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// The reference gives no shape for these replies, only that the request worked. A
// blank answer to a finished change is fine too.
const undocumented = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
// It goes out as a header, so only plain characters.
const retryKey = z
	.string()
	.regex(/^[\w.:-]{1,200}$/)
	.optional();
const inBrandColor = z.strictObject({
	hex: z.string().min(1).describe('Such as #336699.'),
	role: z
		.enum(['brand', 'background', 'text', 'accent'])
		.describe(
			'At most one each of `brand`, `background` and `text`; any further colors are `accent`.',
		),
});
const inBrandProfile = z.strictObject({
	business_name: z.string().max(10000).optional(),
	core_identity: z.string().max(10000).optional(),
	market_positioning: z.string().max(10000).optional(),
	competitors: z.array(z.string().max(200)).optional(),
	competitive_advantages: z.array(z.string().max(200)).optional(),
	primary_customer_segments: z.array(z.string().max(200)).optional(),
	primary_value_drivers: z.array(z.string().max(200)).optional(),
});
const inBrandVoice = z.strictObject({
	purpose: z.string().max(10000).optional(),
	audience: z.string().max(10000).optional(),
	tone: z.array(z.string().max(200)).optional(),
	emotion: z.array(z.string().max(200)).optional(),
	character: z.array(z.string().max(200)).optional(),
	language: z.array(z.string().max(200)).optional(),
	voice_description: z.string().max(10000).optional(),
});

const accountGetInput = z.strictObject({});
const workspacesListInput = z.strictObject({
	search: z
		.string()
		.optional()
		.describe(
			'Keep the workspaces whose name contains this text (case ignored)',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination. The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 10.'),
});
const workspacesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(35),
		logo: z
			.url()
			.nullable()
			.optional()
			.describe('Omit it to create the workspace without a logo.'),
		timezone: z.string().min(1),
		super_admin_id: identifier
			.nullable()
			.optional()
			.describe(
				'Account owner to create the workspace under. Optional when you are the account owner or are linked to exactly one super admin; required when you manage multiple super admins.',
			),
		note: z.string().nullable().optional(),
		instagram_posting_method: z.enum(['api', 'mobile']).optional(),
		first_day: z
			.strictObject({
				day: z.string().optional(),
				key: z.number().int().optional(),
			})
			.optional(),
		company_name: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Report branding name, shown on generated reports and white-labelled dashboards.',
			),
		company_logo: z
			.url()
			.nullable()
			.optional()
			.describe(
				'Report branding logo. Upload bytes via media.addFromUrl and pass the returned URL.',
			),
	}),
});
const workspacesUpdateInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: some(
		z.strictObject({
			name: z.string().max(35).optional(),
			logo: z.url().optional(),
			note: z.string().nullable().optional(),
			first_day: z
				.strictObject({
					day: z.string().optional(),
					key: z.number().int().optional(),
				})
				.optional(),
			company_name: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'Report branding name, shown on generated reports and white-labelled dashboards.',
				),
			company_logo: z
				.url()
				.nullable()
				.optional()
				.describe(
					'Report branding logo. Upload bytes via media.addFromUrl and pass the returned URL.',
				),
		}),
	),
});
const workspacesSetPublishingInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: some(
		z.strictObject({
			timezone: z.string().optional(),
			instagram_posting_method: z
				.enum(['api', 'mobile'])
				.describe(
					'api publishes by itself. With mobile nothing goes out by itself: a person gets a push notification for each post and has to publish it in the Instagram app. Trial reels do not work then.',
				)
				.optional(),
		}),
	),
});
const workspacesDeleteInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const workspacesGetSettingsInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const workspacesGetLimitsInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const workspacesPausePostingInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const workspacesResumePostingInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z
		.strictObject({
			time_type: z
				.enum(['resume', 'recurring', 'custom'])
				.describe('The default is resume.'),
			recurring: z
				.strictObject({
					type: z.enum(['hour', 'day', 'week']).optional(),
					value: z.number().int().min(1).max(52).optional(),
				})
				.optional()
				.describe('Required when time_type is `recurring`.'),
		})
		.refine(
			(v) => (v.time_type === 'recurring') === (v.recurring !== undefined),
			{
				path: ['recurring'],
				message: 'Send recurring with the time_type recurring, and only then',
			},
		),
});
const accountsListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	platform: z
		.array(
			z.enum([
				'facebook',
				'twitter',
				'linkedin',
				'pinterest',
				'instagram',
				'gmb',
				'youtube',
				'tiktok',
				'tumblr',
				'threads',
				'bluesky',
				'telegram',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Filter by platform(s). Use comma-separated values for multiple platforms',
		),
	search: z
		.string()
		.optional()
		.describe(
			"Search term to filter accounts by name (e.g. 'BloomVille', 'Hello Support')",
		),
	validity: z
		.array(z.enum(['valid', 'expiring_soon', 'expired', 'invalid']))
		.min(1)
		.optional()
		.describe(
			"Filter by connection state. Use comma-separated values for more than one state. 'valid' also includes accounts with no stored state. Accounts that need attention: expired,expiring_soon,invalid",
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page (max: 100)'),
});
const accountsCreateConnectLinkInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	platform: z
		.enum([
			'facebook',
			'facebook-profile',
			'instagram',
			'instagram-via-facebook',
			'twitter',
			'linkedin',
			'pinterest',
			'tiktok',
			'youtube',
			'threads',
			'gmb',
			'tumblr',
		])
		.describe('OAuth platform key'),
	process: z
		.enum(['connect', 'reconnect', 'analytics'])
		.describe(
			'`connect` to add a new account, `reconnect` to refresh an expired/invalid account, `analytics` to authorize analytics for a connected LinkedIn personal profile',
		),
	account_id: identifier
		.optional()
		.describe(
			'Required when process=reconnect (the account to refresh) or process=analytics (the LinkedIn personal profile)',
		),
	return_url: z
		.url()
		.optional()
		.describe(
			'Optional URL the user is sent back to from the browser after finishing the connect flow. Must be an absolute http(s) URL.',
		),
});
const accountsDisconnectInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	account_id: segment.describe(
		'Account `id` (platform identifier) from accounts.list',
	),
});
const queueGetInput = z.strictObject({
	workspace_id: segment,
	account_id: segment.describe('Account `id` from accounts.list'),
});
const queueReplaceInput = z.strictObject({
	workspace_id: segment,
	account_id: segment.describe('Account `id` from accounts.list'),
	body: z
		.strictObject({
			days: z
				.partialRecord(
					z.enum([
						'sunday',
						'monday',
						'tuesday',
						'wednesday',
						'thursday',
						'friday',
						'saturday',
					]),
					z.strictObject({
						enabled: z.boolean().optional(),
						times: z
							.array(z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/))
							.max(100),
					}),
				)
				.describe(
					'Keyed by day name, `sunday` to `saturday`. A day left out is off with no times.',
				),
		})
		.refine((v) => Object.keys(v.days).length > 0, {
			path: ['days'],
			message: 'Send at least one day',
		}),
});
const queueAddSlotInput = z.strictObject({
	workspace_id: segment,
	account_id: segment.describe('Account `id` from accounts.list'),
	body: z.strictObject({
		day: z.enum([
			'sunday',
			'monday',
			'tuesday',
			'wednesday',
			'thursday',
			'friday',
			'saturday',
		]),
		time: z.string().min(1),
	}),
});
const queueRemoveSlotInput = z.strictObject({
	workspace_id: segment,
	account_id: segment.describe('Account `id` from accounts.list'),
	day: z.enum([
		'sunday',
		'monday',
		'tuesday',
		'wednesday',
		'thursday',
		'friday',
		'saturday',
	]),
	time: z
		.string()
		.regex(/^([01]\d|2[0-3]):[0-5]\d$/)
		.describe('24-hour `HH:mm`'),
});
const queueGetOptimalTimesInput = z.strictObject({
	workspace_id: segment,
	body: z
		.strictObject({
			entities: z
				.array(
					z.strictObject({
						id: identifier,
						type: z.enum([
							'facebook',
							'instagram',
							'linkedin',
							'twitter',
							'tiktok',
							'youtube',
							'pinterest',
							'threads',
							'gmb',
							'tumblr',
							'bluesky',
							'telegram',
						]),
						slots: z
							.number()
							.int()
							.min(1)
							.max(24)
							.optional()
							.describe(
								'How many recommended times to return for this account, best-first. Overrides `per_account_slots`.',
							),
					}),
				)
				.optional()
				.describe(
					'Accounts to analyse. Omit for every connected account. Each `id` must be an account `_id` from accounts.list.',
				),
			global_slots: z
				.number()
				.int()
				.min(1)
				.max(24)
				.optional()
				.describe(
					'How many recommended times to return in the pooled `global` view, best-first. The default is 5.',
				),
			per_account_slots: z
				.number()
				.int()
				.min(1)
				.max(24)
				.optional()
				.describe(
					'How many recommended times to return for each account that does not set its own `slots`. The default is 3.',
				),
		})
		.optional(),
});
const postsListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	status: z
		.array(
			z.enum([
				'draft',
				'scheduled',
				'published',
				'failed',
				'rejected',
				'under_review',
				'missed_review',
				'partially_failed',
				'in_progress',
				'processing',
				'notification_sent',
				'notification_declined',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Filter by post status using array notation. Example: status[]=draft&status[]=scheduled&status[]=published. Use `notification_sent` / `notification_declined` for mobile push-notification publishing flow, and `processing` for posts currently being published.',
		),
	date_from: day
		.optional()
		.describe('Filter posts from this date (YYYY-MM-DD)'),
	date_to: day.optional().describe('Filter posts to this date (YYYY-MM-DD)'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination. The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 10.'),
	approval_assigned_to: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Filter by approver user IDs. Returns posts where these users are assigned as approvers.',
		),
	approval_requested_by: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Filter by users who requested approval. Returns posts submitted for review by these users.',
		),
	labels: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Filter posts by label IDs.'),
	campaigns: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Filter posts by campaign (folder) IDs.'),
	content_category: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Filter posts by content category IDs.'),
	created_by: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Filter posts by the user IDs who created them.'),
	comment_status: z
		.enum(['resolved', 'unresolved', 'all'])
		.optional()
		.describe(
			'Filter posts by comment resolution status. `all` (default) returns all posts regardless of comment state.',
		),
	platform: z
		.array(
			z.enum([
				'facebook',
				'twitter',
				'linkedin',
				'pinterest',
				'instagram',
				'gmb',
				'youtube',
				'tiktok',
				'tumblr',
				'threads',
				'bluesky',
				'telegram',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Only posts on these platforms: one value, comma-separated values (`platform=facebook,bluesky`) or `platform[]=…`. Counts the accounts the caller can see on those platforms; with none, the list is empty.',
		),
	accounts: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Only posts for these accounts: the `id` values from accounts.list (the platform identifiers), comma-separated or `accounts[]=…`. An id the caller cannot see is refused with 400. With `platform` too, only the accounts on those platforms count.',
		),
});
const postsGetInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	post_id: segment.describe('Post ID'),
});
const postsCreateInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z
		.strictObject({
			content: z.strictObject({
				text: z.string().max(5000),
				media: z
					.strictObject({
						images: z
							.array(
								z.union([
									z.strictObject({
										url: z.url(),
										alt_text: z
											.string()
											.max(1000)
											.nullable()
											.optional()
											.describe(
												'Empty or null clears it on update; leave the key out to keep the current text.',
											),
									}),
									z.url(),
								]),
							)
							.optional()
							.describe(
								"Images as `{url, alt_text}` objects (`alt_text` is optional; at most 1000 characters; published to Facebook, Instagram, X, LinkedIn, Pinterest, Threads and Bluesky). A plain URL string is still accepted. On update, a plain string keeps the image's current alt text, and `alt_text` empty or null clears it.",
							),
						video: z.url().optional(),
						video_thumbnail: z
							.url()
							.nullable()
							.optional()
							.describe(
								'Optional custom video thumbnail image URL, uploaded to the media library the same way as content images. Used by YouTube regular videos, Facebook videos and Reels, Instagram Reels, LinkedIn videos and Pinterest video Pins. Other platforms keep their automatic thumbnail.',
							),
						media_ids: z
							.array(
								z.union([
									z.strictObject({
										id: identifier,
										alt_text: z
											.string()
											.max(1000)
											.nullable()
											.optional()
											.describe(
												'Images only: alt text on a video is ignored with a `warning`.',
											),
									}),
									identifier,
								]),
							)
							.optional()
							.describe(
								'Content library items (IDs from media.list) as `{id, alt_text}` objects; `alt_text` is optional and applies to images (on a video it is ignored with a `warning`). A plain ID string is still accepted. Media already in the library will be used directly without re-uploading. Can be combined with images/video URLs.',
							),
					})
					.optional()
					.describe(
						"Media content for the post. Every image and video is saved to the workspace media library during validation (URLs and media IDs already in the library are reused) and checked against each selected platform's limits: file size, dimensions, aspect ratio, duration and GIF support, for that platform's post type. Media that breaks a limit rejects the post with 400 and an error on the exact field (for example `content.media.images.2`), and anything the request saved is removed again.",
					),
			}),
			platform_overrides: z
				.strictObject({
					facebook: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum([
											'feed',
											'feed+reel',
											'reel',
											'carousel',
											'story',
											'feed+story',
											'feed+reel+story',
											'reel+story',
											'carousel+story',
											'video',
											'shorts',
											'poll',
										])
										.optional()
										.describe(
											'Overrides the top-level post_type for Facebook only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(10)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					instagram: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum([
											'feed',
											'feed+reel',
											'reel',
											'carousel',
											'story',
											'feed+story',
											'feed+reel+story',
											'reel+story',
											'carousel+story',
											'video',
											'shorts',
											'poll',
										])
										.optional()
										.describe(
											'Overrides the top-level post_type for Instagram only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(20)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					tiktok: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum(['video', 'carousel'])
										.optional()
										.describe(
											'Overrides the top-level post_type for TikTok only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(10)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					twitter: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					linkedin: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					pinterest: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					youtube: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					gmb: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					tumblr: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					threads: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					bluesky: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					telegram: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'Optional per-platform content overrides, keyed by platform name (facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, tumblr, threads, bluesky, telegram). `content.text` merges independently with the top-level `content.text` — an override with only `media`/`post_type` still keeps the common text.',
				),
			accounts: z
				.array(z.string())
				.optional()
				.describe(
					'Array of account IDs to post to (platform will be automatically detected). Required for scheduled and queued posts. Optional for a draft (it can be saved with no accounts) and when content_category_id is provided.',
				),
			content_category_id: identifier
				.optional()
				.describe(
					'Optional content category ID. When provided, accounts from the category will be used. Can be combined with accounts array for merged unique accounts.',
				),
			post_type: z
				.enum([
					'feed',
					'feed+reel',
					'reel',
					'carousel',
					'story',
					'feed+story',
					'feed+reel+story',
					'reel+story',
					'carousel+story',
					'video',
					'shorts',
					'poll',
				])
				.optional()
				.describe(
					"Optional post type. See docs for platform-specific supported values. Defaults to 'feed' when omitted. For Facebook carousel posts you may set post_type='carousel', but you MUST also provide facebook_options.carousel.is_carousel_post=true with at least 2 cards — otherwise it is rejected with 400.",
				),
			post_video_title: z
				.string()
				.optional()
				.describe(
					"Optional title of the post's video, set for every network, with or without platform_overrides. Facebook and LinkedIn publish it with the video; YouTube and Pinterest use it when their own options have no title.",
				),
			scheduling: z.strictObject({
				publish_type: z
					.enum(['now', 'scheduled', 'queued', 'content_category'])
					.describe(
						'`draft` saves the post as it is: it needs a caption or media (text, an image or a video; accounts are optional), and the publish-time checks (post type rules, item counts, character limits, required platform options, media specs) are skipped; media spec problems come back as `data.warning`. Scheduling the draft runs every check.',
					),
				scheduled_at: z
					.string()
					.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
					.refine(exists, 'Use a date that exists')
					.optional()
					.describe(
						'When to publish, as 2027-01-10 15:30:00. Needed for the publish_type scheduled. The reference does not say which time zone it is read in: look at the saved time with posts.get.',
					)
					.optional(),
				repeat: z
					.strictObject({
						enabled: z
							.boolean()
							.describe(
								'Set true to create children. When false or omitted the other fields are ignored.',
							),
						type: z
							.enum(['Day', 'Week', 'Month'])
							.optional()
							.describe('Required when enabled is true.'),
						times: z
							.number()
							.int()
							.min(1)
							.max(30)
							.optional()
							.describe(
								'How many children to create, in addition to this post.',
							),
						gap: z
							.number()
							.int()
							.min(1)
							.max(99)
							.optional()
							.describe(
								'Interval between children, in units of `type`. A `Day` interval must be at least 3.',
							),
					})
					.optional()
					.describe(
						'Publish this post again on a fixed interval by creating independent children. Only for publish_type `now` or `scheduled`. `enabled` is the switch and nothing happens without it — the read side returns this block WITHOUT `enabled`, so echoing a post back cannot create children by accident.',
					),
			}),
			first_comment: z
				.strictObject({
					message: z.string().min(1).max(2000),
					accounts: z
						.array(z.string())
						.describe(
							'Account IDs for first comment (must be subset of main accounts)',
						),
				})
				.optional()
				.describe('Optional first comment for the post'),
			gmb_options: z
				.strictObject({
					topic_type: z.enum(['STANDARD', 'EVENT', 'OFFER']).optional(),
					start_date: day.optional(),
					end_date: day.optional(),
					title: z.string().max(100).optional(),
					action_type: z.enum(['BOOK', 'ORDER', 'LEARN_MORE']).optional(),
					cta_link: z.url().optional(),
				})
				.optional()
				.describe('Optional Google Business Profile specific options'),
			youtube_options: z
				.strictObject({
					title: z.string().max(100).optional(),
					privacy_status: z.enum(['public', 'private']).optional(),
					category: z
						.enum([
							'CARS_VEHICLES',
							'COMEDY',
							'EDUCATION',
							'ENTERTAINMENT',
							'FILM_ANIMATION',
							'GAMING',
							'HOW_TO_STYLE',
							'MUSIC',
							'NEWS_POLITICS',
							'NON_PROFITS_ACTIVISM',
							'PEOPLE_BLOGS',
							'PETS_ANIMALS',
							'SCIENCE_TECHNOLOGY',
							'SPORT',
							'TRAVEL_EVENTS',
						])
						.optional(),
					tags: z.array(z.string().max(30)).optional(),
					license: z.enum(['youtube', 'creativeCommon']).optional(),
					made_for_kids: z.boolean().optional(),
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							"Disclose the video as realistic altered or synthetic content. YouTube shows it under 'How this was made'. Not saved to the channel's defaults.",
						),
				})
				.optional()
				.describe('Optional YouTube specific options'),
			tiktok_options: z
				.strictObject({
					privacy_level: z
						.enum(['PUBLIC_TO_EVERYONE', 'MUTUAL_FOLLOW_FRIENDS', 'SELF_ONLY'])
						.optional(),
					disable_comment: z.boolean().optional(),
					disable_duet: z.boolean().optional(),
					disable_stitch: z.boolean().optional(),
					auto_add_music: z.boolean().optional(),
					brand_content_toggle: z.boolean().optional(),
					brand_organic_toggle: z.boolean().optional(),
					disclose_commercial_content: z.boolean().optional(),
					is_aigc: z.boolean().optional(),
					video_cover_timestamp_ms: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe(
							'TikTok cover frame, in milliseconds from the start of the video. TikTok does not accept a custom image. Defaults to 0 when left out; on update, a kept custom thumbnail keeps its current frame.',
						),
				})
				.optional()
				.describe('Optional TikTok specific options'),
			twitter_options: z
				.strictObject({
					has_threaded_tweets: z.boolean().optional(),
					threaded_tweets: z
						.array(
							z.strictObject({
								message: z.string().optional(),
								media: z
									.array(z.string())
									.max(10)
									.optional()
									.describe(
										'Media URLs or content library IDs. Twitter/X allows multiple images or one video only.',
									),
							}),
						)
						.max(10)
						.optional(),
				})
				.optional()
				.describe('Optional Twitter/X thread options'),
			threads_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							'Label the post as made with AI. Applies to every post type, text and links included. Replies in multi_threads carry the label too.',
						),
					has_multi_threads: z.boolean().optional(),
					multi_threads: z
						.array(
							z.strictObject({
								message: z.string().optional(),
								media: z
									.array(z.string())
									.max(10)
									.optional()
									.describe(
										'Media URLs or content library IDs. Threads allows mixed images and videos in the same item.',
									),
							}),
						)
						.max(10)
						.optional(),
				})
				.optional()
				.describe('Optional Threads options'),
			pinterest_options: z
				.strictObject({
					title: z.string().max(100).optional(),
					link: z.url().optional(),
				})
				.optional()
				.describe(
					'Optional Pinterest specific options (saved to sharing details)',
				),
			facebook_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							'Label the post as AI-generated. Facebook applies it to videos, reels and video stories, and ignores it on photos, image stories, text and links.',
						),
					facebook_background_id: identifier
						.nullable()
						.optional()
						.describe(
							'Facebook text-format preset ID for colored-background text posts. Only applies to plain text posts — the request is rejected if media (images, video, or media_ids) is also provided. Use posts.listFacebookBackgrounds to list valid preset IDs.',
						),
					collaborators: z
						.array(z.string())
						.max(10)
						.optional()
						.describe(
							'Facebook Reel collaborators to invite. Each item is a Facebook Page identifier — a numeric Page ID (recommended), an @username, or a Page URL (resolved to a Page ID at publish time). Applies only to Reels published to Facebook Pages; personal profiles are not valid collaborators. Facebook allows up to 10 invites per Page per 24 hours.',
						),
					carousel: z
						.strictObject({
							is_carousel_post: z
								.boolean()
								.optional()
								.describe('Set true to publish as carousel.'),
							cards: z
								.array(
									z.strictObject({
										image: z
											.url()
											.optional()
											.describe(
												'Card image URL. External URLs are uploaded to the content library; library URLs are used as-is. Required unless `media_id` is sent.',
											),
										media_id: identifier
											.optional()
											.describe(
												'Content library ID of an image to use as the card image, instead of `image`. Send one or the other.',
											),
										title: z.string().max(255).optional(),
										description: z.string().max(1000).optional(),
										link: z
											.url()
											.describe('Destination URL when the card is tapped.'),
									}),
								)
								.min(2)
								.max(10)
								.optional()
								.describe(
									'Between 2 and 10 carousel cards. Required when is_carousel_post is true.',
								),
							accounts: z
								.array(z.string())
								.optional()
								.describe(
									'Optional subset of `accounts[]` to publish as carousel, using the same ids as `accounts[]` (the `id` from accounts.list, i.e. the platform identifier). Only Facebook accounts in this subset will use carousel mode; other Facebook accounts in `accounts[]` will publish normally. Omit to apply carousel to ALL Facebook accounts in the post.',
								),
							call_to_action: z
								.enum([
									'NO_BUTTON',
									'ADD_TO_CART',
									'APPLY_NOW',
									'BET_NOW',
									'BOOK_TRAVEL',
									'BUY_NOW',
									'BUY_TICKETS',
									'CALL_NOW',
									'CONTACT_US',
									'DOWNLOAD',
									'GET_DIRECTIONS',
									'GET_OFFER',
									'GET_QUOTE',
									'GO_LIVE',
									'INSTALL_MOBILE_APP',
									'LEARN_MORE',
									'LIKE_PAGE',
									'LISTEN_MUSIC',
									'OPEN_LINK',
									'ORDER_NOW',
									'PLAY_GAME',
									'REGISTER_NOW',
									'REQUEST_TIME',
									'SAVE',
									'MESSAGE_PAGE',
									'WHATSAPP_MESSAGE',
									'SHOP_NOW',
									'SIGN_UP',
									'SUBSCRIBE',
									'USE_APP',
									'WATCH_MORE',
									'WATCH_VIDEO',
								])
								.optional()
								.describe(
									'CTA button shown on every card. Maps to Facebook Graph `child_attachments.call_to_action.type`. The default is NO_BUTTON.',
								),
							end_card: z
								.boolean()
								.optional()
								.describe(
									'Include a Facebook end card after the last card. The default is false.',
								),
							end_card_url: z
								.url()
								.nullable()
								.optional()
								.describe(
									"Destination URL for the end card. Falls back to the first card's link when omitted.",
								),
						})
						.optional()
						.describe(
							'Optional Facebook carousel post. When enabled, the post is published as a multi-card carousel on the selected Facebook Pages instead of a regular feed post. Carousel is image-only — video is not allowed. If `content.media.images` is empty, card images are auto-mirrored so non-Facebook accounts in the same post still receive images.',
						),
				})
				.optional()
				.describe('Optional Facebook specific options.'),
			instagram_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							"Add Instagram's AI info label to the post (feed, carousel, reel or story).",
						),
					collaborators: z
						.array(z.string())
						.max(3)
						.optional()
						.describe(
							'Instagram collaborators (co-authors) to invite by username. Up to 3. Only public Instagram profiles connected via Facebook can be added; not applicable to Story posts. Cannot be combined with trial_reel.',
						),
					trial_reel: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Publish this reel as a trial reel. The default is false.',
								),
							graduation_strategy: z
								.enum(['MANUAL', 'SS_PERFORMANCE'])
								.optional()
								.describe(
									'How the trial reel is shared with followers. SS_PERFORMANCE lets Instagram graduate it automatically if it performs well; MANUAL requires graduating it by hand in the Instagram app — there is no API for graduating a trial reel. The default is SS_PERFORMANCE.',
								),
						})
						.optional()
						.describe(
							"Publish as a trial reel — shown to non-followers first, so it does not appear on the profile grid or in follower feeds. Requires post_type=reel exactly (not feed+reel, which shares to the feed) and a video. Collaborators and share-to-story are not supported alongside it and are dropped. Only available to public professional Instagram accounts that meet Instagram's own trial reel requirements; publishing fails for accounts that do not, and the Instagram error is reported per account.",
						),
				})
				.optional()
				.describe('Optional Instagram specific options.'),
			linkedin_options: z
				.strictObject({
					title: z
						.string()
						.max(255)
						.nullable()
						.optional()
						.describe(
							'Title for the LinkedIn document/carousel post (shown on the generated PDF).',
						),
					accounts: z
						.array(z.string())
						.optional()
						.describe(
							'Optional subset of accounts[] the carousel targets, using the same ids as accounts[] (the `id` from accounts.list, i.e. the platform identifier). Only LinkedIn accounts in this subset publish as a carousel; omit to apply the carousel to ALL LinkedIn accounts in the post. Must be LinkedIn accounts present in accounts[].',
						),
					poll: z
						.strictObject({
							question: z.string().min(1).max(140),
							options: z
								.array(z.string().max(30))
								.min(2)
								.max(4)
								.describe(
									'Between 2 and 4 poll options, each up to 30 characters.',
								),
							duration: z
								.enum(['ONE_DAY', 'THREE_DAYS', 'SEVEN_DAYS', 'FOURTEEN_DAYS'])
								.optional()
								.describe('The default is ONE_DAY.'),
						})
						.optional()
						.describe(
							"LinkedIn poll. Only used when post_type='poll' (ignored otherwise). Poll posts are text-only — the request is rejected if images or a video are also provided. Applies to every LinkedIn account in accounts[].",
						),
				})
				.optional()
				.describe(
					'Optional LinkedIn specific options. A LinkedIn carousel is created automatically when 2+ images are attached (rendered as a PDF document) and applies to every LinkedIn account in accounts[] — no extra flags needed; use title to name that document. Provide poll to publish a text-only poll instead.',
				),
			labels: z
				.array(z.string())
				.max(20)
				.optional()
				.describe(
					'Optional array of label IDs to attach to the post. Maximum 20 labels. Must be valid label IDs for the workspace.',
				),
			campaign_id: identifier
				.nullable()
				.optional()
				.describe(
					'Optional campaign (folder) ID to assign the post to. Must be a valid campaign ID for the workspace.',
				),
			approval: z
				.strictObject({
					approvers: z
						.array(z.string())
						.min(1)
						.describe(
							'User IDs who can approve the post. Must be workspace team members and cannot include the post creator.',
						),
					approve_option: z
						.enum(['anyone', 'everyone'])
						.describe(
							'Whether any single approver or all approvers must approve',
						),
					notes: z
						.string()
						.max(1000)
						.nullable()
						.optional()
						.describe('Optional notes for approvers'),
				})
				.optional()
				.describe(
					'Optional legacy single-level approval. Sends the post for review by the listed approvers. Mutually exclusive with approval_workflow.',
				),
			approval_workflow: z
				.strictObject({
					workflow_id: identifier.describe(
						'ID of the workflow to attach (from approvalWorkflows.list).',
					),
					notes: z
						.string()
						.max(1000)
						.nullable()
						.optional()
						.describe('Optional notes stored with the workflow submission'),
				})
				.optional()
				.describe(
					'Optional multi-level approval workflow. Mutually exclusive with approval. On create, provide workflow_id to attach a workflow (from approvalWorkflows.list) — a failed attach is surfaced as a non-fatal `warning`, not a request error.',
				),
		})
		.refine(
			(v) =>
				v.content.text.trim() !== '' ||
				[
					v.content.media?.images?.length,
					v.content.media?.video,
					v.content.media?.media_ids?.length,
				].some(Boolean),
			{ path: ['content', 'text'], message: 'Send a text or media' },
		)
		.refine(
			(v) =>
				(v.scheduling.publish_type === 'scheduled') ===
				(v.scheduling.scheduled_at !== undefined),
			{
				path: ['scheduling', 'scheduled_at'],
				message:
					'Send scheduled_at with the publish_type scheduled, and only then',
			},
		)
		.refine(
			(v) =>
				v.scheduling.publish_type !== 'content_category' ||
				v.content_category_id !== undefined,
			{
				path: ['content_category_id'],
				message: 'Send content_category_id with this publish_type',
			},
		)
		.refine(
			(v) =>
				v.content_category_id !== undefined || (v.accounts?.length ?? 0) > 0,
			{ path: ['accounts'], message: 'Name the accounts to post to' },
		)
		.refine(
			(v) =>
				v.youtube_options === undefined ||
				v.youtube_options.privacy_status !== undefined,
			{
				path: ['youtube_options', 'privacy_status'],
				message: 'Say who can see the video',
			},
		)
		.refine(
			(v) =>
				v.tiktok_options === undefined ||
				v.tiktok_options.privacy_level !== undefined,
			{
				path: ['tiktok_options', 'privacy_level'],
				message: 'Say who can see the video',
			},
		)
		.refine(
			(v) =>
				!v.scheduling.repeat?.enabled ||
				(v.scheduling.repeat.type !== undefined &&
					v.scheduling.repeat.times !== undefined &&
					v.scheduling.repeat.gap !== undefined),
			{
				path: ['scheduling', 'repeat'],
				message: 'Send type, times and gap with a repeat',
			},
		)
		.refine(
			(v) =>
				v.scheduling.publish_type !== 'now' ||
				(v.approval === undefined &&
					(v.approval_workflow === undefined ||
						('workflow_action' in v.approval_workflow &&
							v.approval_workflow.workflow_action === 'remove'))),
			{
				path: ['scheduling', 'publish_type'],
				message:
					'A post that needs a review cannot go out now. Schedule it instead',
			},
		)
		.refine(
			(v) => v.approval === undefined || v.approval_workflow === undefined,
			{
				path: ['approval'],
				message: 'Send approval or approval_workflow, not both',
			},
		),
});
const postsCreateDraftInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z
		.strictObject({
			content: z.strictObject({
				text: z.string().max(5000),
				media: z
					.strictObject({
						images: z
							.array(
								z.union([
									z.strictObject({
										url: z.url(),
										alt_text: z
											.string()
											.max(1000)
											.nullable()
											.optional()
											.describe(
												'Empty or null clears it on update; leave the key out to keep the current text.',
											),
									}),
									z.url(),
								]),
							)
							.optional()
							.describe(
								"Images as `{url, alt_text}` objects (`alt_text` is optional; at most 1000 characters; published to Facebook, Instagram, X, LinkedIn, Pinterest, Threads and Bluesky). A plain URL string is still accepted. On update, a plain string keeps the image's current alt text, and `alt_text` empty or null clears it.",
							),
						video: z.url().optional(),
						video_thumbnail: z
							.url()
							.nullable()
							.optional()
							.describe(
								'Optional custom video thumbnail image URL, uploaded to the media library the same way as content images. Used by YouTube regular videos, Facebook videos and Reels, Instagram Reels, LinkedIn videos and Pinterest video Pins. Other platforms keep their automatic thumbnail.',
							),
						media_ids: z
							.array(
								z.union([
									z.strictObject({
										id: identifier,
										alt_text: z
											.string()
											.max(1000)
											.nullable()
											.optional()
											.describe(
												'Images only: alt text on a video is ignored with a `warning`.',
											),
									}),
									identifier,
								]),
							)
							.optional()
							.describe(
								'Content library items (IDs from media.list) as `{id, alt_text}` objects; `alt_text` is optional and applies to images (on a video it is ignored with a `warning`). A plain ID string is still accepted. Media already in the library will be used directly without re-uploading. Can be combined with images/video URLs.',
							),
					})
					.optional()
					.describe(
						"Media content for the post. Every image and video is saved to the workspace media library during validation (URLs and media IDs already in the library are reused) and checked against each selected platform's limits: file size, dimensions, aspect ratio, duration and GIF support, for that platform's post type. Media that breaks a limit rejects the post with 400 and an error on the exact field (for example `content.media.images.2`), and anything the request saved is removed again.",
					),
			}),
			platform_overrides: z
				.strictObject({
					facebook: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum([
											'feed',
											'feed+reel',
											'reel',
											'carousel',
											'story',
											'feed+story',
											'feed+reel+story',
											'reel+story',
											'carousel+story',
											'video',
											'shorts',
											'poll',
										])
										.optional()
										.describe(
											'Overrides the top-level post_type for Facebook only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(10)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					instagram: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum([
											'feed',
											'feed+reel',
											'reel',
											'carousel',
											'story',
											'feed+story',
											'feed+reel+story',
											'reel+story',
											'carousel+story',
											'video',
											'shorts',
											'poll',
										])
										.optional()
										.describe(
											'Overrides the top-level post_type for Instagram only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(20)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					tiktok: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum(['video', 'carousel'])
										.optional()
										.describe(
											'Overrides the top-level post_type for TikTok only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(10)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					twitter: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					linkedin: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					pinterest: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					youtube: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					gmb: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					tumblr: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					threads: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					bluesky: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					telegram: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'Optional per-platform content overrides, keyed by platform name (facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, tumblr, threads, bluesky, telegram). `content.text` merges independently with the top-level `content.text` — an override with only `media`/`post_type` still keeps the common text.',
				),
			accounts: z
				.array(z.string())
				.optional()
				.describe(
					'Array of account IDs to post to (platform will be automatically detected). Required for scheduled and queued posts. Optional for a draft (it can be saved with no accounts) and when content_category_id is provided.',
				),
			content_category_id: identifier
				.optional()
				.describe(
					'Optional content category ID. When provided, accounts from the category will be used. Can be combined with accounts array for merged unique accounts.',
				),
			post_type: z
				.enum([
					'feed',
					'feed+reel',
					'reel',
					'carousel',
					'story',
					'feed+story',
					'feed+reel+story',
					'reel+story',
					'carousel+story',
					'video',
					'shorts',
					'poll',
				])
				.optional()
				.describe(
					"Optional post type. See docs for platform-specific supported values. Defaults to 'feed' when omitted. For Facebook carousel posts you may set post_type='carousel', but you MUST also provide facebook_options.carousel.is_carousel_post=true with at least 2 cards — otherwise it is rejected with 400.",
				),
			post_video_title: z
				.string()
				.optional()
				.describe(
					"Optional title of the post's video, set for every network, with or without platform_overrides. Facebook and LinkedIn publish it with the video; YouTube and Pinterest use it when their own options have no title.",
				),
			hide_client: z
				.boolean()
				.optional()
				.describe(
					'When true, hides draft posts from client users. Ignored and stored as false for non-draft posts.',
				),
			scheduling: z.strictObject({ publish_type: z.literal('draft') }),
			first_comment: z
				.strictObject({
					message: z.string().min(1).max(2000),
					accounts: z
						.array(z.string())
						.describe(
							'Account IDs for first comment (must be subset of main accounts)',
						),
				})
				.optional()
				.describe('Optional first comment for the post'),
			gmb_options: z
				.strictObject({
					topic_type: z.enum(['STANDARD', 'EVENT', 'OFFER']).optional(),
					start_date: day.optional(),
					end_date: day.optional(),
					title: z.string().max(100).optional(),
					action_type: z.enum(['BOOK', 'ORDER', 'LEARN_MORE']).optional(),
					cta_link: z.url().optional(),
				})
				.optional()
				.describe('Optional Google Business Profile specific options'),
			youtube_options: z
				.strictObject({
					title: z.string().max(100).optional(),
					privacy_status: z.enum(['public', 'private']).optional(),
					category: z
						.enum([
							'CARS_VEHICLES',
							'COMEDY',
							'EDUCATION',
							'ENTERTAINMENT',
							'FILM_ANIMATION',
							'GAMING',
							'HOW_TO_STYLE',
							'MUSIC',
							'NEWS_POLITICS',
							'NON_PROFITS_ACTIVISM',
							'PEOPLE_BLOGS',
							'PETS_ANIMALS',
							'SCIENCE_TECHNOLOGY',
							'SPORT',
							'TRAVEL_EVENTS',
						])
						.optional(),
					tags: z.array(z.string().max(30)).optional(),
					license: z.enum(['youtube', 'creativeCommon']).optional(),
					made_for_kids: z.boolean().optional(),
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							"Disclose the video as realistic altered or synthetic content. YouTube shows it under 'How this was made'. Not saved to the channel's defaults.",
						),
				})
				.optional()
				.describe('Optional YouTube specific options'),
			tiktok_options: z
				.strictObject({
					privacy_level: z
						.enum(['PUBLIC_TO_EVERYONE', 'MUTUAL_FOLLOW_FRIENDS', 'SELF_ONLY'])
						.optional(),
					disable_comment: z.boolean().optional(),
					disable_duet: z.boolean().optional(),
					disable_stitch: z.boolean().optional(),
					auto_add_music: z.boolean().optional(),
					brand_content_toggle: z.boolean().optional(),
					brand_organic_toggle: z.boolean().optional(),
					disclose_commercial_content: z.boolean().optional(),
					is_aigc: z.boolean().optional(),
					video_cover_timestamp_ms: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe(
							'TikTok cover frame, in milliseconds from the start of the video. TikTok does not accept a custom image. Defaults to 0 when left out; on update, a kept custom thumbnail keeps its current frame.',
						),
				})
				.optional()
				.describe('Optional TikTok specific options'),
			twitter_options: z
				.strictObject({
					has_threaded_tweets: z.boolean().optional(),
					threaded_tweets: z
						.array(
							z.strictObject({
								message: z.string().optional(),
								media: z
									.array(z.string())
									.max(10)
									.optional()
									.describe(
										'Media URLs or content library IDs. Twitter/X allows multiple images or one video only.',
									),
							}),
						)
						.max(10)
						.optional(),
				})
				.optional()
				.describe('Optional Twitter/X thread options'),
			threads_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							'Label the post as made with AI. Applies to every post type, text and links included. Replies in multi_threads carry the label too.',
						),
					has_multi_threads: z.boolean().optional(),
					multi_threads: z
						.array(
							z.strictObject({
								message: z.string().optional(),
								media: z
									.array(z.string())
									.max(10)
									.optional()
									.describe(
										'Media URLs or content library IDs. Threads allows mixed images and videos in the same item.',
									),
							}),
						)
						.max(10)
						.optional(),
				})
				.optional()
				.describe('Optional Threads options'),
			pinterest_options: z
				.strictObject({
					title: z.string().max(100).optional(),
					link: z.url().optional(),
				})
				.optional()
				.describe(
					'Optional Pinterest specific options (saved to sharing details)',
				),
			facebook_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							'Label the post as AI-generated. Facebook applies it to videos, reels and video stories, and ignores it on photos, image stories, text and links.',
						),
					facebook_background_id: identifier
						.nullable()
						.optional()
						.describe(
							'Facebook text-format preset ID for colored-background text posts. Only applies to plain text posts — the request is rejected if media (images, video, or media_ids) is also provided. Use posts.listFacebookBackgrounds to list valid preset IDs.',
						),
					collaborators: z
						.array(z.string())
						.max(10)
						.optional()
						.describe(
							'Facebook Reel collaborators to invite. Each item is a Facebook Page identifier — a numeric Page ID (recommended), an @username, or a Page URL (resolved to a Page ID at publish time). Applies only to Reels published to Facebook Pages; personal profiles are not valid collaborators. Facebook allows up to 10 invites per Page per 24 hours.',
						),
					carousel: z
						.strictObject({
							is_carousel_post: z
								.boolean()
								.optional()
								.describe('Set true to publish as carousel.'),
							cards: z
								.array(
									z.strictObject({
										image: z
											.url()
											.optional()
											.describe(
												'Card image URL. External URLs are uploaded to the content library; library URLs are used as-is. Required unless `media_id` is sent.',
											),
										media_id: identifier
											.optional()
											.describe(
												'Content library ID of an image to use as the card image, instead of `image`. Send one or the other.',
											),
										title: z.string().max(255).optional(),
										description: z.string().max(1000).optional(),
										link: z
											.url()
											.describe('Destination URL when the card is tapped.'),
									}),
								)
								.min(2)
								.max(10)
								.optional()
								.describe(
									'Between 2 and 10 carousel cards. Required when is_carousel_post is true.',
								),
							accounts: z
								.array(z.string())
								.optional()
								.describe(
									'Optional subset of `accounts[]` to publish as carousel, using the same ids as `accounts[]` (the `id` from accounts.list, i.e. the platform identifier). Only Facebook accounts in this subset will use carousel mode; other Facebook accounts in `accounts[]` will publish normally. Omit to apply carousel to ALL Facebook accounts in the post.',
								),
							call_to_action: z
								.enum([
									'NO_BUTTON',
									'ADD_TO_CART',
									'APPLY_NOW',
									'BET_NOW',
									'BOOK_TRAVEL',
									'BUY_NOW',
									'BUY_TICKETS',
									'CALL_NOW',
									'CONTACT_US',
									'DOWNLOAD',
									'GET_DIRECTIONS',
									'GET_OFFER',
									'GET_QUOTE',
									'GO_LIVE',
									'INSTALL_MOBILE_APP',
									'LEARN_MORE',
									'LIKE_PAGE',
									'LISTEN_MUSIC',
									'OPEN_LINK',
									'ORDER_NOW',
									'PLAY_GAME',
									'REGISTER_NOW',
									'REQUEST_TIME',
									'SAVE',
									'MESSAGE_PAGE',
									'WHATSAPP_MESSAGE',
									'SHOP_NOW',
									'SIGN_UP',
									'SUBSCRIBE',
									'USE_APP',
									'WATCH_MORE',
									'WATCH_VIDEO',
								])
								.optional()
								.describe(
									'CTA button shown on every card. Maps to Facebook Graph `child_attachments.call_to_action.type`. The default is NO_BUTTON.',
								),
							end_card: z
								.boolean()
								.optional()
								.describe(
									'Include a Facebook end card after the last card. The default is false.',
								),
							end_card_url: z
								.url()
								.nullable()
								.optional()
								.describe(
									"Destination URL for the end card. Falls back to the first card's link when omitted.",
								),
						})
						.optional()
						.describe(
							'Optional Facebook carousel post. When enabled, the post is published as a multi-card carousel on the selected Facebook Pages instead of a regular feed post. Carousel is image-only — video is not allowed. If `content.media.images` is empty, card images are auto-mirrored so non-Facebook accounts in the same post still receive images.',
						),
				})
				.optional()
				.describe('Optional Facebook specific options.'),
			instagram_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							"Add Instagram's AI info label to the post (feed, carousel, reel or story).",
						),
					collaborators: z
						.array(z.string())
						.max(3)
						.optional()
						.describe(
							'Instagram collaborators (co-authors) to invite by username. Up to 3. Only public Instagram profiles connected via Facebook can be added; not applicable to Story posts. Cannot be combined with trial_reel.',
						),
					trial_reel: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Publish this reel as a trial reel. The default is false.',
								),
							graduation_strategy: z
								.enum(['MANUAL', 'SS_PERFORMANCE'])
								.optional()
								.describe(
									'How the trial reel is shared with followers. SS_PERFORMANCE lets Instagram graduate it automatically if it performs well; MANUAL requires graduating it by hand in the Instagram app — there is no API for graduating a trial reel. The default is SS_PERFORMANCE.',
								),
						})
						.optional()
						.describe(
							"Publish as a trial reel — shown to non-followers first, so it does not appear on the profile grid or in follower feeds. Requires post_type=reel exactly (not feed+reel, which shares to the feed) and a video. Collaborators and share-to-story are not supported alongside it and are dropped. Only available to public professional Instagram accounts that meet Instagram's own trial reel requirements; publishing fails for accounts that do not, and the Instagram error is reported per account.",
						),
				})
				.optional()
				.describe('Optional Instagram specific options.'),
			linkedin_options: z
				.strictObject({
					title: z
						.string()
						.max(255)
						.nullable()
						.optional()
						.describe(
							'Title for the LinkedIn document/carousel post (shown on the generated PDF).',
						),
					accounts: z
						.array(z.string())
						.optional()
						.describe(
							'Optional subset of accounts[] the carousel targets, using the same ids as accounts[] (the `id` from accounts.list, i.e. the platform identifier). Only LinkedIn accounts in this subset publish as a carousel; omit to apply the carousel to ALL LinkedIn accounts in the post. Must be LinkedIn accounts present in accounts[].',
						),
					poll: z
						.strictObject({
							question: z.string().min(1).max(140),
							options: z
								.array(z.string().max(30))
								.min(2)
								.max(4)
								.describe(
									'Between 2 and 4 poll options, each up to 30 characters.',
								),
							duration: z
								.enum(['ONE_DAY', 'THREE_DAYS', 'SEVEN_DAYS', 'FOURTEEN_DAYS'])
								.optional()
								.describe('The default is ONE_DAY.'),
						})
						.optional()
						.describe(
							"LinkedIn poll. Only used when post_type='poll' (ignored otherwise). Poll posts are text-only — the request is rejected if images or a video are also provided. Applies to every LinkedIn account in accounts[].",
						),
				})
				.optional()
				.describe(
					'Optional LinkedIn specific options. A LinkedIn carousel is created automatically when 2+ images are attached (rendered as a PDF document) and applies to every LinkedIn account in accounts[] — no extra flags needed; use title to name that document. Provide poll to publish a text-only poll instead.',
				),
			labels: z
				.array(z.string())
				.max(20)
				.optional()
				.describe(
					'Optional array of label IDs to attach to the post. Maximum 20 labels. Must be valid label IDs for the workspace.',
				),
			campaign_id: identifier
				.nullable()
				.optional()
				.describe(
					'Optional campaign (folder) ID to assign the post to. Must be a valid campaign ID for the workspace.',
				),
		})
		.refine(
			(v) =>
				v.content.text.trim() !== '' ||
				[
					v.content.media?.images?.length,
					v.content.media?.video,
					v.content.media?.media_ids?.length,
				].some(Boolean),
			{ path: ['content', 'text'], message: 'Send a text or media' },
		),
});
const postsUpdateInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	post_id: segment.describe('ID of the post to update'),
	body: z
		.strictObject({
			content: z.strictObject({
				text: z.string().max(5000),
				media: z
					.strictObject({
						images: z
							.array(
								z.union([
									z.strictObject({
										url: z.url(),
										alt_text: z
											.string()
											.max(1000)
											.nullable()
											.optional()
											.describe(
												'Empty or null clears it on update; leave the key out to keep the current text.',
											),
									}),
									z.url(),
								]),
							)
							.optional()
							.describe(
								"Images as `{url, alt_text}` objects (`alt_text` is optional; at most 1000 characters; published to Facebook, Instagram, X, LinkedIn, Pinterest, Threads and Bluesky). A plain URL string is still accepted. On update, a plain string keeps the image's current alt text, and `alt_text` empty or null clears it.",
							),
						video: z.url().optional(),
						video_thumbnail: z
							.url()
							.nullable()
							.optional()
							.describe(
								'Optional custom video thumbnail image URL, uploaded to the media library the same way as content images. Used by YouTube regular videos, Facebook videos and Reels, Instagram Reels, LinkedIn videos and Pinterest video Pins. Other platforms keep their automatic thumbnail.',
							),
						media_ids: z
							.array(
								z.union([
									z.strictObject({
										id: identifier,
										alt_text: z
											.string()
											.max(1000)
											.nullable()
											.optional()
											.describe(
												'Images only: alt text on a video is ignored with a `warning`.',
											),
									}),
									identifier,
								]),
							)
							.optional()
							.describe(
								'Content library items (IDs from media.list) as `{id, alt_text}` objects; `alt_text` is optional and applies to images (on a video it is ignored with a `warning`). A plain ID string is still accepted. Media already in the library will be used directly without re-uploading. Can be combined with images/video URLs.',
							),
					})
					.optional()
					.describe(
						"Media content for the post. Every image and video is saved to the workspace media library during validation (URLs and media IDs already in the library are reused) and checked against each selected platform's limits: file size, dimensions, aspect ratio, duration and GIF support, for that platform's post type. Media that breaks a limit rejects the post with 400 and an error on the exact field (for example `content.media.images.2`), and anything the request saved is removed again.",
					),
			}),
			accounts: z
				.array(z.string())
				.optional()
				.describe(
					'Array of account IDs to post to (platform will be automatically detected). Required for scheduled and queued posts. Optional for a draft (it can be saved with no accounts) and when content_category_id is provided.',
				),
			post_video_title: z
				.string()
				.optional()
				.describe(
					"Optional title of the post's video, set for every network, with or without platform_overrides. Facebook and LinkedIn publish it with the video; YouTube and Pinterest use it when their own options have no title.",
				),
			scheduling: z.strictObject({
				publish_type: z
					.enum(['now', 'scheduled', 'draft', 'queued', 'content_category'])
					.describe(
						'`draft` saves the post as it is: it needs a caption or media (text, an image or a video; accounts are optional), and the publish-time checks (post type rules, item counts, character limits, required platform options, media specs) are skipped; media spec problems come back as `data.warning`. Scheduling the draft runs every check.',
					),
				scheduled_at: z
					.string()
					.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
					.refine(exists, 'Use a date that exists')
					.optional()
					.describe(
						'When to publish, as 2027-01-10 15:30:00. Needed for the publish_type scheduled. The reference does not say which time zone it is read in: look at the saved time with posts.get.',
					)
					.optional(),
				repeat: z
					.strictObject({
						enabled: z
							.boolean()
							.describe(
								'Set true to create children. When false or omitted the other fields are ignored.',
							),
						type: z
							.enum(['Day', 'Week', 'Month'])
							.optional()
							.describe('Required when enabled is true.'),
						times: z
							.number()
							.int()
							.min(1)
							.max(30)
							.optional()
							.describe(
								'How many children to create, in addition to this post.',
							),
						gap: z
							.number()
							.int()
							.min(1)
							.max(99)
							.optional()
							.describe(
								'Interval between children, in units of `type`. A `Day` interval must be at least 3.',
							),
					})
					.optional()
					.describe(
						'Publish this post again on a fixed interval by creating independent children. Only for publish_type `now` or `scheduled`. `enabled` is the switch and nothing happens without it — the read side returns this block WITHOUT `enabled`, so echoing a post back cannot create children by accident.',
					),
			}),
			approval: z
				.strictObject({
					approvers: z.array(z.string()).min(1),
					approve_option: z.enum(['anyone', 'everyone']),
					notes: z.string().max(1000).nullable().optional(),
				})
				.optional()
				.describe(
					'Optional legacy single-level approval (mutually exclusive with approval_workflow). Rejected with 422 if this post already has an active/rejected workflow — remove it first via approval_workflow.workflow_action=remove.',
				),
			approval_workflow: z
				.strictObject({
					workflow_id: identifier
						.optional()
						.describe(
							"Attach a new workflow, or override the post's existing one. A failed attach is surfaced as a non-fatal `warning`.",
						),
					workflow_action: z
						.enum(['restart', 'resume', 'renotify_current', 'keep', 'remove'])
						.optional()
						.describe(
							"Act on the EXISTING workflow. Allowed values depend on its current status: rejected workflows accept restart/resume/remove; pending or partially-approved workflows accept restart/renotify_current/keep/remove. 422 if this post has no active workflow, or if the action isn't valid for its current status.",
						),
					notes: z.string().max(1000).nullable().optional(),
				})
				.optional()
				.describe(
					"Optional multi-level workflow (mutually exclusive with approval). Provide exactly ONE of workflow_id (attach/override a workflow) or workflow_action (act on this post's EXISTING active/rejected workflow).",
				),
			platform_overrides: z
				.strictObject({
					facebook: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum([
											'feed',
											'feed+reel',
											'reel',
											'carousel',
											'story',
											'feed+story',
											'feed+reel+story',
											'reel+story',
											'carousel+story',
											'video',
											'shorts',
											'poll',
										])
										.optional()
										.describe(
											'Overrides the top-level post_type for Facebook only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(10)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					instagram: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum([
											'feed',
											'feed+reel',
											'reel',
											'carousel',
											'story',
											'feed+story',
											'feed+reel+story',
											'reel+story',
											'carousel+story',
											'video',
											'shorts',
											'poll',
										])
										.optional()
										.describe(
											'Overrides the top-level post_type for Instagram only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(20)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					tiktok: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									post_type: z
										.enum(['video', 'carousel'])
										.optional()
										.describe(
											'Overrides the top-level post_type for TikTok only.',
										),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.max(10)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					twitter: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					linkedin: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					pinterest: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					youtube: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					gmb: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					tumblr: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					threads: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					bluesky: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
					telegram: z
						.strictObject({
							content: z
								.strictObject({
									text: z.string().max(5000).optional(),
									media: z
										.strictObject({
											images: z
												.array(
													z.union([
														z.strictObject({
															url: z.url(),
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Empty or null clears it on update; leave the key out to keep the current text.',
																),
														}),
														z.url(),
													]),
												)
												.optional(),
											video: z.url().optional(),
											media_ids: z
												.array(
													z.union([
														z.strictObject({
															id: identifier,
															alt_text: z
																.string()
																.max(1000)
																.nullable()
																.optional()
																.describe(
																	'Images only: alt text on a video is ignored with a `warning`.',
																),
														}),
														identifier,
													]),
												)
												.optional()
												.describe(
													"Content library IDs for this platform, the same as `content.media.media_ids`. Images join this override's `images`, videos join its media in the order sent. Works for every platform key in `platform_overrides`.",
												),
										})
										.optional()
										.describe(
											'Replaces all common media for this network: what is not named here is missing there. Leave media out to keep the common images and video.',
										),
								})
								.optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'Optional per-platform content overrides, keyed by platform name (facebook, instagram, twitter, linkedin, pinterest, youtube, tiktok, gmb, tumblr, threads, bluesky, telegram). `content.text` merges independently with the top-level `content.text` — an override with only `media`/`post_type` still keeps the common text.',
				),
			content_category_id: identifier
				.optional()
				.describe(
					'Optional content category ID. When provided, accounts from the category will be used. Can be combined with accounts array for merged unique accounts.',
				),
			post_type: z
				.enum([
					'feed',
					'feed+reel',
					'reel',
					'carousel',
					'story',
					'feed+story',
					'feed+reel+story',
					'reel+story',
					'carousel+story',
					'video',
					'shorts',
					'poll',
				])
				.optional()
				.describe(
					"Optional post type. See docs for platform-specific supported values. Defaults to 'feed' when omitted. For Facebook carousel posts you may set post_type='carousel', but you MUST also provide facebook_options.carousel.is_carousel_post=true with at least 2 cards — otherwise it is rejected with 400.",
				),
			hide_client: z
				.boolean()
				.optional()
				.describe(
					'When true, hides draft posts from client users. Ignored and stored as false for non-draft posts.',
				),
			first_comment: z
				.strictObject({
					message: z.string().min(1).max(2000),
					accounts: z
						.array(z.string())
						.describe(
							'Account IDs for first comment (must be subset of main accounts)',
						),
				})
				.optional()
				.describe('Optional first comment for the post'),
			gmb_options: z
				.strictObject({
					topic_type: z.enum(['STANDARD', 'EVENT', 'OFFER']).optional(),
					start_date: day.optional(),
					end_date: day.optional(),
					title: z.string().max(100).optional(),
					action_type: z.enum(['BOOK', 'ORDER', 'LEARN_MORE']).optional(),
					cta_link: z.url().optional(),
				})
				.optional()
				.describe('Optional Google Business Profile specific options'),
			youtube_options: z
				.strictObject({
					title: z.string().max(100).optional(),
					privacy_status: z.enum(['public', 'private']).optional(),
					category: z
						.enum([
							'CARS_VEHICLES',
							'COMEDY',
							'EDUCATION',
							'ENTERTAINMENT',
							'FILM_ANIMATION',
							'GAMING',
							'HOW_TO_STYLE',
							'MUSIC',
							'NEWS_POLITICS',
							'NON_PROFITS_ACTIVISM',
							'PEOPLE_BLOGS',
							'PETS_ANIMALS',
							'SCIENCE_TECHNOLOGY',
							'SPORT',
							'TRAVEL_EVENTS',
						])
						.optional(),
					tags: z.array(z.string().max(30)).optional(),
					license: z.enum(['youtube', 'creativeCommon']).optional(),
					made_for_kids: z.boolean().optional(),
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							"Disclose the video as realistic altered or synthetic content. YouTube shows it under 'How this was made'. Not saved to the channel's defaults.",
						),
				})
				.optional()
				.describe('Optional YouTube specific options'),
			tiktok_options: z
				.strictObject({
					privacy_level: z
						.enum(['PUBLIC_TO_EVERYONE', 'MUTUAL_FOLLOW_FRIENDS', 'SELF_ONLY'])
						.optional(),
					disable_comment: z.boolean().optional(),
					disable_duet: z.boolean().optional(),
					disable_stitch: z.boolean().optional(),
					auto_add_music: z.boolean().optional(),
					brand_content_toggle: z.boolean().optional(),
					brand_organic_toggle: z.boolean().optional(),
					disclose_commercial_content: z.boolean().optional(),
					is_aigc: z.boolean().optional(),
					video_cover_timestamp_ms: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe(
							'TikTok cover frame, in milliseconds from the start of the video. TikTok does not accept a custom image. Defaults to 0 when left out; on update, a kept custom thumbnail keeps its current frame.',
						),
				})
				.optional()
				.describe('Optional TikTok specific options'),
			twitter_options: z
				.strictObject({
					has_threaded_tweets: z.boolean().optional(),
					threaded_tweets: z
						.array(
							z.strictObject({
								message: z.string().optional(),
								media: z
									.array(z.string())
									.max(10)
									.optional()
									.describe(
										'Media URLs or content library IDs. Twitter/X allows multiple images or one video only.',
									),
							}),
						)
						.max(10)
						.optional(),
				})
				.optional()
				.describe('Optional Twitter/X thread options'),
			threads_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							'Label the post as made with AI. Applies to every post type, text and links included. Replies in multi_threads carry the label too.',
						),
					has_multi_threads: z.boolean().optional(),
					multi_threads: z
						.array(
							z.strictObject({
								message: z.string().optional(),
								media: z
									.array(z.string())
									.max(10)
									.optional()
									.describe(
										'Media URLs or content library IDs. Threads allows mixed images and videos in the same item.',
									),
							}),
						)
						.max(10)
						.optional(),
				})
				.optional()
				.describe('Optional Threads options'),
			pinterest_options: z
				.strictObject({
					title: z.string().max(100).optional(),
					link: z.url().optional(),
				})
				.optional()
				.describe(
					'Optional Pinterest specific options (saved to sharing details)',
				),
			facebook_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							'Label the post as AI-generated. Facebook applies it to videos, reels and video stories, and ignores it on photos, image stories, text and links.',
						),
					facebook_background_id: identifier
						.nullable()
						.optional()
						.describe(
							'Facebook text-format preset ID for colored-background text posts. Only applies to plain text posts — the request is rejected if media (images, video, or media_ids) is also provided. Use posts.listFacebookBackgrounds to list valid preset IDs.',
						),
					collaborators: z
						.array(z.string())
						.max(10)
						.optional()
						.describe(
							'Facebook Reel collaborators to invite. Each item is a Facebook Page identifier — a numeric Page ID (recommended), an @username, or a Page URL (resolved to a Page ID at publish time). Applies only to Reels published to Facebook Pages; personal profiles are not valid collaborators. Facebook allows up to 10 invites per Page per 24 hours.',
						),
					carousel: z
						.strictObject({
							is_carousel_post: z
								.boolean()
								.optional()
								.describe('Set true to publish as carousel.'),
							cards: z
								.array(
									z.strictObject({
										image: z
											.url()
											.optional()
											.describe(
												'Card image URL. External URLs are uploaded to the content library; library URLs are used as-is. Required unless `media_id` is sent.',
											),
										media_id: identifier
											.optional()
											.describe(
												'Content library ID of an image to use as the card image, instead of `image`. Send one or the other.',
											),
										title: z.string().max(255).optional(),
										description: z.string().max(1000).optional(),
										link: z
											.url()
											.describe('Destination URL when the card is tapped.'),
									}),
								)
								.min(2)
								.max(10)
								.optional()
								.describe(
									'Between 2 and 10 carousel cards. Required when is_carousel_post is true.',
								),
							accounts: z
								.array(z.string())
								.optional()
								.describe(
									'Optional subset of `accounts[]` to publish as carousel, using the same ids as `accounts[]` (the `id` from accounts.list, i.e. the platform identifier). Only Facebook accounts in this subset will use carousel mode; other Facebook accounts in `accounts[]` will publish normally. Omit to apply carousel to ALL Facebook accounts in the post.',
								),
							call_to_action: z
								.enum([
									'NO_BUTTON',
									'ADD_TO_CART',
									'APPLY_NOW',
									'BET_NOW',
									'BOOK_TRAVEL',
									'BUY_NOW',
									'BUY_TICKETS',
									'CALL_NOW',
									'CONTACT_US',
									'DOWNLOAD',
									'GET_DIRECTIONS',
									'GET_OFFER',
									'GET_QUOTE',
									'GO_LIVE',
									'INSTALL_MOBILE_APP',
									'LEARN_MORE',
									'LIKE_PAGE',
									'LISTEN_MUSIC',
									'OPEN_LINK',
									'ORDER_NOW',
									'PLAY_GAME',
									'REGISTER_NOW',
									'REQUEST_TIME',
									'SAVE',
									'MESSAGE_PAGE',
									'WHATSAPP_MESSAGE',
									'SHOP_NOW',
									'SIGN_UP',
									'SUBSCRIBE',
									'USE_APP',
									'WATCH_MORE',
									'WATCH_VIDEO',
								])
								.optional()
								.describe(
									'CTA button shown on every card. Maps to Facebook Graph `child_attachments.call_to_action.type`. The default is NO_BUTTON.',
								),
							end_card: z
								.boolean()
								.optional()
								.describe(
									'Include a Facebook end card after the last card. The default is false.',
								),
							end_card_url: z
								.url()
								.nullable()
								.optional()
								.describe(
									"Destination URL for the end card. Falls back to the first card's link when omitted.",
								),
						})
						.optional()
						.describe(
							'Optional Facebook carousel post. When enabled, the post is published as a multi-card carousel on the selected Facebook Pages instead of a regular feed post. Carousel is image-only — video is not allowed. If `content.media.images` is empty, card images are auto-mirrored so non-Facebook accounts in the same post still receive images.',
						),
				})
				.optional()
				.describe('Optional Facebook specific options.'),
			instagram_options: z
				.strictObject({
					is_ai_generated: z
						.boolean()
						.optional()
						.describe(
							"Add Instagram's AI info label to the post (feed, carousel, reel or story).",
						),
					collaborators: z
						.array(z.string())
						.max(3)
						.optional()
						.describe(
							'Instagram collaborators (co-authors) to invite by username. Up to 3. Only public Instagram profiles connected via Facebook can be added; not applicable to Story posts. Cannot be combined with trial_reel.',
						),
					trial_reel: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Publish this reel as a trial reel. The default is false.',
								),
							graduation_strategy: z
								.enum(['MANUAL', 'SS_PERFORMANCE'])
								.optional()
								.describe(
									'How the trial reel is shared with followers. SS_PERFORMANCE lets Instagram graduate it automatically if it performs well; MANUAL requires graduating it by hand in the Instagram app — there is no API for graduating a trial reel. The default is SS_PERFORMANCE.',
								),
						})
						.optional()
						.describe(
							"Publish as a trial reel — shown to non-followers first, so it does not appear on the profile grid or in follower feeds. Requires post_type=reel exactly (not feed+reel, which shares to the feed) and a video. Collaborators and share-to-story are not supported alongside it and are dropped. Only available to public professional Instagram accounts that meet Instagram's own trial reel requirements; publishing fails for accounts that do not, and the Instagram error is reported per account.",
						),
				})
				.optional()
				.describe('Optional Instagram specific options.'),
			linkedin_options: z
				.strictObject({
					title: z
						.string()
						.max(255)
						.nullable()
						.optional()
						.describe(
							'Title for the LinkedIn document/carousel post (shown on the generated PDF).',
						),
					accounts: z
						.array(z.string())
						.optional()
						.describe(
							'Optional subset of accounts[] the carousel targets, using the same ids as accounts[] (the `id` from accounts.list, i.e. the platform identifier). Only LinkedIn accounts in this subset publish as a carousel; omit to apply the carousel to ALL LinkedIn accounts in the post. Must be LinkedIn accounts present in accounts[].',
						),
					poll: z
						.strictObject({
							question: z.string().min(1).max(140),
							options: z
								.array(z.string().max(30))
								.min(2)
								.max(4)
								.describe(
									'Between 2 and 4 poll options, each up to 30 characters.',
								),
							duration: z
								.enum(['ONE_DAY', 'THREE_DAYS', 'SEVEN_DAYS', 'FOURTEEN_DAYS'])
								.optional()
								.describe('The default is ONE_DAY.'),
						})
						.optional()
						.describe(
							"LinkedIn poll. Only used when post_type='poll' (ignored otherwise). Poll posts are text-only — the request is rejected if images or a video are also provided. Applies to every LinkedIn account in accounts[].",
						),
				})
				.optional()
				.describe(
					'Optional LinkedIn specific options. A LinkedIn carousel is created automatically when 2+ images are attached (rendered as a PDF document) and applies to every LinkedIn account in accounts[] — no extra flags needed; use title to name that document. Provide poll to publish a text-only poll instead.',
				),
			labels: z
				.array(z.string())
				.max(20)
				.optional()
				.describe(
					'Optional array of label IDs to attach to the post. Maximum 20 labels. Must be valid label IDs for the workspace.',
				),
			campaign_id: identifier
				.nullable()
				.optional()
				.describe(
					'Optional campaign (folder) ID to assign the post to. Must be a valid campaign ID for the workspace.',
				),
		})
		.refine(
			(v) =>
				v.content.text.trim() !== '' ||
				[
					v.content.media?.images?.length,
					v.content.media?.video,
					v.content.media?.media_ids?.length,
				].some(Boolean),
			{ path: ['content', 'text'], message: 'Send a text or media' },
		)
		.refine(
			(v) =>
				(v.scheduling.publish_type === 'scheduled') ===
				(v.scheduling.scheduled_at !== undefined),
			{
				path: ['scheduling', 'scheduled_at'],
				message:
					'Send scheduled_at with the publish_type scheduled, and only then',
			},
		)
		.refine(
			(v) =>
				v.scheduling.publish_type !== 'content_category' ||
				v.content_category_id !== undefined,
			{
				path: ['content_category_id'],
				message: 'Send content_category_id with this publish_type',
			},
		)
		.refine(
			(v) =>
				v.scheduling.publish_type === 'draft' ||
				v.content_category_id !== undefined ||
				(v.accounts?.length ?? 0) > 0,
			{ path: ['accounts'], message: 'Name the accounts to post to' },
		)
		.refine(
			(v) =>
				v.youtube_options === undefined ||
				v.youtube_options.privacy_status !== undefined,
			{
				path: ['youtube_options', 'privacy_status'],
				message: 'Say who can see the video',
			},
		)
		.refine(
			(v) =>
				v.tiktok_options === undefined ||
				v.tiktok_options.privacy_level !== undefined,
			{
				path: ['tiktok_options', 'privacy_level'],
				message: 'Say who can see the video',
			},
		)
		.refine(
			(v) =>
				!v.scheduling.repeat?.enabled ||
				(v.scheduling.repeat.type !== undefined &&
					v.scheduling.repeat.times !== undefined &&
					v.scheduling.repeat.gap !== undefined),
			{
				path: ['scheduling', 'repeat'],
				message: 'Send type, times and gap with a repeat',
			},
		)
		.refine(
			(v) =>
				v.scheduling.publish_type !== 'now' ||
				(v.approval === undefined &&
					(v.approval_workflow === undefined ||
						('workflow_action' in v.approval_workflow &&
							v.approval_workflow.workflow_action === 'remove'))),
			{
				path: ['scheduling', 'publish_type'],
				message:
					'A post that needs a review cannot go out now. Schedule it instead',
			},
		)
		.refine(
			(v) =>
				(v.approval_workflow === undefined ||
					(v.approval_workflow.workflow_id === undefined) !==
						(v.approval_workflow.workflow_action === undefined)) &&
				(v.approval === undefined || v.approval_workflow === undefined),
			{
				path: ['approval_workflow'],
				message:
					'Send one of workflow_id and workflow_action, and no approval beside it',
			},
		),
});
const postsDeleteInput = z.strictObject({
	workspace_id: segment.describe('The workspace ID'),
	post_id: segment.describe('The post ID to delete'),
	body: z.strictObject({
		delete_from_social: z
			.boolean()
			.describe(
				'When true, attempts to delete from social platforms before removing from ContentStudio',
			),
		account_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe(
				'Platform account IDs to target. Omit to target all published accounts.',
			),
	}),
});
const postsReviewInput = z.strictObject({
	workspace_id: segment.describe('The workspace ID'),
	post_id: segment.describe('The post ID to approve or reject'),
	body: z.strictObject({
		action: z.enum(['approve', 'reject']).describe('Action to perform'),
		comment: z
			.string()
			.max(1000)
			.optional()
			.describe('Optional comment for the approval/rejection'),
	}),
});
const postsListCommentsInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	post_id: segment.describe('Post/Plan ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination. The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const postsAddCommentInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	post_id: segment.describe('Post/Plan ID'),
	body: z.strictObject({
		comment: z.string().min(1),
		is_note: z.boolean().describe('True for internal note'),
		mentioned_users: z
			.array(z.string())
			.optional()
			.describe('User IDs to mention'),
	}),
});
const postsListFacebookBackgroundsInput = z.strictObject({});
const labelsListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page (max: 100)'),
	search: z
		.string()
		.optional()
		.describe(
			'Search term to filter labels by name (case-insensitive partial match)',
		),
});
const labelsCreateInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		name: z.string().min(1).max(100),
		color: z.enum([
			'color_1',
			'color_2',
			'color_3',
			'color_4',
			'color_5',
			'color_6',
			'color_7',
			'color_8',
			'color_9',
			'color_10',
			'color_11',
			'color_12',
			'color_13',
			'color_14',
			'color_15',
			'color_16',
			'color_17',
			'color_18',
			'color_19',
			'color_20',
		]),
	}),
});
const labelsUpdateInput = z.strictObject({
	workspace_id: segment,
	label_id: segment.describe('Label id'),
	body: some(
		z.strictObject({
			name: z.string().max(100).optional(),
			color: z
				.enum([
					'color_1',
					'color_2',
					'color_3',
					'color_4',
					'color_5',
					'color_6',
					'color_7',
					'color_8',
					'color_9',
					'color_10',
					'color_11',
					'color_12',
					'color_13',
					'color_14',
					'color_15',
					'color_16',
					'color_17',
					'color_18',
					'color_19',
					'color_20',
				])
				.optional(),
		}),
	),
});
const labelsDeleteInput = z.strictObject({
	workspace_id: segment,
	label_id: segment.describe('Label id'),
});
const campaignsListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page (max: 100)'),
	search: z
		.string()
		.optional()
		.describe(
			'Search term to filter campaigns by name (case-insensitive partial match)',
		),
});
const campaignsCreateInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		name: z.string().min(1).max(100),
		color: z.enum([
			'color_1',
			'color_2',
			'color_3',
			'color_4',
			'color_5',
			'color_6',
			'color_7',
			'color_8',
			'color_9',
			'color_10',
			'color_11',
			'color_12',
			'color_13',
			'color_14',
			'color_15',
			'color_16',
			'color_17',
			'color_18',
			'color_19',
			'color_20',
		]),
	}),
});
const campaignsUpdateInput = z.strictObject({
	workspace_id: segment,
	campaign_id: segment.describe('Campaign id'),
	body: some(
		z.strictObject({
			name: z.string().max(100).optional(),
			color: z
				.enum([
					'color_1',
					'color_2',
					'color_3',
					'color_4',
					'color_5',
					'color_6',
					'color_7',
					'color_8',
					'color_9',
					'color_10',
					'color_11',
					'color_12',
					'color_13',
					'color_14',
					'color_15',
					'color_16',
					'color_17',
					'color_18',
					'color_19',
					'color_20',
				])
				.optional(),
		}),
	),
});
const campaignsDeleteInput = z.strictObject({
	workspace_id: segment,
	campaign_id: segment.describe('Campaign id'),
});
const categoriesListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page (max: 100)'),
	search: z
		.string()
		.optional()
		.describe(
			"Search term(s) to filter categories by name. Comma-separated for multiple terms (e.g., 'marketing,sales')",
		),
});
const categoriesGetInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
});
const categoriesCreateInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		name: z.string().min(1).max(100),
		color: z.enum([
			'color_1',
			'color_2',
			'color_3',
			'color_4',
			'color_5',
			'color_6',
			'color_7',
			'color_8',
			'color_9',
			'color_10',
			'color_11',
			'color_12',
			'color_13',
			'color_14',
			'color_15',
			'color_16',
			'color_17',
			'color_18',
			'color_19',
			'color_20',
		]),
		allowed_member_ids: z
			.array(identifier)
			.min(1)
			.optional()
			.describe(
				'Only these members see the category. An empty list is refused, because ContentStudio does not say what it means.',
			),
		accounts: z
			.array(z.string())
			.optional()
			.describe('Social account IDs to attach, mixed across platforms.'),
	}),
});
const categoriesUpdateInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
	body: some(
		z.strictObject({
			name: z.string().max(100).optional(),
			color: z
				.enum([
					'color_1',
					'color_2',
					'color_3',
					'color_4',
					'color_5',
					'color_6',
					'color_7',
					'color_8',
					'color_9',
					'color_10',
					'color_11',
					'color_12',
					'color_13',
					'color_14',
					'color_15',
					'color_16',
					'color_17',
					'color_18',
					'color_19',
					'color_20',
				])
				.optional(),
			allowed_member_ids: z
				.array(identifier)
				.min(1)
				.optional()
				.describe(
					'Only these members see the category. An empty list is refused, because ContentStudio does not say what it means.',
				),
			accounts: z
				.array(z.string())
				.optional()
				.describe('Replaces the full account list across all platforms.'),
		}),
	),
});
const categoriesDeleteInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
});
const categoriesListSlotsInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
});
const categoriesAddSlotInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
	body: z.strictObject({
		day: z.enum([
			'sunday',
			'monday',
			'tuesday',
			'wednesday',
			'thursday',
			'friday',
			'saturday',
		]),
		hour: z
			.number()
			.int()
			.min(0)
			.max(12)
			.describe('12-hour clock. 12 is normalised to 0.'),
		minute: z.number().int().min(0).max(59),
		period: z.enum(['AM', 'PM']),
	}),
});
const categoriesUpdateSlotInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
	slot_id: segment.describe('Slot id'),
	body: some(
		z.strictObject({
			day: z
				.enum([
					'sunday',
					'monday',
					'tuesday',
					'wednesday',
					'thursday',
					'friday',
					'saturday',
				])
				.optional(),
			hour: z.number().int().min(0).max(12).optional(),
			minute: z.number().int().min(0).max(59).optional(),
			period: z.enum(['AM', 'PM']).optional(),
		}),
	),
});
const categoriesDeleteSlotInput = z.strictObject({
	workspace_id: segment,
	category_id: segment.describe('Content category id'),
	slot_id: segment.describe('Slot id'),
});
const mediaListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination. The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page (max: 100). The default is 20.'),
	type: z
		.enum(['images', 'videos'])
		.optional()
		.describe('Filter by media type'),
	search: z
		.string()
		.max(255)
		.optional()
		.describe('Search media by name (case-insensitive partial match)'),
	sort: z
		.enum(['recent', 'oldest', 'size', 'a2z', 'z2a'])
		.optional()
		.describe('Sort order. The default is recent.'),
	archived: z
		.boolean()
		.optional()
		.describe(
			'Set true to list archived media instead of active media. Defaults to false.',
		),
	folder_id: identifier
		.optional()
		.describe(
			'Restrict the listing to one folder. Must belong to this workspace (or its shared tree) — any other id returns 404 FOLDER_NOT_FOUND.',
		),
});
const mediaAddFromUrlInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z.strictObject({
		url: z
			.url({ protocol: /^https?$/ })
			.describe(
				'A direct link to an image or video file, up to 2 GB. Not a web page.',
			),
		folder_id: identifier
			.nullable()
			.optional()
			.describe('Folder ID to upload into'),
	}),
});
const mediaSetArchivedInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		media_ids: z.array(identifier).min(1),
		archived: z.boolean().describe('true archives, false restores'),
	}),
});
const mediaMoveInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		media_ids: z.array(identifier).min(1),
		folder_id: identifier
			.nullable()
			.describe('Destination folder; null moves to Uncategorized'),
	}),
});
const mediaDeleteInput = z.strictObject({
	workspace_id: segment,
	media_id: segment,
	confirmed: z
		.boolean()
		.optional()
		.describe(
			'Set true to delete media that is used by posts which have not published yet',
		),
});
const mediaListFoldersInput = z.strictObject({ workspace_id: segment });
const mediaCreateFolderInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		folder_name: z.string().min(3).max(40),
		parent_folder_id: identifier
			.nullable()
			.optional()
			.describe('Create as a subfolder of this folder'),
	}),
});
const mediaRenameFolderInput = z.strictObject({
	workspace_id: segment,
	folder_id: segment,
	body: z.strictObject({ folder_name: z.string().min(3).max(40) }),
});
const mediaDeleteFolderInput = z.strictObject({
	workspace_id: segment,
	folder_id: segment,
	confirmed: z
		.boolean()
		.optional()
		.describe(
			'Set true to delete a folder that still contains media or subfolders',
		),
});
const approvalWorkflowsListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const approvalWorkflowsGetInput = z.strictObject({
	workspace_id: segment,
	workflow_id: segment.describe('Approval workflow id'),
});
const approvalWorkflowsCreateInput = z.strictObject({
	workspace_id: segment,
	body: z
		.strictObject({
			name: z.string().min(1).max(120),
			is_draft: z
				.boolean()
				.optional()
				.describe(
					'Force draft status. A workflow with an unstaffed level is a draft regardless.',
				),
			levels: z
				.array(
					z.strictObject({
						level_number: z
							.number()
							.int()
							.min(1)
							.max(5)
							.describe('Unique across the payload.'),
						title: z.string().max(255).nullable().optional(),
						rule: z.enum(['anyone', 'everyone']),
						members: z
							.array(
								z.strictObject({
									user_id: z
										.string()
										.min(1)
										.describe('The user_id from team.list.'),
								}),
							)
							.describe(
								'An empty list is only for a workflow with is_draft true, which reviews nothing yet.',
							),
					}),
				)
				.min(1)
				.max(5),
		})
		.refine(
			(v) =>
				v.is_draft === true ||
				!v.levels?.some((level) => !level.members.length),
			{
				path: ['levels'],
				message:
					'A level without members makes the workflow a draft. Add someone, or send is_draft true',
			},
		),
});
const approvalWorkflowsUpdateInput = z.strictObject({
	workspace_id: segment,
	workflow_id: segment.describe('Approval workflow id'),
	body: z
		.strictObject({
			name: z.string().max(120).optional(),
			is_draft: z.boolean().optional(),
			confirmed: z
				.boolean()
				.describe(
					'Re-apply the new levels to posts already in review. Without it those posts keep their existing snapshot.',
				),
			levels: z
				.array(
					z.strictObject({
						level_number: z
							.number()
							.int()
							.min(1)
							.max(5)
							.describe('Unique across the payload.'),
						title: z.string().max(255).nullable().optional(),
						rule: z.enum(['anyone', 'everyone']),
						members: z
							.array(
								z.strictObject({
									user_id: z
										.string()
										.min(1)
										.describe('The user_id from team.list.'),
								}),
							)
							.describe(
								'An empty list is only for a workflow with is_draft true, which reviews nothing yet.',
							),
					}),
				)
				.min(1)
				.max(5)
				.optional(),
		})
		.refine(
			(v) =>
				v.is_draft === true ||
				!v.levels?.some((level) => !level.members.length),
			{
				path: ['levels'],
				message:
					'A level without members makes the workflow a draft. Add someone, or send is_draft true',
			},
		),
});
const approvalWorkflowsSetDefaultInput = z.strictObject({
	workspace_id: segment,
	workflow_id: segment.describe('Approval workflow id'),
});
const approvalWorkflowsRemoveDefaultInput = z.strictObject({
	workspace_id: segment,
	workflow_id: segment.describe('Approval workflow id'),
});
const approvalWorkflowsDeleteInput = z.strictObject({
	workspace_id: segment,
	workflow_id: segment.describe('Approval workflow id'),
	force: z
		.boolean()
		.optional()
		.describe('Delete even when posts are in review against this workflow.'),
});
const approvalWorkflowsGetJobInput = z.strictObject({
	workspace_id: segment,
	cascade_job_id: segment.describe('Cascade job id returned by a 202 response'),
});
const shareLinksListInput = z.strictObject({
	workspace_id: segment,
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).max(100).optional().describe('Max 100.'),
	search: z
		.string()
		.optional()
		.describe('Case-insensitive match on the link name.'),
});
const shareLinksGetInput = z.strictObject({
	workspace_id: segment,
	link_id: segment.describe(
		'The share link record id (the `id` field on the resource) — not the public `link_id` slug from the share URL.',
	),
});
const shareLinksRevealInput = z.strictObject({
	workspace_id: segment,
	link_id: segment.describe(
		'The share link record id (the `id` field on the resource) — not the public `link_id` slug from the share URL.',
	),
});
const shareLinksCreateInput = z.strictObject({
	workspace_id: segment,
	body: z
		.strictObject({
			name: z
				.string()
				.min(3)
				.max(255)
				.describe(
					'Letters, digits and spaces only — it is slugified into the public URL.',
				),
			scope: z
				.enum(['selection', 'future', 'all'])
				.optional()
				.describe(
					'`selection` shares the listed posts. `future`/`all` share a calendar window and require `view: calendar`. The default is selection.',
				),
			view: z
				.enum(['list', 'calendar', 'compact_list'])
				.optional()
				.describe('Presentation hint for the viewer. The default is list.'),
			calendar_date: z
				.string()
				.optional()
				.describe(
					'Range anchor, required for `future`/`all` and rejected otherwise.',
				),
			plans: z
				.array(z.string())
				.max(500)
				.optional()
				.describe(
					'Post IDs, each in this workspace. Required unless `notes` is given, except on a `future`/`all` calendar window, where the ids are ignored.',
				),
			notes: z
				.array(z.string())
				.max(500)
				.optional()
				.describe(
					'Note IDs, each in this workspace. Stands in for `plans`; ignored on a `future`/`all` calendar window.',
				),
			show_notes: z.boolean().optional(),
			is_password_protected: z.boolean(),
			password: z
				.string()
				.min(4)
				.optional()
				.describe('Write-only — never returned.'),
			is_single_post: z
				.boolean()
				.optional()
				.describe(
					'When true, `plans` must hold exactly one id and `scope` must be `selection`.',
				),
			allow_external_comments: z.boolean(),
			allow_external_approval_actions: z
				.boolean()
				.describe('Must be false when `scope` is `future`/`all`.'),
		})
		.refine((v) => !v.is_password_protected || v.password !== undefined, {
			path: ['password'],
			message: 'Send the password too',
		})
		.refine(
			(v) =>
				(v.scope ?? 'selection') === 'selection'
					? (v.plans?.length ?? 0) + (v.notes?.length ?? 0) > 0 &&
						v.calendar_date === undefined
					: v.view === 'calendar' && v.calendar_date !== undefined,
			{
				path: ['scope'],
				message:
					'A selection needs plans or notes, future and all need the view calendar and a calendar_date',
			},
		),
});
const shareLinksUpdateInput = z.strictObject({
	workspace_id: segment,
	link_id: segment.describe(
		'The share link record id (the `id` field on the resource) — not the public `link_id` slug from the share URL.',
	),
	body: some(
		z
			.strictObject({
				name: z.string().min(3).max(255).optional(),
				is_disabled: z
					.boolean()
					.optional()
					.describe('Disable the link without deleting it.'),
				scope: z
					.enum(['selection', 'future', 'all'])
					.optional()
					.describe(
						'Switching to `selection` is refused when the link holds no post or note ids, since they cannot be added after create.',
					),
				view: z.enum(['list', 'calendar', 'compact_list']).optional(),
				calendar_date: z.string().optional(),
				notes: z.array(z.string()).optional(),
				show_notes: z.boolean().optional(),
				is_password_protected: z
					.boolean()
					.optional()
					.describe('Setting this false clears the stored password.'),
				password: z
					.string()
					.min(4)
					.optional()
					.describe('Required when enabling protection. Write-only.'),
				allow_external_comments: z.boolean().optional(),
				allow_external_approval_actions: z.boolean().optional(),
				approval_flow: z
					.boolean()
					.optional()
					.describe(
						'Setting this false revokes all outstanding invitation tokens.',
					),
				approval_option: z.enum(['anyone', 'everyone']).optional(),
			})
			.refine((v) => !v.is_password_protected || v.password !== undefined, {
				path: ['password'],
				message: 'Send the password too',
			})
			.refine((v) => v.scope !== 'selection' || v.calendar_date === undefined, {
				path: ['calendar_date'],
				message: 'A selection takes no calendar_date',
			}),
	),
});
const shareLinksDeleteInput = z.strictObject({
	workspace_id: segment,
	link_id: segment.describe(
		'The share link record id (the `id` field on the resource) — not the public `link_id` slug from the share URL.',
	),
});
const shareLinksSendInvitationsInput = z.strictObject({
	workspace_id: segment,
	link_id: segment.describe(
		'The share link record id (the `id` field on the resource) — not the public `link_id` slug from the share URL.',
	),
	body: z.strictObject({
		approval_emails: z
			.array(email)
			.min(1)
			.max(10)
			.describe('No case-insensitive duplicates.'),
		approval_option: z
			.enum(['anyone', 'everyone'])
			.describe(
				'`anyone` clears on the first approval; `everyone` needs all of them.',
			),
	}),
});
const teamListInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	search: z
		.string()
		.optional()
		.describe('Search term to filter members by name or email'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number for pagination'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page (max: 100)'),
});
const teamInviteInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		role: z.enum(['admin', 'approver', 'collaborator']),
		membership: z.enum(['team', 'client']).optional(),
		email: email,
		permissions: z
			.record(z.string(), z.json())
			.describe(
				'Permission flags + per-platform account-id arrays. Booleans: addBlog, addSocial, addSource, addTopic, viewTeam, postsReview, rescheduleQueue, hasBillingAccess, canDeleteWorkspace, accessSharedFolder, changeFBGroupPublishAs, approverCanEditPost, approverCanAddNotes, approverCanCreatePost, allow_workflow_management.',
			),
	}),
});
const teamUpdateInput = z.strictObject({
	workspace_id: segment,
	member_id: segment.describe(
		'Membership id (member_id from the list endpoint)',
	),
	body: z.strictObject({
		role: z.enum(['admin', 'approver', 'collaborator']),
		membership: z.enum(['team', 'client']).optional(),
		permissions: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Same permission structure as create. Optional: the keys sent are merged into the stored permissions, and without it the stored permissions are kept.',
			),
	}),
});
const teamGetAccountsInput = z.strictObject({
	workspace_id: segment,
	member_id: segment.describe(
		'Membership id (member_id from the list endpoint)',
	),
});
const teamSetAccountsInput = z.strictObject({
	workspace_id: segment,
	member_id: segment.describe(
		'Membership id (member_id from the list endpoint)',
	),
	body: z.strictObject({
		accounts: z
			.record(z.string(), z.array(z.string().min(1)))
			.refine((v) => Object.keys(v).length > 0, 'Name at least one network')
			.describe(
				'Platform permission key to list of platform_identifier values. Allowed keys: facebook, instagram, threads, twitter, linkedin, pinterest, telegram, youtube, tiktok, bluesky, gmb, tumblr, tumblr_profiles.',
			),
	}),
});
const teamRemoveInput = z.strictObject({
	workspace_id: segment,
	member_id: segment.describe(
		'Membership id (member_id from the list endpoint)',
	),
	confirmed: z
		.boolean()
		.optional()
		.describe(
			'Set true to confirm removal when the member is in approval workflows / in-flight posts',
		),
});
const rssAutomationsListInput = z.strictObject({
	workspace_id: segment,
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number. The default is 1.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Items per page (max 100). The default is 20.'),
	search: z.string().optional().describe('Filter by automation name'),
});
const rssAutomationsGetInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
});
const rssAutomationsCheckFeedInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({ feed_url: z.url() }),
});
const rssAutomationsCreateInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z.strictObject({
		name: z.string().min(1),
		account_selection: z
			.record(z.string(), z.array(z.string().min(1)).min(1))
			.refine((v) => Object.keys(v).length > 0, 'Name at least one account')
			.describe(
				'Platform => account ids the automation posts to. Ids are the `id` accounts.list returns (the platform identifier); any other value is refused with 422 INVALID_ACCOUNT_ID.',
			),
		feed_url: z.url(),
		posting_type: z
			.enum(['Immediately', 'Queue', 'content_category'])
			.describe(
				"What happens to each new feed item: `Immediately` publishes it, `Queue` adds it to each account's queue (see `queue_slot_option`), `content_category` files it under `content_category_id` (required then). Case-sensitive.",
			),
		max_post: z
			.number()
			.int()
			.min(1)
			.max(50)
			.describe('Maximum items published per pull'),
		review_content: z
			.boolean()
			.describe('Queue items for review instead of publishing straight away'),
		content_category_id: identifier.nullable().optional(),
		add_link_first_comment: z.boolean().nullable().optional(),
		add_source_in_description: z
			.boolean()
			.nullable()
			.optional()
			.describe("Append the feed item's source to the post"),
		post_variations: z
			.enum(['body_content', 'post_title', 'meta_description'])
			.nullable()
			.optional()
			.describe(
				'Which part of the feed item becomes the post body: `body_content` (AI-generated caption when credits allow), `post_title` (title + URL) or `meta_description`',
			),
		queue_slot_option: z
			.enum(['top', 'bottom'])
			.nullable()
			.optional()
			.describe('Where in the account queue new items land'),
		pull_frequency: z
			.enum(['5m', '15m', '30m', '1h', '3h', '6h', '12h', '24h'])
			.optional()
			.describe('How often the feed is checked. Defaults to 30m.'),
		replug: z
			.strictObject({
				status: z.boolean().optional(),
				brand: z.string().optional(),
				campaign: z.string().optional(),
			})
			.nullable()
			.optional()
			.describe(
				'Replug link shortening. `brand` and `campaign` are required when `status` is true.',
			),
		hashtag: z
			.strictObject({
				status: z.boolean().optional(),
				id: identifier.optional(),
			})
			.nullable()
			.optional()
			.describe(
				'Hashtag set to append. `id` is required when `status` is true.',
			),
	}),
});
const rssAutomationsUpdateInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
	body: z.strictObject({
		name: z.string().optional(),
		account_selection: z
			.record(z.string(), z.array(z.string().min(1)).min(1))
			.refine((v) => Object.keys(v).length > 0, 'Name at least one account')
			.describe(
				'The complete account set the automation should post to after this update, as the `id` values accounts.list returns. An unknown id is refused with 422 INVALID_ACCOUNT_ID and nothing is written.',
			),
		feed_url: z.url().optional(),
		posting_type: z
			.enum(['Immediately', 'Queue', 'content_category'])
			.optional(),
		max_post: z.number().int().optional(),
		review_content: z.boolean().optional(),
		pull_frequency: z
			.enum(['5m', '15m', '30m', '1h', '3h', '6h', '12h', '24h'])
			.optional(),
		content_category_id: identifier.nullable().optional(),
	}),
});
const rssAutomationsSetActiveInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
	body: z.strictObject({
		status: z
			.boolean()
			.describe('true resumes the automation, false pauses it'),
	}),
});
const rssAutomationsPullNowInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
});
const rssAutomationsListPostsInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
	status: z
		.enum(['published', 'queued'])
		.optional()
		.describe(
			"Which side of the automation's timeline to read. The default is queued.",
		),
	page: z.number().int().min(1).optional().describe('The default is 1.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Items per page (max 100). The default is 20.'),
});
const rssAutomationsListHistoryInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
	page: z.number().int().min(1).optional().describe('The default is 1.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Items per page (max 100). The default is 20.'),
});
const rssAutomationsDeleteInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
});
const evergreenAutomationsListInput = z.strictObject({
	workspace_id: segment,
	page: z.number().int().min(1).optional().describe('The default is 1.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Items per page (max 100). The default is 20.'),
	search: z.string().optional().describe('Filter by automation name'),
});
const evergreenAutomationsGetInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
});
const evergreenAutomationsCreateInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z
		.strictObject({
			name: z.string().min(1),
			account_selection: z
				.record(z.string(), z.array(z.string().min(1)).min(1))
				.refine((v) => Object.keys(v).length > 0, 'Name at least one account')
				.describe(
					'Platform => account ids the automation posts to. Ids are the `id` accounts.list returns (the platform identifier); any other value is refused with 422 INVALID_ACCOUNT_ID.',
				),
			schedule_options: z
				.strictObject({
					time_type: z
						.enum(['Recurring', 'Custom', 'content_category'])
						.describe(
							'Recurring uses recurring, Custom uses custom, and content_category uses the times of content_category_id.',
						),
					recurring: z
						.strictObject({
							type: z.enum(['Hour', 'Day', 'Week']),
							value: z.number().int().min(1),
						})
						.optional()
						.describe('How much time lies between two posts.'),
					custom: z
						.strictObject({
							days: z
								.array(
									z.strictObject({
										name: z.enum([
											'Sun',
											'Mon',
											'Tue',
											'Wed',
											'Thu',
											'Fri',
											'Sat',
										]),
										status: z.boolean(),
										times: z.array(
											z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
										),
									}),
								)
								.length(7),
						})
						.optional()
						.describe('All seven days, from Sun to Sat.'),
					schedule_type: z
						.enum(['continuously', 'fix'])
						.describe(
							'continuously never ends by itself. fix runs from start_time to end_time, and without an end_time until someone stops it. Only fix takes an end_time.',
						),
					start_time: z
						.union([
							z.literal(''),
							z
								.string()
								.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)
								.refine(exists, 'Use a date that exists'),
						])
						.optional()
						.describe('Such as 2027-01-10 09:00:00. Needed with fix.'),
					end_time: z
						.union([
							z.literal(''),
							z
								.string()
								.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)
								.refine(exists, 'Use a date that exists'),
						])
						.optional()
						.describe(
							'Such as 2027-03-31 18:00:00. An empty one means no end.',
						),
					posting_status: z.string().optional(),
				})
				.refine((v) => v.schedule_type !== 'continuously' || !v.end_time, {
					path: ['end_time'],
					message: 'Only the schedule_type fix ends by itself',
				})
				.refine(
					(v) => v.time_type !== 'Recurring' || v.recurring !== undefined,
					{
						path: ['recurring'],
						message: 'Send recurring with this time_type',
					},
				)
				.refine((v) => v.time_type !== 'Custom' || v.custom !== undefined, {
					path: ['custom'],
					message: 'Send custom with this time_type',
				})
				.refine((v) => v.schedule_type !== 'fix' || Boolean(v.start_time), {
					path: ['start_time'],
					message: 'Send start_time with fix',
				}),
			posts: z
				.array(
					z.strictObject({
						title: z.string().min(1).max(500),
						url: z.url().describe('The link the post carries'),
						message: z
							.string()
							.max(5000)
							.nullable()
							.optional()
							.describe('The text that publishes. Defaults to `title`.'),
						description: z.string().max(5000).nullable().optional(),
						image: z
							.array(z.url())
							.max(20)
							.optional()
							.describe(
								"Image URLs, up to 20 (Instagram's carousel limit). Each platform publishes only as many as it allows (e.g. X 4, Telegram 10).",
							),
					}),
				)
				.min(1)
				.describe(
					"The pool of posts to recycle. Each item becomes one pool entry, stored as a single variation in the product's own shape (see the `posts` example on the response). Same item shape as posts.create.",
				),
			cycleGapStatus: z
				.boolean()
				.describe('Whether a gap is enforced between cycles'),
			cycleGap: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Days between cycles. Required when `cycleGapStatus` is true.',
				),
			replanType: z
				.enum(['Now', 'Later'])
				.nullable()
				.optional()
				.describe(
					'Whether changes restart the cycle now or apply from the next one.',
				),
			content_category_id: identifier
				.nullable()
				.optional()
				.describe(
					'Required when `schedule_options.time_type` is `content_category`; must belong to the workspace.',
				),
		})
		.refine(
			(v) =>
				v.schedule_options.time_type !== 'content_category' ||
				v.content_category_id != null,
			{
				path: ['content_category_id'],
				message: 'Send content_category_id with this time_type',
			},
		)
		.refine((v) => !v.cycleGapStatus || v.cycleGap != null, {
			path: ['cycleGap'],
			message: 'Send cycleGap with cycleGapStatus',
		}),
});
const evergreenAutomationsAddPostsInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
	body: z.strictObject({
		posts: z
			.array(
				z.strictObject({
					title: z.string().min(1).max(500),
					url: z.url().describe('The link the post carries'),
					message: z
						.string()
						.max(5000)
						.nullable()
						.optional()
						.describe('The text that publishes. Defaults to `title`.'),
					description: z.string().max(5000).nullable().optional(),
					image: z
						.array(z.url())
						.max(20)
						.optional()
						.describe(
							"Image URLs, up to 20 (Instagram's carousel limit). Each platform publishes only as many as it allows (e.g. X 4, Telegram 10).",
						),
				}),
			)
			.min(1)
			.max(50)
			.describe('1 to 50 posts to append.'),
	}),
});
const evergreenAutomationsSetActiveInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
	body: z.strictObject({
		status: z
			.boolean()
			.describe('true resumes the automation, false pauses it'),
	}),
});
const evergreenAutomationsDeleteInput = z.strictObject({
	workspace_id: segment,
	automation_id: segment,
});
const inboxSearchInput = z.strictObject({
	workspace_id: segment,
	body: z
		.strictObject({
			inbox_types: z
				.array(z.string())
				.optional()
				.describe('conversation, post, review'),
			action: z
				.string()
				.optional()
				.describe('Status filter, e.g. all, marked_done, archived, assigned'),
			page: z.number().int().optional().describe('The default is 1.'),
			limit: z
				.number()
				.int()
				.max(200)
				.optional()
				.describe('The default is 20.'),
			search_term: z.string().optional(),
			tags: z.array(z.string()).optional(),
			all_channels: z
				.record(z.string(), z.json())
				.optional()
				.describe('Platform => account ids'),
			targeted_element: z.string().optional(),
		})
		.optional(),
});
const inboxGetSummaryInput = z.strictObject({
	workspace_id: segment,
	body: z
		.strictObject({
			inbox_types: z.array(z.string()).optional(),
			all_channels: z.record(z.string(), z.json()).optional(),
		})
		.optional(),
});
const inboxUpdateItemsInput = z.strictObject({
	workspace_id: segment,
	body: z
		.strictObject({
			element_refs: z.array(z.string()).min(1).max(100),
			status: z.enum(['done', 'pending']).optional(),
			archived: z.boolean().optional(),
		})
		.refine((v) => (v.status !== undefined) !== (v.archived !== undefined), {
			path: ['status'],
			message: 'Send either status or archived',
		}),
});
const inboxMarkReadInput = z.strictObject({
	workspace_id: segment,
	element_ref: segment,
});
const inboxListMessagesInput = z.strictObject({
	workspace_id: segment,
	conversation_id: segment.describe(
		'The element_id of the conversation, from inbox.search.',
	),
	page: z.number().int().optional().describe('The default is 1.'),
	limit: z.number().int().max(200).optional().describe('The default is 10.'),
	sort_order: z.enum(['asc', 'desc']).optional(),
});
const inboxSendMessageInput = z.strictObject({
	workspace_id: segment,
	conversation_id: segment.describe(
		'The element_id of the conversation, from inbox.search.',
	),
	body: z.strictObject({
		platform_type: z.enum(['facebook', 'instagram']),
		platform_id: identifier,
		message: z.string().refine((v) => v.trim() !== '', 'Send a text'),
	}),
	idempotency_key: retryKey.describe(
		'Your own text for this message. Use the same one if you try again, so that ContentStudio can recognize it. After a 409, read the conversation first. Two calls at the same moment can both be delivered.',
	),
});
const inboxListNotesInput = z.strictObject({
	workspace_id: segment,
	conversation_id: segment.describe(
		'The element_id of the conversation, from inbox.search.',
	),
});
const inboxAddNoteInput = z.strictObject({
	workspace_id: segment,
	conversation_id: segment.describe(
		'The element_id of the conversation, from inbox.search.',
	),
	body: z.strictObject({
		message: z.string().min(1),
		platform_type: z.string().min(1),
		platform_id: identifier,
	}),
});
const inboxListCommentsInput = z.strictObject({
	workspace_id: segment,
	post_id: segment,
	page: z.number().int().optional().describe('The default is 1.'),
	limit: z.number().int().max(200).optional().describe('The default is 10.'),
});
const inboxAddCommentInput = z.strictObject({
	workspace_id: segment,
	post_id: segment,
	body: z.strictObject({
		platform_type: z.string().min(1),
		platform_id: identifier,
		message: z.string().refine((v) => v.trim() !== '', 'Send a text'),
		comment_id: identifier
			.optional()
			.describe('Set to reply to a specific comment'),
	}),
	idempotency_key: retryKey.describe(
		'Your own text for this comment. Use the same one if you try again.',
	),
});
const inboxSendPrivateReplyInput = z.strictObject({
	workspace_id: segment,
	post_id: segment,
	body: z.strictObject({
		platform_type: z.literal('facebook'),
		platform_id: identifier,
		message: z.string().refine((v) => v.trim() !== '', 'Send a text'),
		comment_id: identifier.describe('Set to reply to a specific comment'),
		is_private_reply: z
			.literal(true)
			.describe('Facebook: creates a MESSAGE, not a comment'),
	}),
	idempotency_key: retryKey.describe(
		'Your own text for this message. Use the same one if you try again.',
	),
});
const inboxHideCommentInput = z.strictObject({
	workspace_id: segment,
	comment_id: segment,
	body: z.strictObject({
		platform_type: z.enum(['facebook', 'instagram']),
		platform_id: identifier.describe("The connected account's platform id"),
	}),
});
const inboxShowCommentInput = z.strictObject({
	workspace_id: segment,
	comment_id: segment,
	platform_type: z.enum(['facebook', 'instagram']),
	platform_id: identifier,
});
const inboxDeleteCommentInput = z.strictObject({
	workspace_id: segment,
	comment_id: segment,
	platform_type: z.string().min(1),
	platform_id: identifier,
});
const inboxSetReviewReplyInput = z.strictObject({
	workspace_id: segment,
	review_id: segment,
	body: z.strictObject({
		platform_id: identifier,
		review_reply: z.string().min(1),
	}),
});
const inboxDeleteReviewReplyInput = z.strictObject({
	workspace_id: segment,
	review_id: segment,
	platform_id: identifier,
});
const inboxGetContactInput = z.strictObject({
	workspace_id: segment,
	element_ref: segment.describe(
		'Canonical element ref, or the provider element id',
	),
	platform_id: identifier
		.optional()
		.describe(
			'Narrows resolution when a provider element id exists under two accounts',
		),
});
const inboxListTagsInput = z.strictObject({ workspace_id: segment });
const inboxCreateTagInput = z.strictObject({
	workspace_id: segment,
	body: z.strictObject({
		tag_name: z.string().min(1).max(50),
		tag_color: z.string().min(1),
	}),
});
const inboxAddTagsInput = z.strictObject({
	workspace_id: segment,
	element_ref: segment,
	body: z.strictObject({
		tags: z.array(z.string()).min(1),
		platform_id: identifier.describe(
			'Connected account the element belongs to',
		),
		inbox_type: z.enum(['conversation', 'post', 'review']),
	}),
});
const inboxRemoveTagInput = z.strictObject({
	workspace_id: segment,
	element_ref: segment,
	tag_id: segment,
	platform_id: identifier,
	inbox_type: z.enum(['conversation', 'post', 'review']),
});
const aiListImageModelsInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const aiGenerateImageInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z.strictObject({
		prompt: z
			.string()
			.min(1)
			.max(50000)
			.describe(
				"Up to the chosen model's `max_prompt_chars` (see ai.listImageModels); 50000 is the most any model accepts.",
			),
		image_url: z
			.url()
			.nullable()
			.optional()
			.describe(
				'Base image — switches the request to image-to-image. Must be publicly fetchable by the image service; an unreachable URL is `422 IMAGE_INPUT_REJECTED`.',
			),
		image_urls: z
			.array(z.url())
			.min(1)
			.nullable()
			.optional()
			.describe('One or more source images for image-to-image transformation.'),
		model: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Must be one of the models returned by the models endpoint, e.g. `nano-banana-2.1` (the default when omitted), `nano-banana-3`, `gpt-image-2.5-flare`, `gpt-image-2.6-sunburst`, `seedream-v5-pro`. Generation and editing (`image_url`) are both supported by every listed model.',
			),
		use_brand: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Overrides the stored workspace brand-enabled flag for this request. When omitted, the stored flag is honoured. No brand ID is accepted.',
			),
		dimensions: z
			.enum([
				'square',
				'square_hd',
				'portrait',
				'portrait_4_5',
				'landscape',
				'landscape_16_9',
				'story',
				'wide',
			])
			.nullable()
			.optional()
			.describe('Text-to-image output preset.'),
		enhance_prompt: z.boolean().nullable().optional(),
		image_background: z
			.enum(['auto', 'opaque', 'transparent'])
			.nullable()
			.optional()
			.describe(
				'Background of the generated image. Only honored by models that support it: gpt-image-2.5-flare, gpt-image-2.5-sunburst (see `supported_backgrounds` on the models endpoint); ignored by every other model. `transparent` returns a PNG with an alpha channel.',
			),
		resolution: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Output resolution, one of the chosen model's `supported_resolutions` from ai.listImageModels (for example `1K`, `2K`, `4K`, and `8K` on `nano-banana-3`). Omitted: the model's `default_resolution`. A higher resolution can cost more: see `credits_by_resolution`.",
			),
		aspect_ratio: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Output aspect ratio as `width:height` (for example `4:5` or `21:9`), or `auto` on the models whose `accepts_auto_aspect_ratio` is true (the model picks the shape). Takes precedence over `dimensions`.',
			),
		quality: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Output quality, one of the chosen model's `supported_qualities`. Omitted: the model's `default_quality`. See `credits_by_quality` for its cost.",
			),
		output_format: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Output file format, one of the chosen model's `supported_output_formats` (for example `gif` on the GPT Image 2.6 models). See `credits_by_output_format` for its cost.",
			),
	}),
});
const aiListVideoModelsInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const aiEstimateVideoInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	duration_seconds: z.number().optional(),
	model: z
		.string()
		.nullable()
		.optional()
		.describe('Must be one of the models returned by the models endpoint'),
	resolution: z.string().nullable().optional(),
	generation_mode: z
		.enum(['text-to-video', 'image-to-video', 'reference-to-video'])
		.optional(),
	enable_audio: z.boolean().nullable().optional(),
	aspect_ratio: z.string().nullable().optional(),
	enhance_prompt: z.boolean().nullable().optional(),
});
const aiGenerateVideoInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z
		.strictObject({
			prompt: z
				.string()
				.min(1)
				.max(50000)
				.describe(
					"Up to the chosen model's `max_prompt_chars` (see ai.listVideoModels); 50000 is the most any model accepts.",
				),
			image_url: z
				.url()
				.nullable()
				.optional()
				.describe(
					'Switches to image-to-video. Mutually exclusive with reference_image_urls.',
				),
			reference_image_urls: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'Switches to reference-to-video. Mutually exclusive with image_url.',
				),
			model: z
				.string()
				.nullable()
				.optional()
				.describe(
					'A key from ai.listVideoModels. Left out, it is gemini-omni-flash-1.1.',
				),
			duration_seconds: z
				.number()
				.nullable()
				.optional()
				.describe(
					'In seconds, as far as the model allows. Left out, ContentStudio chooses, and with it the price.',
				),
			resolution: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Such as 720p, as far as the model allows. Left out, ContentStudio chooses, and with it the price.',
				),
			aspect_ratio: z.string().nullable().optional(),
			enable_audio: z.boolean().nullable().optional(),
			enhance_prompt: z.boolean().nullable().optional(),
			style: z.string().nullable().optional(),
			use_brand: z
				.boolean()
				.optional()
				.describe(
					"Apply the workspace's brand knowledge. No brand ID accepted — resolved server-side. The default is false.",
				),
		})
		.refine((v) => v.image_url == null || v.reference_image_urls == null, {
			path: ['image_url'],
			message: 'Send image_url or reference_image_urls, not both',
		}),
});
const aiListCarouselTemplatesInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const aiEstimateCarouselInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z.strictObject({
		prompt: z.string().min(1).max(2000).describe('What the carousel is about.'),
		slide_count: z
			.number()
			.int()
			.min(3)
			.max(10)
			.nullable()
			.optional()
			.describe('Omit it and the AI chooses the length, as in AI chat.'),
		size: z
			.enum(['portrait', 'square'])
			.optional()
			.describe(
				'portrait is 4:5 (1080x1350), square is 1:1 (1080x1080). The default is portrait.',
			),
		language: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The language of the slides and caption. Defaults to the request locale.',
			),
		use_brand: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Brand knowledge (voice, logo, handle). Omitted follows the workspace setting; true or false overrides it for this request. The response reports brand_applied.',
			),
		style: z
			.strictObject({
				mode: z
					.enum(['auto', 'template', 'custom'])
					.optional()
					.describe('The default is auto.'),
				template_id: identifier
					.nullable()
					.optional()
					.describe(
						'Required with mode template. An id from ai.listCarouselTemplates.',
					),
				description: z
					.string()
					.max(1000)
					.nullable()
					.optional()
					.describe('With mode custom: the look in plain words.'),
				references: z
					.array(z.string())
					.max(2)
					.nullable()
					.optional()
					.describe(
						'With mode custom: up to 2 images to match, as workspace media IDs or public image URLs.',
					),
				brand_colours: z
					.boolean()
					.optional()
					.describe(
						"false keeps the template's own colours (the logo stays when use_brand is on). The default is true.",
					),
			})
			.nullable()
			.optional()
			.describe(
				'Omit it for mode auto: the AI picks the look and the request never stops to ask. Each mode reads its own fields: template reads template_id, custom reads description and/or references, auto reads neither; any of them sent with another mode is refused with STYLE_FIELDS_CONFLICT. brand_colours works with every mode.',
			),
	}),
});
const aiGenerateCarouselInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: z.strictObject({
		prompt: z.string().min(1).max(2000).describe('What the carousel is about.'),
		slide_count: z
			.number()
			.int()
			.min(3)
			.max(10)
			.nullable()
			.optional()
			.describe('Omit it and the AI chooses the length, as in AI chat.'),
		size: z
			.enum(['portrait', 'square'])
			.optional()
			.describe(
				'portrait is 4:5 (1080x1350), square is 1:1 (1080x1080). The default is portrait.',
			),
		language: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The language of the slides and caption. Defaults to the request locale.',
			),
		use_brand: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Brand knowledge (voice, logo, handle). Omitted follows the workspace setting; true or false overrides it for this request. The response reports brand_applied.',
			),
		style: z
			.strictObject({
				mode: z
					.enum(['auto', 'template', 'custom'])
					.optional()
					.describe('The default is auto.'),
				template_id: identifier
					.nullable()
					.optional()
					.describe(
						'Required with mode template. An id from ai.listCarouselTemplates.',
					),
				description: z
					.string()
					.max(1000)
					.nullable()
					.optional()
					.describe('With mode custom: the look in plain words.'),
				references: z
					.array(z.string())
					.max(2)
					.nullable()
					.optional()
					.describe(
						'With mode custom: up to 2 images to match, as workspace media IDs or public image URLs.',
					),
				brand_colours: z
					.boolean()
					.optional()
					.describe(
						"false keeps the template's own colours (the logo stays when use_brand is on). The default is true.",
					),
			})
			.nullable()
			.optional()
			.describe(
				'Omit it for mode auto: the AI picks the look and the request never stops to ask. Each mode reads its own fields: template reads template_id, custom reads description and/or references, auto reads neither; any of them sent with another mode is refused with STYLE_FIELDS_CONFLICT. brand_colours works with every mode.',
			),
	}),
});
const aiListJobsInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	status: z
		.enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
		.optional(),
	page: z.number().int().optional().describe('The default is 1.'),
	per_page: z.number().int().max(100).optional().describe('The default is 15.'),
});
const aiGetJobInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	job_id: segment.describe('From ai.generateVideo or ai.listJobs.'),
});
const aiCancelJobInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	job_id: segment.describe('From ai.generateVideo or ai.listJobs.'),
});
const brandGetInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
});
const brandUpdateInput = z.strictObject({
	workspace_id: segment.describe('Workspace ID'),
	body: some(
		z.strictObject({
			brand_style: z
				.strictObject({
					logo: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Public `http(s)` URL, or empty/null to clear. A ContentStudio storage URL is accepted only for the current logo or a file in this workspace's media library (e.g. one uploaded with the media endpoints).",
						),
					colors: z.array(inBrandColor).max(6).optional(),
					title_font: z.string().nullable().optional(),
					body_font: z.string().nullable().optional(),
					visual_identity_description: z
						.string()
						.max(10000)
						.nullable()
						.optional(),
				})
				.optional(),
			brand_profile: inBrandProfile
				.optional()
				.describe(
					'The Brand Profile tab: who the business is and how it is positioned. Each list entry is at most 200 characters.',
				),
			brand_voice: inBrandVoice
				.optional()
				.describe(
					'The Brand Voice tab. `tone`, `emotion`, `character` and `language` are free text, as in the product. Values brand analysis most commonly produces — tone: Professional, Confident, Approachable, Helpful, Warm, Authoritative, Enthusiastic, Friendly; emotion: Trust, Empowerment, Confidence, Excitement, Reliability, Inspiration; language: Clear, Straightforward, Conversational, Accessible, Concise, Simple, Technical.',
				),
			brand_enabled: z
				.boolean()
				.optional()
				.describe('Apply the brand to AI generation.'),
		}),
	),
});
const analyticsGetSummaryInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum([
		'facebook',
		'instagram',
		'linkedin',
		'tiktok',
		'youtube',
		'pinterest',
		'twitter',
		'threads',
		'bluesky',
		'gmb',
	]),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetAudienceGrowthInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum([
		'facebook',
		'instagram',
		'linkedin',
		'tiktok',
		'youtube',
		'pinterest',
		'twitter',
		'threads',
		'bluesky',
	]),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetEngagementInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum([
		'facebook',
		'instagram',
		'tiktok',
		'youtube',
		'pinterest',
		'threads',
		'bluesky',
	]),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetImpressionsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram', 'pinterest', 'gmb']),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetPublishingBehaviourInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum([
		'facebook',
		'instagram',
		'linkedin',
		'tiktok',
		'youtube',
		'threads',
		'bluesky',
		'gmb',
	]),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetDemographicsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['instagram', 'linkedin', 'youtube']),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetAudienceLocationInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram']),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	country: z
		.string()
		.optional()
		.describe(
			'Restrict `audience_city` to the cities in one country (ISO 3166-1 alpha-2). Facebook writes the country into each city label, so no derivation is needed. Omit for the global city list. A country with no cities returns an empty list rather than an error. `audience_country` and `available_countries` are unaffected.',
		),
});
const analyticsGetHashtagsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['instagram', 'linkedin', 'threads', 'bluesky']),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsListTopPostsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum([
		'facebook',
		'instagram',
		'linkedin',
		'youtube',
		'tiktok',
		'bluesky',
		'gmb',
	]),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
});
const analyticsGetPostInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram', 'linkedin', 'tiktok', 'gmb']),
	platform_id: identifier.describe('Platform Account ID'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	post_id: identifier.describe('Platform-native identifier of the post.'),
});
const analyticsGetReelsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram']),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetInstagramStoriesInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsListTopTweetsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
	order_by: z
		.enum([
			'total_engagement',
			'post_engagement',
			'like_count',
			'reply_count',
			'quote_count',
			'retweet_count',
			'impression_count',
			'bookmark_count',
			'published_at',
			'tweeted_at',
			'created_at',
			'caption',
			'tweet_text',
		])
		.optional()
		.describe('The default is post_engagement.'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'Sort direction. Anything other than `asc` is treated as `desc`. The default is desc.',
		),
	order_direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			"Sort direction for the endpoint's sort field (`order_by`, or `sort_order` on TikTok). The default is desc.",
		),
	tweet_type: z
		.array(z.string())
		.min(1)
		.optional()
		.describe('Comma-separated tweet types forwarded to upstream verbatim.'),
});
const analyticsGetTweetInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	post_id: identifier.describe('Platform-native identifier of the tweet.'),
});
const analyticsGetPinInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	post_id: identifier.describe("The pin's numeric id."),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsListTopPinsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
	order_by: z
		.enum([
			'impressions',
			'pin_clicks',
			'outbound_clicks',
			'saves',
			'total_engagement',
			'engagement_rate',
			'published_at',
			'created_at',
			'caption',
			'description',
			'title',
			'board',
			'board_name',
		])
		.optional()
		.describe(
			'Sort field for both lists. Anything else falls back to total_engagement. Text columns (caption, board) sort alphabetically. The default is total_engagement.',
		),
	order_direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			"Sort direction for the endpoint's sort field (`order_by`, or `sort_order` on TikTok). The default is desc.",
		),
	media_type: z.array(z.string()).min(1).optional(),
});
const analyticsGetYouTubeVideoInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	post_id: identifier.describe('Platform-native identifier of the video.'),
});
const analyticsGetYouTubeWatchTimeInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetBusinessReviewsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_id: identifier.describe('Platform Account ID'),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const analyticsGetCampaignSummaryInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	body: z.strictObject({
		start_date: day,
		end_date: day,
		campaigns: z.array(z.string()).optional(),
		labels: z.array(z.string()).optional(),
		timezone: z.string().optional().describe('The default is UTC.'),
		facebook_accounts: z.array(z.string()).optional(),
		instagram_accounts: z.array(z.string()).optional(),
		linkedin_accounts: z.array(z.string()).optional(),
		tiktok_accounts: z.array(z.string()).optional(),
		youtube_accounts: z.array(z.string()).optional(),
		pinterest_accounts: z.array(z.string()).optional(),
		twitter_accounts: z
			.array(z.string())
			.optional()
			.describe(
				'X (Twitter) user IDs. X reports impressions but no unique-reach metric.',
			),
	}),
});
const analyticsListCampaignPostsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	body: z.strictObject({
		start_date: day,
		end_date: day,
		campaigns: z.array(z.string()).optional(),
		labels: z.array(z.string()).optional(),
		timezone: z.string().optional().describe('The default is UTC.'),
		facebook_accounts: z.array(z.string()).optional(),
		instagram_accounts: z.array(z.string()).optional(),
		linkedin_accounts: z.array(z.string()).optional(),
		tiktok_accounts: z.array(z.string()).optional(),
		youtube_accounts: z.array(z.string()).optional(),
		pinterest_accounts: z.array(z.string()).optional(),
		twitter_accounts: z
			.array(z.string())
			.optional()
			.describe(
				'X (Twitter) user IDs. Reach is null in the Posts table; it substitutes to impressions for ranking only.',
			),
		platforms: z
			.array(
				z.enum([
					'facebook',
					'instagram',
					'linkedin',
					'tiktok',
					'youtube',
					'pinterest',
					'twitter',
				]),
			)
			.optional()
			.describe(
				'Networks to include. Empty or omitted means every network the account selection enables.',
			),
		search: z
			.string()
			.max(200)
			.optional()
			.describe('Case-insensitive caption match.'),
		sort_by: z
			.enum([
				'engagement',
				'views',
				'impressions',
				'reach',
				'link_clicks',
				'video_views',
				'likes',
				'comments',
				'shares',
				'saves',
				'published_at',
				'caption',
				'post_type',
			])
			.optional()
			.describe('The default is engagement.'),
		sort_order: z
			.enum(['desc', 'asc'])
			.optional()
			.describe('The default is desc.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The default is 10.'),
	}),
});
const adsListAccountsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	channel: z.enum(['google-ads', 'meta-ads']),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
	search: z
		.string()
		.optional()
		.describe("Case-insensitive substring match on the row's name."),
});
const adsGetSummaryInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	channel: z.enum(['google-ads', 'meta-ads']),
	account_id: identifier.describe(
		'The Google Ads customer id, as returned by the ad-accounts endpoint. Both the hyphenated and the bare form are accepted.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
});
const adsListCampaignsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	channel: z.enum(['google-ads', 'meta-ads']),
	account_id: identifier.describe(
		'The Google Ads customer id, as returned by the ad-accounts endpoint. Both the hyphenated and the bare form are accepted.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
	search: z
		.string()
		.optional()
		.describe("Case-insensitive substring match on the row's name."),
	order_by: z
		.string()
		.optional()
		.describe(
			'Metric to sort by. The accepted set is documented per endpoint.',
		),
	order_dir: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('The default is desc.'),
	status: z
		.string()
		.optional()
		.describe(
			'Filter by delivery status. Accepted values vary per account and are returned in each list response under `available_statuses`.',
		),
});
const adsListAdsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	channel: z.enum(['google-ads', 'meta-ads']),
	account_id: identifier.describe(
		'The Google Ads customer id, as returned by the ad-accounts endpoint. Both the hyphenated and the bare form are accepted.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
	search: z
		.string()
		.optional()
		.describe("Case-insensitive substring match on the row's name."),
	order_by: z
		.string()
		.optional()
		.describe(
			'Metric to sort by. The accepted set is documented per endpoint.',
		),
	order_dir: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('The default is desc.'),
	campaign_id: identifier
		.optional()
		.describe('Restrict results to a single campaign.'),
	status: z
		.string()
		.optional()
		.describe(
			'Filter by delivery status. Accepted values vary per account and are returned in each list response under `available_statuses`.',
		),
});
const adsGetPerformanceOverTimeInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	channel: z.enum(['google-ads', 'meta-ads']),
	account_id: identifier.describe(
		'The Google Ads customer id, as returned by the ad-accounts endpoint. Both the hyphenated and the bare form are accepted.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	metrics: z
		.string()
		.optional()
		.describe(
			'Comma-separated metric list. Unknown names are ignored. When omitted, `metric` is used.',
		),
	metric: z
		.enum([
			'spend',
			'impressions',
			'clicks',
			'conversions',
			'conversion_rate',
			'cost_per_conversion',
			'avg_cpc',
			'ctr',
			'cpm',
		])
		.optional()
		.describe(
			'Single metric, used only when `metrics` is absent. The default is spend.',
		),
});
const adsListKeywordsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	account_id: identifier.describe(
		'The Google Ads customer id, as returned by the ad-accounts endpoint. Both the hyphenated and the bare form are accepted.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The default is 15.'),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of records to skip for pagination. The default is 0.'),
	search: z
		.string()
		.optional()
		.describe("Case-insensitive substring match on the row's name."),
	order_by: z
		.string()
		.optional()
		.describe(
			'Metric to sort by. The accepted set is documented per endpoint.',
		),
	order_dir: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('The default is desc.'),
	campaign_id: identifier
		.optional()
		.describe('Restrict results to a single campaign.'),
	ad_group_id: identifier.optional(),
	status: z
		.string()
		.optional()
		.describe(
			'Filter by delivery status. Accepted values vary per account and are returned in each list response under `available_statuses`.',
		),
	match_type: z
		.enum(['EXACT', 'PHRASE', 'BROAD'])
		.optional()
		.describe(
			'Keyword match type. Accepted values are returned in `available_match_types`.',
		),
});
const competitorsSearchInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_type: z.enum(['facebook', 'instagram', 'youtube']),
	search: z
		.string()
		.min(1)
		.describe(
			'A handle, page name, or profile URL. For YouTube also a channel URL, an @handle or a UC channel id; channels with no public videos are left out.',
		),
});
const competitorsListReportsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platforms: z
		.string()
		.optional()
		.describe(
			'Comma-separated platform filter. OMIT IT to get every report in the workspace; an empty value is not a filter matching nothing.',
		),
});
const competitorsGetReportInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	report_id: segment.describe('From competitors.listReports.'),
});
const competitorsCreateReportInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	body: z.strictObject({
		name: z.string().min(1),
		platform_type: z.enum(['facebook', 'instagram', 'youtube']),
		competitors: z
			.array(
				z.strictObject({
					competitor_id: identifier,
					name: z.string(),
					slug: z.string().nullable().optional(),
					image: z.string().nullable().optional(),
				}),
			)
			.min(1)
			.max(5)
			.describe(
				"Each entry needs competitor_id (the page or account id on the platform) and name; take them from competitor-search. To chart the caller's own page alongside the others, include it here as one of the entries - there is no separate own-account field. At most 5 entries.",
			),
	}),
});
const competitorsUpdateReportInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	report_id: segment.describe('From competitors.listReports.'),
	body: z.strictObject({
		name: z.string().min(1),
		platform_type: z.enum(['facebook', 'instagram', 'youtube']),
		competitors: z
			.array(
				z.strictObject({
					competitor_id: identifier,
					name: z.string(),
					slug: z.string().nullable().optional(),
					image: z.string().nullable().optional(),
				}),
			)
			.min(1)
			.max(5)
			.describe(
				'The FULL list the report should have after the update - it replaces what was there. Omitting a competitor removes it; adding one appends it. Send the existing entries back unchanged to keep them. At most 5 entries.',
			),
	}),
});
const competitorsDeleteReportInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	report_id: segment.describe('From competitors.listReports.'),
});
const competitorsCompareInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram', 'youtube']),
	competitor_report_id: identifier.describe(
		'The saved competitor report to read. Returned by the competitor report endpoints.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	sort_order: z
		.string()
		.optional()
		.describe(
			"The name of a result column to sort the competitor rows by, e.g. `followersCount`, `totalEngagement`, `avgEngagementRate`, `totalPosts`. Rows are always sorted descending; this is not a direction, and `asc`/`desc` are rejected. Omit it for the endpoint's default order.",
		),
});
const competitorsGetFollowerGrowthInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram', 'youtube']),
	competitor_report_id: identifier.describe(
		'The saved competitor report to read. Returned by the competitor report endpoints.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	sort_order: z
		.string()
		.optional()
		.describe(
			"The name of a result column to sort the competitor rows by, e.g. `followersCount`, `totalEngagement`, `avgEngagementRate`, `totalPosts`. Rows are always sorted descending; this is not a direction, and `asc`/`desc` are rejected. Omit it for the endpoint's default order.",
		),
});
const competitorsListTopPostsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	network: z.enum(['facebook', 'instagram', 'youtube']),
	competitor_report_id: identifier.describe(
		'The saved competitor report to read. Returned by the competitor report endpoints.',
	),
	start_date: day.describe('Start of the date range (YYYY-MM-DD)'),
	end_date: day.describe('End of the date range (YYYY-MM-DD)'),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone name. The default is UTC.'),
	sort_order: z
		.string()
		.optional()
		.describe(
			'Ignored by this endpoint: the top list is always ordered by engagement, highest first, and the least list lowest first.',
		),
});
const analyticsLinksListInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
});
const analyticsLinksCreateInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	body: z
		.strictObject({
			title: z.string().min(1),
			platform: z.enum([
				'overview',
				'facebook',
				'instagram',
				'linkedin',
				'tiktok',
				'youtube',
				'pinterest',
				'twitter',
				'gmb',
				'meta_ads',
				'google_ads',
			]),
			account_id: identifier.nullable().optional(),
			overview_accounts: z.array(z.string()).nullable().optional(),
			is_date_range_fixed: z.boolean().optional(),
			date_range: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when is_date_range_fixed is true. A fixed link keeps showing the period it was made for.',
				),
			is_account_switching_enabled: z.boolean().optional(),
			is_password_protected: z.boolean(),
			password: z
				.string()
				.min(4)
				.optional()
				.describe('Write-only. Stored hashed, never returned.'),
			expires_at: z
				.string()
				.min(10)
				.nullable()
				.describe(
					'The last day or time the link works, in the future. null means that it never ends.',
				),
		})
		.refine((v) => !v.is_password_protected || v.password !== undefined, {
			path: ['password'],
			message: 'Send the password too',
		}),
});
const analyticsLinksDeleteInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	id: segment,
});
const reportsListInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
});
const reportsListOptionsInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	platform_type: z
		.string()
		.optional()
		.describe(
			'Narrow the sections to one report type. Omit to get the catalogue for every type.',
		),
});
const reportsGetInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	report_id: segment,
});
const reportsCreateInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	body: z.strictObject({
		name: z.string().min(1),
		platform_type: z.string().min(1),
		accounts: z.array(z.string()).optional(),
		sections: z
			.array(z.string())
			.optional()
			.describe(
				'Which sections to include; omit for the full report. Read the valid values from the report-options endpoint - an unknown section is dropped silently.',
			),
		date: z.string().optional(),
		timezone: z.string().optional(),
	}),
});
const reportsDeleteInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	report_id: segment,
});
const reportSchedulesListInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
});
const reportSchedulesGetInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	schedule_id: segment,
});
const reportSchedulesCreateInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	body: z
		.strictObject({
			name: z.string().min(1),
			platform_type: z.string().min(1),
			frequency: z.enum(['daily', 'weekly', 'monthly']),
			day_of_week: z.number().int().min(0).max(6).optional(),
			day_of_month: z.number().int().min(1).max(28).optional(),
			time: z.string().optional(),
			timezone: z.string().optional(),
			accounts: z.array(z.string()).optional(),
			email_list: z.array(email).max(50).optional(),
		})
		.refine(
			(v) =>
				(v.frequency !== 'weekly' || v.day_of_week !== undefined) &&
				(v.frequency !== 'monthly' || v.day_of_month !== undefined),
			{ path: ['frequency'], message: 'Send the day for this frequency' },
		),
});
const reportSchedulesSetActiveInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	schedule_id: segment,
	body: z.strictObject({ active: z.boolean() }),
});
const reportSchedulesRunNowInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	schedule_id: segment,
});
const reportSchedulesDeleteInput = z.strictObject({
	workspace_id: segment.describe('Workspace Id'),
	schedule_id: segment,
});
const webhookEndpointsListEventTypesInput = z.strictObject({
	workspace_id: segment.describe(
		'Any workspace you are a member of. It selects whose API credits the call uses; webhooks themselves belong to you, not to the workspace.',
	),
});
const webhookEndpointsListInput = z.strictObject({
	workspace_id: segment.describe(
		'Any workspace you are a member of. It selects whose API credits the call uses; webhooks themselves belong to you, not to the workspace.',
	),
});
const webhookEndpointsCreateInput = z.strictObject({
	workspace_id: segment.describe(
		'Any workspace you are a member of. It selects whose API credits the call uses; webhooks themselves belong to you, not to the workspace.',
	),
	body: z.strictObject({
		url: z
			.url({ protocol: /^https$/ })
			.max(2048)
			.describe('Must be HTTPS and publicly reachable.'),
		event_types: z
			.array(z.string())
			.min(1)
			.describe('Values from webhookEndpoints.listEventTypes.'),
		name: z.string().max(120).nullable().optional(),
	}),
});
const webhookEndpointsUpdateInput = z.strictObject({
	workspace_id: segment.describe(
		'Any workspace you are a member of. It selects whose API credits the call uses; webhooks themselves belong to you, not to the workspace.',
	),
	webhook_id: segment.describe('Webhook ID'),
	body: some(
		z.strictObject({
			url: z
				.url({ protocol: /^https$/ })
				.max(2048)
				.optional(),
			event_types: z.array(z.string()).min(1).optional(),
			name: z.string().max(120).nullable().optional(),
			status: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe(
					'`disabled` pauses deliveries; `enabled` resumes them, including after ContentStudio disabled the webhook.',
				),
		}),
	),
});
const webhookEndpointsDeleteInput = z.strictObject({
	workspace_id: segment.describe(
		'Any workspace you are a member of. It selects whose API credits the call uses; webhooks themselves belong to you, not to the workspace.',
	),
	webhook_id: segment.describe('Webhook ID'),
});
export const contentstudioEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'workspaces.list': typeof workspacesListInput;
	'workspaces.create': typeof workspacesCreateInput;
	'workspaces.update': typeof workspacesUpdateInput;
	'workspaces.setPublishing': typeof workspacesSetPublishingInput;
	'workspaces.delete': typeof workspacesDeleteInput;
	'workspaces.getSettings': typeof workspacesGetSettingsInput;
	'workspaces.getLimits': typeof workspacesGetLimitsInput;
	'workspaces.pausePosting': typeof workspacesPausePostingInput;
	'workspaces.resumePosting': typeof workspacesResumePostingInput;
	'accounts.list': typeof accountsListInput;
	'accounts.createConnectLink': typeof accountsCreateConnectLinkInput;
	'accounts.disconnect': typeof accountsDisconnectInput;
	'queue.get': typeof queueGetInput;
	'queue.replace': typeof queueReplaceInput;
	'queue.addSlot': typeof queueAddSlotInput;
	'queue.removeSlot': typeof queueRemoveSlotInput;
	'queue.getOptimalTimes': typeof queueGetOptimalTimesInput;
	'posts.list': typeof postsListInput;
	'posts.get': typeof postsGetInput;
	'posts.create': typeof postsCreateInput;
	'posts.createDraft': typeof postsCreateDraftInput;
	'posts.update': typeof postsUpdateInput;
	'posts.delete': typeof postsDeleteInput;
	'posts.review': typeof postsReviewInput;
	'posts.listComments': typeof postsListCommentsInput;
	'posts.addComment': typeof postsAddCommentInput;
	'posts.listFacebookBackgrounds': typeof postsListFacebookBackgroundsInput;
	'labels.list': typeof labelsListInput;
	'labels.create': typeof labelsCreateInput;
	'labels.update': typeof labelsUpdateInput;
	'labels.delete': typeof labelsDeleteInput;
	'campaigns.list': typeof campaignsListInput;
	'campaigns.create': typeof campaignsCreateInput;
	'campaigns.update': typeof campaignsUpdateInput;
	'campaigns.delete': typeof campaignsDeleteInput;
	'categories.list': typeof categoriesListInput;
	'categories.get': typeof categoriesGetInput;
	'categories.create': typeof categoriesCreateInput;
	'categories.update': typeof categoriesUpdateInput;
	'categories.delete': typeof categoriesDeleteInput;
	'categories.listSlots': typeof categoriesListSlotsInput;
	'categories.addSlot': typeof categoriesAddSlotInput;
	'categories.updateSlot': typeof categoriesUpdateSlotInput;
	'categories.deleteSlot': typeof categoriesDeleteSlotInput;
	'media.list': typeof mediaListInput;
	'media.addFromUrl': typeof mediaAddFromUrlInput;
	'media.setArchived': typeof mediaSetArchivedInput;
	'media.move': typeof mediaMoveInput;
	'media.delete': typeof mediaDeleteInput;
	'media.listFolders': typeof mediaListFoldersInput;
	'media.createFolder': typeof mediaCreateFolderInput;
	'media.renameFolder': typeof mediaRenameFolderInput;
	'media.deleteFolder': typeof mediaDeleteFolderInput;
	'approvalWorkflows.list': typeof approvalWorkflowsListInput;
	'approvalWorkflows.get': typeof approvalWorkflowsGetInput;
	'approvalWorkflows.create': typeof approvalWorkflowsCreateInput;
	'approvalWorkflows.update': typeof approvalWorkflowsUpdateInput;
	'approvalWorkflows.setDefault': typeof approvalWorkflowsSetDefaultInput;
	'approvalWorkflows.removeDefault': typeof approvalWorkflowsRemoveDefaultInput;
	'approvalWorkflows.delete': typeof approvalWorkflowsDeleteInput;
	'approvalWorkflows.getJob': typeof approvalWorkflowsGetJobInput;
	'shareLinks.list': typeof shareLinksListInput;
	'shareLinks.get': typeof shareLinksGetInput;
	'shareLinks.reveal': typeof shareLinksRevealInput;
	'shareLinks.create': typeof shareLinksCreateInput;
	'shareLinks.update': typeof shareLinksUpdateInput;
	'shareLinks.delete': typeof shareLinksDeleteInput;
	'shareLinks.sendInvitations': typeof shareLinksSendInvitationsInput;
	'team.list': typeof teamListInput;
	'team.invite': typeof teamInviteInput;
	'team.update': typeof teamUpdateInput;
	'team.getAccounts': typeof teamGetAccountsInput;
	'team.setAccounts': typeof teamSetAccountsInput;
	'team.remove': typeof teamRemoveInput;
	'rssAutomations.list': typeof rssAutomationsListInput;
	'rssAutomations.get': typeof rssAutomationsGetInput;
	'rssAutomations.checkFeed': typeof rssAutomationsCheckFeedInput;
	'rssAutomations.create': typeof rssAutomationsCreateInput;
	'rssAutomations.update': typeof rssAutomationsUpdateInput;
	'rssAutomations.setActive': typeof rssAutomationsSetActiveInput;
	'rssAutomations.pullNow': typeof rssAutomationsPullNowInput;
	'rssAutomations.listPosts': typeof rssAutomationsListPostsInput;
	'rssAutomations.listHistory': typeof rssAutomationsListHistoryInput;
	'rssAutomations.delete': typeof rssAutomationsDeleteInput;
	'evergreenAutomations.list': typeof evergreenAutomationsListInput;
	'evergreenAutomations.get': typeof evergreenAutomationsGetInput;
	'evergreenAutomations.create': typeof evergreenAutomationsCreateInput;
	'evergreenAutomations.addPosts': typeof evergreenAutomationsAddPostsInput;
	'evergreenAutomations.setActive': typeof evergreenAutomationsSetActiveInput;
	'evergreenAutomations.delete': typeof evergreenAutomationsDeleteInput;
	'inbox.search': typeof inboxSearchInput;
	'inbox.getSummary': typeof inboxGetSummaryInput;
	'inbox.updateItems': typeof inboxUpdateItemsInput;
	'inbox.markRead': typeof inboxMarkReadInput;
	'inbox.listMessages': typeof inboxListMessagesInput;
	'inbox.sendMessage': typeof inboxSendMessageInput;
	'inbox.listNotes': typeof inboxListNotesInput;
	'inbox.addNote': typeof inboxAddNoteInput;
	'inbox.listComments': typeof inboxListCommentsInput;
	'inbox.addComment': typeof inboxAddCommentInput;
	'inbox.sendPrivateReply': typeof inboxSendPrivateReplyInput;
	'inbox.hideComment': typeof inboxHideCommentInput;
	'inbox.showComment': typeof inboxShowCommentInput;
	'inbox.deleteComment': typeof inboxDeleteCommentInput;
	'inbox.setReviewReply': typeof inboxSetReviewReplyInput;
	'inbox.deleteReviewReply': typeof inboxDeleteReviewReplyInput;
	'inbox.getContact': typeof inboxGetContactInput;
	'inbox.listTags': typeof inboxListTagsInput;
	'inbox.createTag': typeof inboxCreateTagInput;
	'inbox.addTags': typeof inboxAddTagsInput;
	'inbox.removeTag': typeof inboxRemoveTagInput;
	'ai.listImageModels': typeof aiListImageModelsInput;
	'ai.generateImage': typeof aiGenerateImageInput;
	'ai.listVideoModels': typeof aiListVideoModelsInput;
	'ai.estimateVideo': typeof aiEstimateVideoInput;
	'ai.generateVideo': typeof aiGenerateVideoInput;
	'ai.listCarouselTemplates': typeof aiListCarouselTemplatesInput;
	'ai.estimateCarousel': typeof aiEstimateCarouselInput;
	'ai.generateCarousel': typeof aiGenerateCarouselInput;
	'ai.listJobs': typeof aiListJobsInput;
	'ai.getJob': typeof aiGetJobInput;
	'ai.cancelJob': typeof aiCancelJobInput;
	'brand.get': typeof brandGetInput;
	'brand.update': typeof brandUpdateInput;
	'analytics.getSummary': typeof analyticsGetSummaryInput;
	'analytics.getAudienceGrowth': typeof analyticsGetAudienceGrowthInput;
	'analytics.getEngagement': typeof analyticsGetEngagementInput;
	'analytics.getImpressions': typeof analyticsGetImpressionsInput;
	'analytics.getPublishingBehaviour': typeof analyticsGetPublishingBehaviourInput;
	'analytics.getDemographics': typeof analyticsGetDemographicsInput;
	'analytics.getAudienceLocation': typeof analyticsGetAudienceLocationInput;
	'analytics.getHashtags': typeof analyticsGetHashtagsInput;
	'analytics.listTopPosts': typeof analyticsListTopPostsInput;
	'analytics.getPost': typeof analyticsGetPostInput;
	'analytics.getReels': typeof analyticsGetReelsInput;
	'analytics.getInstagramStories': typeof analyticsGetInstagramStoriesInput;
	'analytics.listTopTweets': typeof analyticsListTopTweetsInput;
	'analytics.getTweet': typeof analyticsGetTweetInput;
	'analytics.getPin': typeof analyticsGetPinInput;
	'analytics.listTopPins': typeof analyticsListTopPinsInput;
	'analytics.getYouTubeVideo': typeof analyticsGetYouTubeVideoInput;
	'analytics.getYouTubeWatchTime': typeof analyticsGetYouTubeWatchTimeInput;
	'analytics.getBusinessReviews': typeof analyticsGetBusinessReviewsInput;
	'analytics.getCampaignSummary': typeof analyticsGetCampaignSummaryInput;
	'analytics.listCampaignPosts': typeof analyticsListCampaignPostsInput;
	'ads.listAccounts': typeof adsListAccountsInput;
	'ads.getSummary': typeof adsGetSummaryInput;
	'ads.listCampaigns': typeof adsListCampaignsInput;
	'ads.listAds': typeof adsListAdsInput;
	'ads.getPerformanceOverTime': typeof adsGetPerformanceOverTimeInput;
	'ads.listKeywords': typeof adsListKeywordsInput;
	'competitors.search': typeof competitorsSearchInput;
	'competitors.listReports': typeof competitorsListReportsInput;
	'competitors.getReport': typeof competitorsGetReportInput;
	'competitors.createReport': typeof competitorsCreateReportInput;
	'competitors.updateReport': typeof competitorsUpdateReportInput;
	'competitors.deleteReport': typeof competitorsDeleteReportInput;
	'competitors.compare': typeof competitorsCompareInput;
	'competitors.getFollowerGrowth': typeof competitorsGetFollowerGrowthInput;
	'competitors.listTopPosts': typeof competitorsListTopPostsInput;
	'analyticsLinks.list': typeof analyticsLinksListInput;
	'analyticsLinks.create': typeof analyticsLinksCreateInput;
	'analyticsLinks.delete': typeof analyticsLinksDeleteInput;
	'reports.list': typeof reportsListInput;
	'reports.listOptions': typeof reportsListOptionsInput;
	'reports.get': typeof reportsGetInput;
	'reports.create': typeof reportsCreateInput;
	'reports.delete': typeof reportsDeleteInput;
	'reportSchedules.list': typeof reportSchedulesListInput;
	'reportSchedules.get': typeof reportSchedulesGetInput;
	'reportSchedules.create': typeof reportSchedulesCreateInput;
	'reportSchedules.setActive': typeof reportSchedulesSetActiveInput;
	'reportSchedules.runNow': typeof reportSchedulesRunNowInput;
	'reportSchedules.delete': typeof reportSchedulesDeleteInput;
	'webhookEndpoints.listEventTypes': typeof webhookEndpointsListEventTypesInput;
	'webhookEndpoints.list': typeof webhookEndpointsListInput;
	'webhookEndpoints.create': typeof webhookEndpointsCreateInput;
	'webhookEndpoints.update': typeof webhookEndpointsUpdateInput;
	'webhookEndpoints.delete': typeof webhookEndpointsDeleteInput;
} = {
	'account.get': accountGetInput,
	'workspaces.list': workspacesListInput,
	'workspaces.create': workspacesCreateInput,
	'workspaces.update': workspacesUpdateInput,
	'workspaces.setPublishing': workspacesSetPublishingInput,
	'workspaces.delete': workspacesDeleteInput,
	'workspaces.getSettings': workspacesGetSettingsInput,
	'workspaces.getLimits': workspacesGetLimitsInput,
	'workspaces.pausePosting': workspacesPausePostingInput,
	'workspaces.resumePosting': workspacesResumePostingInput,
	'accounts.list': accountsListInput,
	'accounts.createConnectLink': accountsCreateConnectLinkInput,
	'accounts.disconnect': accountsDisconnectInput,
	'queue.get': queueGetInput,
	'queue.replace': queueReplaceInput,
	'queue.addSlot': queueAddSlotInput,
	'queue.removeSlot': queueRemoveSlotInput,
	'queue.getOptimalTimes': queueGetOptimalTimesInput,
	'posts.list': postsListInput,
	'posts.get': postsGetInput,
	'posts.create': postsCreateInput,
	'posts.createDraft': postsCreateDraftInput,
	'posts.update': postsUpdateInput,
	'posts.delete': postsDeleteInput,
	'posts.review': postsReviewInput,
	'posts.listComments': postsListCommentsInput,
	'posts.addComment': postsAddCommentInput,
	'posts.listFacebookBackgrounds': postsListFacebookBackgroundsInput,
	'labels.list': labelsListInput,
	'labels.create': labelsCreateInput,
	'labels.update': labelsUpdateInput,
	'labels.delete': labelsDeleteInput,
	'campaigns.list': campaignsListInput,
	'campaigns.create': campaignsCreateInput,
	'campaigns.update': campaignsUpdateInput,
	'campaigns.delete': campaignsDeleteInput,
	'categories.list': categoriesListInput,
	'categories.get': categoriesGetInput,
	'categories.create': categoriesCreateInput,
	'categories.update': categoriesUpdateInput,
	'categories.delete': categoriesDeleteInput,
	'categories.listSlots': categoriesListSlotsInput,
	'categories.addSlot': categoriesAddSlotInput,
	'categories.updateSlot': categoriesUpdateSlotInput,
	'categories.deleteSlot': categoriesDeleteSlotInput,
	'media.list': mediaListInput,
	'media.addFromUrl': mediaAddFromUrlInput,
	'media.setArchived': mediaSetArchivedInput,
	'media.move': mediaMoveInput,
	'media.delete': mediaDeleteInput,
	'media.listFolders': mediaListFoldersInput,
	'media.createFolder': mediaCreateFolderInput,
	'media.renameFolder': mediaRenameFolderInput,
	'media.deleteFolder': mediaDeleteFolderInput,
	'approvalWorkflows.list': approvalWorkflowsListInput,
	'approvalWorkflows.get': approvalWorkflowsGetInput,
	'approvalWorkflows.create': approvalWorkflowsCreateInput,
	'approvalWorkflows.update': approvalWorkflowsUpdateInput,
	'approvalWorkflows.setDefault': approvalWorkflowsSetDefaultInput,
	'approvalWorkflows.removeDefault': approvalWorkflowsRemoveDefaultInput,
	'approvalWorkflows.delete': approvalWorkflowsDeleteInput,
	'approvalWorkflows.getJob': approvalWorkflowsGetJobInput,
	'shareLinks.list': shareLinksListInput,
	'shareLinks.get': shareLinksGetInput,
	'shareLinks.reveal': shareLinksRevealInput,
	'shareLinks.create': shareLinksCreateInput,
	'shareLinks.update': shareLinksUpdateInput,
	'shareLinks.delete': shareLinksDeleteInput,
	'shareLinks.sendInvitations': shareLinksSendInvitationsInput,
	'team.list': teamListInput,
	'team.invite': teamInviteInput,
	'team.update': teamUpdateInput,
	'team.getAccounts': teamGetAccountsInput,
	'team.setAccounts': teamSetAccountsInput,
	'team.remove': teamRemoveInput,
	'rssAutomations.list': rssAutomationsListInput,
	'rssAutomations.get': rssAutomationsGetInput,
	'rssAutomations.checkFeed': rssAutomationsCheckFeedInput,
	'rssAutomations.create': rssAutomationsCreateInput,
	'rssAutomations.update': rssAutomationsUpdateInput,
	'rssAutomations.setActive': rssAutomationsSetActiveInput,
	'rssAutomations.pullNow': rssAutomationsPullNowInput,
	'rssAutomations.listPosts': rssAutomationsListPostsInput,
	'rssAutomations.listHistory': rssAutomationsListHistoryInput,
	'rssAutomations.delete': rssAutomationsDeleteInput,
	'evergreenAutomations.list': evergreenAutomationsListInput,
	'evergreenAutomations.get': evergreenAutomationsGetInput,
	'evergreenAutomations.create': evergreenAutomationsCreateInput,
	'evergreenAutomations.addPosts': evergreenAutomationsAddPostsInput,
	'evergreenAutomations.setActive': evergreenAutomationsSetActiveInput,
	'evergreenAutomations.delete': evergreenAutomationsDeleteInput,
	'inbox.search': inboxSearchInput,
	'inbox.getSummary': inboxGetSummaryInput,
	'inbox.updateItems': inboxUpdateItemsInput,
	'inbox.markRead': inboxMarkReadInput,
	'inbox.listMessages': inboxListMessagesInput,
	'inbox.sendMessage': inboxSendMessageInput,
	'inbox.listNotes': inboxListNotesInput,
	'inbox.addNote': inboxAddNoteInput,
	'inbox.listComments': inboxListCommentsInput,
	'inbox.addComment': inboxAddCommentInput,
	'inbox.sendPrivateReply': inboxSendPrivateReplyInput,
	'inbox.hideComment': inboxHideCommentInput,
	'inbox.showComment': inboxShowCommentInput,
	'inbox.deleteComment': inboxDeleteCommentInput,
	'inbox.setReviewReply': inboxSetReviewReplyInput,
	'inbox.deleteReviewReply': inboxDeleteReviewReplyInput,
	'inbox.getContact': inboxGetContactInput,
	'inbox.listTags': inboxListTagsInput,
	'inbox.createTag': inboxCreateTagInput,
	'inbox.addTags': inboxAddTagsInput,
	'inbox.removeTag': inboxRemoveTagInput,
	'ai.listImageModels': aiListImageModelsInput,
	'ai.generateImage': aiGenerateImageInput,
	'ai.listVideoModels': aiListVideoModelsInput,
	'ai.estimateVideo': aiEstimateVideoInput,
	'ai.generateVideo': aiGenerateVideoInput,
	'ai.listCarouselTemplates': aiListCarouselTemplatesInput,
	'ai.estimateCarousel': aiEstimateCarouselInput,
	'ai.generateCarousel': aiGenerateCarouselInput,
	'ai.listJobs': aiListJobsInput,
	'ai.getJob': aiGetJobInput,
	'ai.cancelJob': aiCancelJobInput,
	'brand.get': brandGetInput,
	'brand.update': brandUpdateInput,
	'analytics.getSummary': analyticsGetSummaryInput,
	'analytics.getAudienceGrowth': analyticsGetAudienceGrowthInput,
	'analytics.getEngagement': analyticsGetEngagementInput,
	'analytics.getImpressions': analyticsGetImpressionsInput,
	'analytics.getPublishingBehaviour': analyticsGetPublishingBehaviourInput,
	'analytics.getDemographics': analyticsGetDemographicsInput,
	'analytics.getAudienceLocation': analyticsGetAudienceLocationInput,
	'analytics.getHashtags': analyticsGetHashtagsInput,
	'analytics.listTopPosts': analyticsListTopPostsInput,
	'analytics.getPost': analyticsGetPostInput,
	'analytics.getReels': analyticsGetReelsInput,
	'analytics.getInstagramStories': analyticsGetInstagramStoriesInput,
	'analytics.listTopTweets': analyticsListTopTweetsInput,
	'analytics.getTweet': analyticsGetTweetInput,
	'analytics.getPin': analyticsGetPinInput,
	'analytics.listTopPins': analyticsListTopPinsInput,
	'analytics.getYouTubeVideo': analyticsGetYouTubeVideoInput,
	'analytics.getYouTubeWatchTime': analyticsGetYouTubeWatchTimeInput,
	'analytics.getBusinessReviews': analyticsGetBusinessReviewsInput,
	'analytics.getCampaignSummary': analyticsGetCampaignSummaryInput,
	'analytics.listCampaignPosts': analyticsListCampaignPostsInput,
	'ads.listAccounts': adsListAccountsInput,
	'ads.getSummary': adsGetSummaryInput,
	'ads.listCampaigns': adsListCampaignsInput,
	'ads.listAds': adsListAdsInput,
	'ads.getPerformanceOverTime': adsGetPerformanceOverTimeInput,
	'ads.listKeywords': adsListKeywordsInput,
	'competitors.search': competitorsSearchInput,
	'competitors.listReports': competitorsListReportsInput,
	'competitors.getReport': competitorsGetReportInput,
	'competitors.createReport': competitorsCreateReportInput,
	'competitors.updateReport': competitorsUpdateReportInput,
	'competitors.deleteReport': competitorsDeleteReportInput,
	'competitors.compare': competitorsCompareInput,
	'competitors.getFollowerGrowth': competitorsGetFollowerGrowthInput,
	'competitors.listTopPosts': competitorsListTopPostsInput,
	'analyticsLinks.list': analyticsLinksListInput,
	'analyticsLinks.create': analyticsLinksCreateInput,
	'analyticsLinks.delete': analyticsLinksDeleteInput,
	'reports.list': reportsListInput,
	'reports.listOptions': reportsListOptionsInput,
	'reports.get': reportsGetInput,
	'reports.create': reportsCreateInput,
	'reports.delete': reportsDeleteInput,
	'reportSchedules.list': reportSchedulesListInput,
	'reportSchedules.get': reportSchedulesGetInput,
	'reportSchedules.create': reportSchedulesCreateInput,
	'reportSchedules.setActive': reportSchedulesSetActiveInput,
	'reportSchedules.runNow': reportSchedulesRunNowInput,
	'reportSchedules.delete': reportSchedulesDeleteInput,
	'webhookEndpoints.listEventTypes': webhookEndpointsListEventTypesInput,
	'webhookEndpoints.list': webhookEndpointsListInput,
	'webhookEndpoints.create': webhookEndpointsCreateInput,
	'webhookEndpoints.update': webhookEndpointsUpdateInput,
	'webhookEndpoints.delete': webhookEndpointsDeleteInput,
};
const accountGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			full_name: z.string().nullish(),
			username: z.string().nullish(),
			email: z.string().nullish(),
			phone_no: z.string().nullish(),
			image: z.string().nullish(),
			state: z.string().nullish(),
			date_format: z.string().nullish(),
			time_format: z.string().nullish(),
			created_at: z.string().nullish(),
			authenticated_at: z.string().nullish(),
		})
		.nullish(),
});
const workspacesListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				slug: z.string().nullish(),
				timezone: z.string().nullish(),
				logo: z.string().nullish(),
				created_at: z.string().nullish(),
				company_name: z.string().nullish(),
				company_logo: z.string().nullish(),
				policy: z
					.looseObject({
						can_edit: z.boolean().nullish(),
						can_remove: z.boolean().nullish(),
					})
					.nullish(),
				on_hold: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const workspacesCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
const workspacesUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	timezone_change: z
		.looseObject({
			from: z.string().nullish(),
			to: z.string().nullish(),
			scheduled_posts_affected: numeric.nullish(),
			notice: z.string().nullish(),
		})
		.nullish(),
});
const workspacesSetPublishingOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	timezone_change: z
		.looseObject({
			from: z.string().nullish(),
			to: z.string().nullish(),
			scheduled_posts_affected: numeric.nullish(),
			notice: z.string().nullish(),
		})
		.nullish(),
});
const workspacesDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const workspacesGetSettingsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			logo: z.string().nullish(),
			timezone: z.string().nullish(),
			first_day: z
				.looseObject({ day: z.string().nullish(), key: numeric.nullish() })
				.nullish(),
			note: z.string().nullish(),
			instagram_posting_method: z.string().nullish(),
			company_name: z.string().nullish(),
			company_logo: z.string().nullish(),
			posting: z
				.looseObject({
					paused: z.boolean().nullish(),
					paused_posts_count: numeric.nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					changed_by: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const workspacesGetLimitsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			plan: z
				.looseObject({
					slug: z.string().nullish(),
					name: z.string().nullish(),
					is_annually: z.boolean().nullish(),
					billing_cycle: z.string().nullish(),
				})
				.nullish(),
			limits: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						label: z.string().nullish(),
						used: numeric.nullish(),
						limit: numeric.nullish(),
						remaining: numeric.nullish(),
						scope: z.string().nullish(),
						is_unlimited: z.boolean().nullish(),
						is_on_plan: z.boolean().nullish(),
						unit: z.string().nullish(),
						period: z.string().nullish(),
						resets_at: z.string().nullish(),
						note: z.string().nullish(),
					}),
				)
				.nullish(),
			usage_reset: z
				.looseObject({
					last_reset_at: z.string().nullish(),
					next_reset_at: z.string().nullish(),
					note: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const workspacesPausePostingOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			paused: z.boolean().nullish(),
			paused_posts_count: numeric.nullish(),
			paused_at: z.string().nullish(),
			automations_locked: numeric.nullish(),
		})
		.nullish(),
});
const workspacesResumePostingOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			paused: z.boolean().nullish(),
			time_type: z.string().nullish(),
			posts_released: numeric.nullish(),
			posts_restored: numeric.nullish(),
			posts_left_as_draft: numeric.nullish(),
			resumed_at: z.string().nullish(),
			automations_unlocked: z.boolean().nullish(),
		})
		.nullish(),
});
const accountsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				platform: z.string().nullish(),
				account_name: z.string().nullish(),
				profile_picture: z.string().nullish(),
				status: z.string().nullish(),
				connected_at: z.string().nullish(),
				expires_at: z.string().nullish(),
				subscription_type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const accountsCreateConnectLinkOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			authorization_url: z.string().nullish(),
			session_id: reference.nullish(),
			platform: z.string().nullish(),
			process: z.string().nullish(),
			account_name: z.string().nullish(),
			expires_at: z.string().nullish(),
			next_steps: z.array(z.string()).nullish(),
			security: z
				.looseObject({
					expires_in_minutes: numeric.nullish(),
					single_use: z.boolean().nullish(),
					warning: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const accountsDisconnectOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const queueGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			account_id: reference.nullish(),
			platform: z.string().nullish(),
			timezone: z.string().nullish(),
			days: z
				.looseObject({
					sunday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					monday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					tuesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					wednesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					thursday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					friday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					saturday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			queued_posts_count: numeric.nullish(),
		})
		.nullish(),
});
const queueReplaceOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			account_id: reference.nullish(),
			platform: z.string().nullish(),
			timezone: z.string().nullish(),
			days: z
				.looseObject({
					sunday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					monday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					tuesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					wednesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					thursday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					friday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					saturday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			queued_posts_count: numeric.nullish(),
		})
		.nullish(),
});
const queueAddSlotOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			account_id: reference.nullish(),
			platform: z.string().nullish(),
			timezone: z.string().nullish(),
			days: z
				.looseObject({
					sunday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					monday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					tuesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					wednesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					thursday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					friday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					saturday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			queued_posts_count: numeric.nullish(),
		})
		.nullish(),
});
const queueRemoveSlotOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			account_id: reference.nullish(),
			platform: z.string().nullish(),
			timezone: z.string().nullish(),
			days: z
				.looseObject({
					sunday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					monday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					tuesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					wednesday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					thursday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					friday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
					saturday: z
						.looseObject({
							enabled: z.boolean().nullish(),
							times: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			queued_posts_count: numeric.nullish(),
		})
		.nullish(),
});
const queueGetOptimalTimesOutput = z.looseObject({
	status: z.boolean().nullish(),
	meta: z
		.looseObject({
			generated_at: z.string().nullish(),
			timezone: z.string().nullish(),
			warnings: z.array(z.string()).nullish(),
			missing_entities: z.array(z.string()).nullish(),
			ai_fallback_entities: z.array(z.string()).nullish(),
		})
		.nullish(),
	global: z
		.looseObject({
			top_recommendations: z
				.array(
					z.looseObject({
						rank: numeric.nullish(),
						day: z.string().nullish(),
						date: z.string().nullish(),
						time: z.string().nullish(),
						score: numeric.nullish(),
						platform_breakdown: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			heatmap_matrix: z.json().nullish(),
			dates_key: z.array(z.string()).nullish(),
		})
		.nullish(),
	individual: z.record(z.string(), z.json()).nullish(),
});
const postsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				workspace_id: reference.nullish(),
				status: z.string().nullish(),
				post_url: z.string().nullish(),
				post_type: z.string().nullish(),
				post_video_title: z.string().nullish(),
				instagram_options: z
					.looseObject({
						collaborators: z.array(z.string()).nullish(),
						is_ai_generated: z.boolean().nullish(),
					})
					.nullish(),
				common: z
					.looseObject({
						content: z
							.looseObject({
								text: z.string().nullish(),
								media: z
									.looseObject({
										images: z
											.array(
												z.looseObject({
													url: z.string().nullish(),
													alt_text: z.string().nullish(),
												}),
											)
											.nullish(),
										video: z
											.looseObject({
												url: z.string().nullish(),
												thumbnail: z.string().nullish(),
												duration: z.string().nullish(),
											})
											.nullish(),
										videos: z
											.array(
												z.looseObject({
													url: z.string().nullish(),
													thumbnail: z.string().nullish(),
													duration: z.string().nullish(),
												}),
											)
											.nullish(),
										items: z
											.array(
												z.looseObject({
													type: z.string().nullish(),
													url: z.string().nullish(),
													alt_text: z.string().nullish(),
													thumbnail: z.string().nullish(),
													duration: z.string().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				platform_overrides: z.json().nullish(),
				accounts: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							platform: z.string().nullish(),
							name: z.string().nullish(),
							username: z.string().nullish(),
							posting_status: z.string().nullish(),
							post_link: z.string().nullish(),
							error_message: z.string().nullish(),
							deleted: z.boolean().nullish(),
							deleted_message: z.string().nullish(),
							posted_id: reference.nullish(),
						}),
					)
					.nullish(),
				scheduling: z
					.looseObject({
						publish_type: z.string().nullish(),
						execute_time: z.string().nullish(),
						repeat: z
							.looseObject({
								is_parent: z.boolean().nullish(),
								is_child: z.boolean().nullish(),
								parent_id: reference.nullish(),
								type: z.string().nullish(),
								times: numeric.nullish(),
								gap: numeric.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				created_by: z.string().nullish(),
				content_category_id: reference.nullish(),
				hide_client: z.boolean().nullish(),
				labels: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							color: z.string().nullish(),
						}),
					)
					.nullish(),
				campaign: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
					})
					.nullish(),
				first_comment: z
					.looseObject({
						message: z.string().nullish(),
						accounts: z.array(z.string()).nullish(),
					})
					.nullish(),
				gmb_options: z
					.looseObject({
						topic_type: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						title: z.string().nullish(),
						action_type: z.string().nullish(),
						cta_link: z.string().nullish(),
					})
					.nullish(),
				youtube_options: z
					.looseObject({
						title: z.string().nullish(),
						privacy_status: z.string().nullish(),
						category: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						license: z.string().nullish(),
						made_for_kids: z.boolean().nullish(),
						is_ai_generated: z.boolean().nullish(),
					})
					.nullish(),
				tiktok_options: z
					.looseObject({
						privacy_level: z.string().nullish(),
						disable_comment: z.boolean().nullish(),
						disable_duet: z.boolean().nullish(),
						disable_stitch: z.boolean().nullish(),
						auto_add_music: z.boolean().nullish(),
						brand_content_toggle: z.boolean().nullish(),
						is_aigc: z.boolean().nullish(),
					})
					.nullish(),
				pinterest_options: z
					.looseObject({
						title: z.string().nullish(),
						link: z.string().nullish(),
					})
					.nullish(),
				twitter_options: z
					.looseObject({
						has_threaded_tweets: z.boolean().nullish(),
						threaded_tweets: z
							.array(
								z.looseObject({
									message: z.string().nullish(),
									media: z.array(z.string()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				threads_options: z
					.looseObject({
						has_multi_threads: z.boolean().nullish(),
						is_ai_generated: z.boolean().nullish(),
						multi_threads: z
							.array(
								z.looseObject({
									message: z.string().nullish(),
									media: z.array(z.string()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				facebook_options: z
					.looseObject({
						facebook_background_id: reference.nullish(),
						is_ai_generated: z.boolean().nullish(),
						carousel: z
							.looseObject({
								is_carousel_post: z.boolean().nullish(),
								cards: z
									.array(
										z.looseObject({
											image: z.string().nullish(),
											title: z.string().nullish(),
											description: z.string().nullish(),
											link: z.string().nullish(),
										}),
									)
									.nullish(),
								accounts: z.array(z.string()).nullish(),
								call_to_action: z.string().nullish(),
								end_card: z.boolean().nullish(),
								end_card_url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				linkedin_options: z
					.looseObject({
						title: z.string().nullish(),
						is_carousel: z.boolean().nullish(),
						accounts: z.array(z.string()).nullish(),
						post_type: z.string().nullish(),
						poll: z
							.looseObject({
								question: z.string().nullish(),
								options: z.array(z.string()).nullish(),
								duration: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				approval: z
					.looseObject({
						status: z.string().nullish(),
						approve_option: z.string().nullish(),
						notes: z.string().nullish(),
						approvers: z
							.array(
								z.looseObject({
									user_id: reference.nullish(),
									name: z.string().nullish(),
									email: z.string().nullish(),
									is_external: z.boolean().nullish(),
									status: z.string().nullish(),
									last_action_time: z.string().nullish(),
									last_action_note: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				approval_workflow: z
					.looseObject({
						workflow_id: reference.nullish(),
						workflow_name: z.string().nullish(),
						status: z.string().nullish(),
						current_level: numeric.nullish(),
						total_levels: numeric.nullish(),
						notes: z.string().nullish(),
						submitted_at: z.string().nullish(),
						levels: z
							.array(
								z.looseObject({
									level_number: numeric.nullish(),
									title: z.string().nullish(),
									rule: z.string().nullish(),
									members: z
										.array(
											z.looseObject({
												user_id: reference.nullish(),
												status: z.string().nullish(),
												actioned_at: z.string().nullish(),
												comment: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				external_actions: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							email: z.string().nullish(),
							action: z.string().nullish(),
						}),
					)
					.nullish(),
				external_comments: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							email: z.string().nullish(),
							comment: z.string().nullish(),
							reaction: z.array(z.record(z.string(), z.json())).nullish(),
							is_resolved: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const postsGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			workspace_id: reference.nullish(),
			status: z.string().nullish(),
			post_url: z.string().nullish(),
			post_type: z.string().nullish(),
			post_video_title: z.string().nullish(),
			instagram_options: z
				.looseObject({
					collaborators: z.array(z.string()).nullish(),
					is_ai_generated: z.boolean().nullish(),
				})
				.nullish(),
			common: z
				.looseObject({
					content: z
						.looseObject({
							text: z.string().nullish(),
							media: z
								.looseObject({
									images: z
										.array(
											z.looseObject({
												url: z.string().nullish(),
												alt_text: z.string().nullish(),
											}),
										)
										.nullish(),
									video: z
										.looseObject({
											url: z.string().nullish(),
											thumbnail: z.string().nullish(),
											duration: z.string().nullish(),
										})
										.nullish(),
									videos: z
										.array(
											z.looseObject({
												url: z.string().nullish(),
												thumbnail: z.string().nullish(),
												duration: z.string().nullish(),
											}),
										)
										.nullish(),
									items: z
										.array(
											z.looseObject({
												type: z.string().nullish(),
												url: z.string().nullish(),
												alt_text: z.string().nullish(),
												thumbnail: z.string().nullish(),
												duration: z.string().nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			platform_overrides: z.json().nullish(),
			accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						platform: z.string().nullish(),
						name: z.string().nullish(),
						username: z.string().nullish(),
						posting_status: z.string().nullish(),
						post_link: z.string().nullish(),
						error_message: z.string().nullish(),
						deleted: z.boolean().nullish(),
						deleted_message: z.string().nullish(),
						posted_id: reference.nullish(),
					}),
				)
				.nullish(),
			scheduling: z
				.looseObject({
					publish_type: z.string().nullish(),
					execute_time: z.string().nullish(),
					repeat: z
						.looseObject({
							is_parent: z.boolean().nullish(),
							is_child: z.boolean().nullish(),
							parent_id: reference.nullish(),
							type: z.string().nullish(),
							times: numeric.nullish(),
							gap: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			content_category_id: reference.nullish(),
			hide_client: z.boolean().nullish(),
			labels: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
					}),
				)
				.nullish(),
			campaign: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				})
				.nullish(),
			first_comment: z
				.looseObject({
					message: z.string().nullish(),
					accounts: z.array(z.string()).nullish(),
				})
				.nullish(),
			gmb_options: z
				.looseObject({
					topic_type: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					title: z.string().nullish(),
					action_type: z.string().nullish(),
					cta_link: z.string().nullish(),
				})
				.nullish(),
			youtube_options: z
				.looseObject({
					title: z.string().nullish(),
					privacy_status: z.string().nullish(),
					category: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					license: z.string().nullish(),
					made_for_kids: z.boolean().nullish(),
					is_ai_generated: z.boolean().nullish(),
				})
				.nullish(),
			tiktok_options: z
				.looseObject({
					privacy_level: z.string().nullish(),
					disable_comment: z.boolean().nullish(),
					disable_duet: z.boolean().nullish(),
					disable_stitch: z.boolean().nullish(),
					auto_add_music: z.boolean().nullish(),
					brand_content_toggle: z.boolean().nullish(),
					is_aigc: z.boolean().nullish(),
				})
				.nullish(),
			pinterest_options: z
				.looseObject({
					title: z.string().nullish(),
					link: z.string().nullish(),
				})
				.nullish(),
			twitter_options: z
				.looseObject({
					has_threaded_tweets: z.boolean().nullish(),
					threaded_tweets: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								media: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			threads_options: z
				.looseObject({
					has_multi_threads: z.boolean().nullish(),
					is_ai_generated: z.boolean().nullish(),
					multi_threads: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								media: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			facebook_options: z
				.looseObject({
					facebook_background_id: reference.nullish(),
					is_ai_generated: z.boolean().nullish(),
					carousel: z
						.looseObject({
							is_carousel_post: z.boolean().nullish(),
							cards: z
								.array(
									z.looseObject({
										image: z.string().nullish(),
										title: z.string().nullish(),
										description: z.string().nullish(),
										link: z.string().nullish(),
									}),
								)
								.nullish(),
							accounts: z.array(z.string()).nullish(),
							call_to_action: z.string().nullish(),
							end_card: z.boolean().nullish(),
							end_card_url: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			linkedin_options: z
				.looseObject({
					title: z.string().nullish(),
					is_carousel: z.boolean().nullish(),
					accounts: z.array(z.string()).nullish(),
					post_type: z.string().nullish(),
					poll: z
						.looseObject({
							question: z.string().nullish(),
							options: z.array(z.string()).nullish(),
							duration: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			approval: z
				.looseObject({
					status: z.string().nullish(),
					approve_option: z.string().nullish(),
					notes: z.string().nullish(),
					approvers: z
						.array(
							z.looseObject({
								user_id: reference.nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								is_external: z.boolean().nullish(),
								status: z.string().nullish(),
								last_action_time: z.string().nullish(),
								last_action_note: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			approval_workflow: z
				.looseObject({
					workflow_id: reference.nullish(),
					workflow_name: z.string().nullish(),
					status: z.string().nullish(),
					current_level: numeric.nullish(),
					total_levels: numeric.nullish(),
					notes: z.string().nullish(),
					submitted_at: z.string().nullish(),
					levels: z
						.array(
							z.looseObject({
								level_number: numeric.nullish(),
								title: z.string().nullish(),
								rule: z.string().nullish(),
								members: z
									.array(
										z.looseObject({
											user_id: reference.nullish(),
											status: z.string().nullish(),
											actioned_at: z.string().nullish(),
											comment: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			external_actions: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						action: z.string().nullish(),
					}),
				)
				.nullish(),
			external_comments: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						comment: z.string().nullish(),
						reaction: z.array(z.record(z.string(), z.json())).nullish(),
						is_resolved: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const postsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			post_url: z.string().nullish(),
			warning: z.string().nullish(),
			plan_ids: z.array(reference).nullish(),
			accounts_without_slot: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						platform: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const postsCreateDraftOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			post_url: z.string().nullish(),
			warning: z.string().nullish(),
			plan_ids: z.array(reference).nullish(),
			accounts_without_slot: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						platform: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const postsUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			post_url: z.string().nullish(),
			warning: z.string().nullish(),
			plan_ids: z.array(reference).nullish(),
			accounts_without_slot: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						platform: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const postsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const postsReviewOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const postsListCommentsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				comment: z.string().nullish(),
				is_note: z.boolean().nullish(),
				mentioned_users: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							_id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				author: z
					.looseObject({
						id: reference.nullish(),
						_id: reference.nullish(),
						name: z.string().nullish(),
						profile_picture: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const postsAddCommentOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			comment: z.string().nullish(),
			is_note: z.boolean().nullish(),
			mentioned_users: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						_id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			author: z
				.looseObject({
					id: reference.nullish(),
					_id: reference.nullish(),
					name: z.string().nullish(),
					profile_picture: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const postsListFacebookBackgroundsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				background_color: z.string().nullish(),
				color: z.string().nullish(),
				description: z.string().nullish(),
				category: z.string().nullish(),
			}),
		)
		.nullish(),
});
const labelsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			}),
		)
		.nullish(),
});
const labelsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		})
		.nullish(),
});
const labelsUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		})
		.nullish(),
});
const labelsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const campaignsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			}),
		)
		.nullish(),
});
const campaignsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		})
		.nullish(),
});
const campaignsUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		})
		.nullish(),
});
const campaignsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const categoriesListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
				state: z.string().nullish(),
				accounts: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							_id: reference.nullish(),
							platform: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				slots_count: numeric.nullish(),
				posts_count: numeric.nullish(),
				color_code: z.string().nullish(),
			}),
		)
		.nullish(),
});
const categoriesGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			color_code: z.string().nullish(),
			state: z.string().nullish(),
			category_state: z.string().nullish(),
			slots_count: numeric.nullish(),
			posts_count: numeric.nullish(),
			accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						_id: reference.nullish(),
						platform: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			slots: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						_id: reference.nullish(),
						category_id: reference.nullish(),
						day: z.string().nullish(),
						weekday_sorting: numeric.nullish(),
						hour: numeric.nullish(),
						minute: numeric.nullish(),
						period: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const categoriesCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			color_code: z.string().nullish(),
			state: z.string().nullish(),
			category_state: z.string().nullish(),
			slots_count: numeric.nullish(),
			posts_count: numeric.nullish(),
			accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						_id: reference.nullish(),
						platform: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const categoriesUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			color_code: z.string().nullish(),
			state: z.string().nullish(),
			category_state: z.string().nullish(),
			slots_count: numeric.nullish(),
			posts_count: numeric.nullish(),
			accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						_id: reference.nullish(),
						platform: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const categoriesDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.array(z.json()).nullish(),
});
const categoriesListSlotsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				category_id: reference.nullish(),
				day: z.string().nullish(),
				weekday_sorting: numeric.nullish(),
				hour: numeric.nullish(),
				minute: numeric.nullish(),
				period: z.string().nullish(),
			}),
		)
		.nullish(),
});
const categoriesAddSlotOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			category_id: reference.nullish(),
			day: z.string().nullish(),
			weekday_sorting: numeric.nullish(),
			hour: numeric.nullish(),
			minute: numeric.nullish(),
			period: z.string().nullish(),
		})
		.nullish(),
});
const categoriesUpdateSlotOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			category_id: reference.nullish(),
			day: z.string().nullish(),
			weekday_sorting: numeric.nullish(),
			hour: numeric.nullish(),
			minute: numeric.nullish(),
			period: z.string().nullish(),
		})
		.nullish(),
});
const categoriesDeleteSlotOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.array(z.json()).nullish(),
});
const mediaListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				mime_type: z.string().nullish(),
				extension: z.string().nullish(),
				size: numeric.nullish(),
				type: z.string().nullish(),
				folder_id: reference.nullish(),
				is_processing: z.boolean().nullish(),
				is_ai_generated: z.boolean().nullish(),
				created_at: z.string().nullish(),
				dimensions: z
					.looseObject({ width: numeric.nullish(), height: numeric.nullish() })
					.nullish(),
				duration: z.string().nullish(),
				duration_seconds: numeric.nullish(),
			}),
		)
		.nullish(),
});
const mediaAddFromUrlOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			mime_type: z.string().nullish(),
			extension: z.string().nullish(),
			size: numeric.nullish(),
			type: z.string().nullish(),
			folder_id: reference.nullish(),
			is_processing: z.boolean().nullish(),
			is_ai_generated: z.boolean().nullish(),
			created_at: z.string().nullish(),
			dimensions: z
				.looseObject({ width: numeric.nullish(), height: numeric.nullish() })
				.nullish(),
			duration: z.string().nullish(),
			duration_seconds: numeric.nullish(),
		})
		.nullish(),
});
const mediaSetArchivedOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const mediaMoveOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	moved: numeric.nullish(),
	skipped: numeric.nullish(),
});
const mediaDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	affected_scheduled_posts: z.array(z.string()).nullish(),
});
const mediaListFoldersOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	folders: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				folder_name: z.string().nullish(),
				workspace_id: reference.nullish(),
				root_folder_id: reference.nullish(),
				is_root: z.boolean().nullish(),
				is_global: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const mediaCreateFolderOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const mediaRenameFolderOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const mediaDeleteFolderOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	deleted_media_count: numeric.nullish(),
	deleted_subfolder_count: numeric.nullish(),
});
const approvalWorkflowsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				is_draft: z.boolean().nullish(),
				is_default: z.boolean().nullish(),
				levels: z
					.array(
						z.looseObject({
							level_number: numeric.nullish(),
							title: z.string().nullish(),
							rule: z.string().nullish(),
							members: z
								.array(z.looseObject({ user_id: reference.nullish() }))
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const approvalWorkflowsGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			is_draft: z.boolean().nullish(),
			is_default: z.boolean().nullish(),
			levels: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						title: z.string().nullish(),
						rule: z.string().nullish(),
						members: z
							.array(z.looseObject({ user_id: reference.nullish() }))
							.nullish(),
					}),
				)
				.nullish(),
			in_flight_posts_count: numeric.nullish(),
			in_flight_level_breakdown: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						count: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const approvalWorkflowsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			is_draft: z.boolean().nullish(),
			is_default: z.boolean().nullish(),
			levels: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						title: z.string().nullish(),
						rule: z.string().nullish(),
						members: z
							.array(z.looseObject({ user_id: reference.nullish() }))
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const approvalWorkflowsUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			is_draft: z.boolean().nullish(),
			is_default: z.boolean().nullish(),
			levels: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						title: z.string().nullish(),
						rule: z.string().nullish(),
						members: z
							.array(z.looseObject({ user_id: reference.nullish() }))
							.nullish(),
					}),
				)
				.nullish(),
			in_flight_posts_count: numeric.nullish(),
			in_flight_level_breakdown: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						count: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const approvalWorkflowsSetDefaultOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			is_draft: z.boolean().nullish(),
			is_default: z.boolean().nullish(),
			levels: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						title: z.string().nullish(),
						rule: z.string().nullish(),
						members: z
							.array(z.looseObject({ user_id: reference.nullish() }))
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const approvalWorkflowsRemoveDefaultOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			is_draft: z.boolean().nullish(),
			is_default: z.boolean().nullish(),
			levels: z
				.array(
					z.looseObject({
						level_number: numeric.nullish(),
						title: z.string().nullish(),
						rule: z.string().nullish(),
						members: z
							.array(z.looseObject({ user_id: reference.nullish() }))
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const approvalWorkflowsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.looseObject({ was_default: z.boolean().nullish() }).nullish(),
});
const approvalWorkflowsGetJobOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			total_count: numeric.nullish(),
			processed_count: numeric.nullish(),
			failed_count: numeric.nullish(),
			failures: z.array(z.record(z.string(), z.json())).nullish(),
			started_at: z.string().nullish(),
			completed_at: z.string().nullish(),
		})
		.nullish(),
});
const shareLinksListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				name: z.string().nullish(),
				link_id: reference.nullish(),
				url: z.string().nullish(),
				scope: z.string().nullish(),
				view: z.string().nullish(),
				is_password_protected: z.boolean().nullish(),
				is_disabled: z.boolean().nullish(),
				show_notes: z.boolean().nullish(),
				is_single_post: z.boolean().nullish(),
				allow_external_comments: z.boolean().nullish(),
				allow_external_approval_actions: z.boolean().nullish(),
				approval_flow: z.boolean().nullish(),
				approval_emails: z.array(z.string()).nullish(),
				approval_option: z.string().nullish(),
				approval_status: z.string().nullish(),
				outstanding_invitations_count: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const shareLinksGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			link_id: reference.nullish(),
			url: z.string().nullish(),
			scope: z.string().nullish(),
			view: z.string().nullish(),
			is_password_protected: z.boolean().nullish(),
			is_disabled: z.boolean().nullish(),
			show_notes: z.boolean().nullish(),
			is_single_post: z.boolean().nullish(),
			allow_external_comments: z.boolean().nullish(),
			allow_external_approval_actions: z.boolean().nullish(),
			approval_flow: z.boolean().nullish(),
			approval_emails: z.array(z.string()).nullish(),
			approval_option: z.string().nullish(),
			approval_status: z.string().nullish(),
			outstanding_invitations_count: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const shareLinksRevealOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			link_id: reference.nullish(),
			url: z.string().nullish(),
			scope: z.string().nullish(),
			view: z.string().nullish(),
			is_password_protected: z.boolean().nullish(),
			is_disabled: z.boolean().nullish(),
			show_notes: z.boolean().nullish(),
			is_single_post: z.boolean().nullish(),
			allow_external_comments: z.boolean().nullish(),
			allow_external_approval_actions: z.boolean().nullish(),
			approval_flow: z.boolean().nullish(),
			approval_emails: z.array(z.string()).nullish(),
			approval_option: z.string().nullish(),
			approval_status: z.string().nullish(),
			outstanding_invitations_count: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const shareLinksCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			link_id: reference.nullish(),
			url: z.string().nullish(),
			scope: z.string().nullish(),
			view: z.string().nullish(),
			is_password_protected: z.boolean().nullish(),
			is_disabled: z.boolean().nullish(),
			show_notes: z.boolean().nullish(),
			is_single_post: z.boolean().nullish(),
			allow_external_comments: z.boolean().nullish(),
			allow_external_approval_actions: z.boolean().nullish(),
			approval_flow: z.boolean().nullish(),
			approval_emails: z.array(z.string()).nullish(),
			approval_option: z.string().nullish(),
			approval_status: z.string().nullish(),
			outstanding_invitations_count: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const shareLinksUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			_id: reference.nullish(),
			name: z.string().nullish(),
			link_id: reference.nullish(),
			url: z.string().nullish(),
			scope: z.string().nullish(),
			view: z.string().nullish(),
			is_password_protected: z.boolean().nullish(),
			is_disabled: z.boolean().nullish(),
			show_notes: z.boolean().nullish(),
			is_single_post: z.boolean().nullish(),
			allow_external_comments: z.boolean().nullish(),
			allow_external_approval_actions: z.boolean().nullish(),
			approval_flow: z.boolean().nullish(),
			approval_emails: z.array(z.string()).nullish(),
			approval_option: z.string().nullish(),
			approval_status: z.string().nullish(),
			outstanding_invitations_count: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const shareLinksDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({ outstanding_invitations_count: numeric.nullish() })
		.nullish(),
});
const shareLinksSendInvitationsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.looseObject({ recipients: numeric.nullish() }).nullish(),
});
const teamListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				_id: reference.nullish(),
				member_id: reference.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				profile_picture: z.string().nullish(),
				role: z.string().nullish(),
				membership: z.string().nullish(),
			}),
		)
		.nullish(),
});
const teamInviteOutput = undocumented.nullable();
const teamUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const teamGetAccountsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			member_id: reference.nullish(),
			user_id: reference.nullish(),
			role: z.string().nullish(),
			has_access_to_all_accounts: z.boolean().nullish(),
			accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						platform: z.string().nullish(),
						name: z.string().nullish(),
						profile_picture: z.string().nullish(),
						type: z.string().nullish(),
						permission_key: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const teamSetAccountsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			member_id: reference.nullish(),
			user_id: reference.nullish(),
			role: z.string().nullish(),
			has_access_to_all_accounts: z.boolean().nullish(),
			accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						platform: z.string().nullish(),
						name: z.string().nullish(),
						profile_picture: z.string().nullish(),
						type: z.string().nullish(),
						permission_key: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const teamRemoveOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const rssAutomationsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	automations: z.record(z.string(), z.json()).nullish(),
});
const rssAutomationsGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
const rssAutomationsCheckFeedOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const rssAutomationsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
const rssAutomationsUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
const rssAutomationsSetActiveOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	queued_posts_retained: numeric.nullish(),
});
const rssAutomationsPullNowOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const rssAutomationsListPostsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.array(z.record(z.string(), z.json())).nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
});
const rssAutomationsListHistoryOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.array(z.record(z.string(), z.json())).nullish(),
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total: numeric.nullish(),
	last_page: numeric.nullish(),
});
const rssAutomationsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	queued_posts_removed: numeric.nullish(),
});
const evergreenAutomationsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	automations: z.record(z.string(), z.json()).nullish(),
});
const evergreenAutomationsGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
const evergreenAutomationsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
const evergreenAutomationsAddPostsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({ added: numeric.nullish(), posts_count: numeric.nullish() })
		.nullish(),
});
const evergreenAutomationsSetActiveOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const evergreenAutomationsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});
const inboxSearchOutput = z.looseObject({
	status: z.boolean().nullish(),
	elements: z.array(z.record(z.string(), z.json())).nullish(),
	total_count: numeric.nullish(),
	current_page: numeric.nullish(),
	last_page: numeric.nullish(),
	limit: numeric.nullish(),
});
const inboxGetSummaryOutput = z.looseObject({
	status: z.boolean().nullish(),
	element_counts: z.record(z.string(), z.json()).nullish(),
});
const inboxUpdateItemsOutput = undocumented.nullable();
const inboxMarkReadOutput = undocumented.nullable();
const inboxListMessagesOutput = z.looseObject({
	status: z.boolean().nullish(),
	messages: z.array(z.record(z.string(), z.json())).nullish(),
	total_messages: numeric.nullish(),
	page: numeric.nullish(),
	page_count: numeric.nullish(),
});
const inboxSendMessageOutput = z.looseObject({
	status: z.boolean().nullish(),
	sent_message: z
		.looseObject({
			resource_type: z.string().nullish(),
			external_id: reference.nullish(),
			id_status: z.string().nullish(),
		})
		.nullish(),
});
const inboxListNotesOutput = undocumented;
const inboxAddNoteOutput = undocumented.nullable();
const inboxListCommentsOutput = z.looseObject({
	status: z.boolean().nullish(),
	comments: z.array(z.record(z.string(), z.json())).nullish(),
	total_comment_count: numeric.nullish(),
	total_threads: numeric.nullish(),
});
const inboxAddCommentOutput = z.looseObject({
	status: z.boolean().nullish(),
	sent_comment: z.record(z.string(), z.json()).nullish(),
});
const inboxSendPrivateReplyOutput = z.looseObject({
	status: z.boolean().nullish(),
	sent_comment: z.record(z.string(), z.json()).nullish(),
});
const inboxHideCommentOutput = undocumented.nullable();
const inboxShowCommentOutput = undocumented.nullable();
const inboxDeleteCommentOutput = undocumented.nullable();
const inboxSetReviewReplyOutput = undocumented.nullable();
const inboxDeleteReviewReplyOutput = undocumented.nullable();
const inboxGetContactOutput = z.looseObject({
	status: z.boolean().nullish(),
	contact: z.record(z.string(), z.json()).nullish(),
});
const inboxListTagsOutput = z.looseObject({
	status: z.boolean().nullish(),
	tags: z.array(z.record(z.string(), z.json())).nullish(),
	total: numeric.nullish(),
});
const inboxCreateTagOutput = undocumented.nullable();
const inboxAddTagsOutput = undocumented.nullable();
const inboxRemoveTagOutput = undocumented.nullable();
const aiListImageModelsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			models: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						supported_dimensions: z.array(z.string()).nullish(),
						supported_resolutions: z.array(z.string()).nullish(),
						supported_qualities: z.array(z.string()).nullish(),
						default_dimension: z.string().nullish(),
						supported_backgrounds: z.array(z.string()).nullish(),
						credits_per_image: numeric.nullish(),
						max_input_images: numeric.nullish(),
						max_prompt_chars: numeric.nullish(),
						supported_output_formats: z.array(z.string()).nullish(),
						accepts_auto_aspect_ratio: z.boolean().nullish(),
						credits_by_resolution: z.record(z.string(), numeric).nullish(),
						credits_by_quality: z.record(z.string(), numeric).nullish(),
						credits_by_output_format: z.record(z.string(), numeric).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const aiGenerateImageOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			media_id: reference.nullish(),
			url: z.string().nullish(),
			width: numeric.nullish(),
			height: numeric.nullish(),
			mime_type: z.string().nullish(),
			model_used: z.string().nullish(),
			resolution_used: z.string().nullish(),
			aspect_ratio_used: z.string().nullish(),
			brand_applied: z.boolean().nullish(),
			credits: z
				.looseObject({
					consumed: numeric.nullish(),
					available: numeric.nullish(),
				})
				.nullish(),
			persist_error: z.string().nullish(),
		})
		.nullish(),
});
const aiListVideoModelsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	models: z
		.array(
			z.looseObject({
				key: z.string().nullish(),
				modes: z.array(z.string()).nullish(),
				supported_resolutions: z.array(z.string()).nullish(),
				duration: z
					.looseObject({
						min_seconds: numeric.nullish(),
						max_seconds: numeric.nullish(),
					})
					.nullish(),
				supported_durations: z.array(numeric).nullish(),
				supported_ratios: z.array(z.string()).nullish(),
				supports_audio: z.boolean().nullish(),
				default_duration: numeric.nullish(),
				default_resolution: z.string().nullish(),
				default_aspect_ratio: z.string().nullish(),
				max_prompt_chars: numeric.nullish(),
			}),
		)
		.nullish(),
});
const aiEstimateVideoOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			credits: numeric.nullish(),
			estimated_seconds: numeric.nullish(),
		})
		.nullish(),
});
const aiGenerateVideoOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			job_id: reference.nullish(),
			status_url: z.string().nullish(),
			status: z.string().nullish(),
			estimated_credits: numeric.nullish(),
			estimated_seconds: numeric.nullish(),
		})
		.nullish(),
});
const aiListCarouselTemplatesOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			templates: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						best_for: z.string().nullish(),
						sizes: z.array(z.string()).nullish(),
						preview_url: z.string().nullish(),
						preview_html_url: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const aiEstimateCarouselOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			credits: z
				.looseObject({ min: numeric.nullish(), max: numeric.nullish() })
				.nullish(),
			route_known: z.boolean().nullish(),
		})
		.nullish(),
});
const aiGenerateCarouselOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			carousel_id: reference.nullish(),
			slides: z
				.array(
					z.looseObject({
						position: numeric.nullish(),
						slot: numeric.nullish(),
						media_id: reference.nullish(),
						url: z.string().nullish(),
						width: numeric.nullish(),
						height: numeric.nullish(),
					}),
				)
				.nullish(),
			caption: z.string().nullish(),
			style: z.record(z.string(), z.json()).nullish(),
			slide_count: numeric.nullish(),
			aspect_ratio: z.string().nullish(),
			failed_slots: z.array(numeric).nullish(),
			notes: z.string().nullish(),
			credits: numeric.nullish(),
			brand_applied: z.boolean().nullish(),
		})
		.nullish(),
});
const aiListJobsOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.array(z.record(z.string(), z.json())).nullish(),
	pagination: z
		.looseObject({
			current_page: numeric.nullish(),
			per_page: numeric.nullish(),
			total: numeric.nullish(),
			last_page: numeric.nullish(),
		})
		.nullish(),
});
const aiGetJobOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			job_id: reference.nullish(),
			status: z.string().nullish(),
			stage: z.string().nullish(),
			message: z.string().nullish(),
			result: z.record(z.string(), z.json()).nullish(),
			estimated_credits: numeric.nullish(),
			credits: numeric.nullish(),
			brand_applied: z.boolean().nullish(),
			error_code: z.string().nullish(),
			error_message: z.string().nullish(),
			error_details: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
});
const aiCancelJobOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({ job_id: reference.nullish(), status: z.string().nullish() })
		.nullish(),
});
const brandGetOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			schema_version: numeric.nullish(),
			is_set_up: z.boolean().nullish(),
			brand_enabled: z.boolean().nullish(),
			brand_style: z
				.looseObject({
					logo: z.string().nullish(),
					colors: z
						.array(
							z.looseObject({
								hex: z.string().nullish(),
								role: z.string().nullish(),
							}),
						)
						.nullish(),
					title_font: z.string().nullish(),
					body_font: z.string().nullish(),
					visual_identity_description: z.string().nullish(),
				})
				.nullish(),
			brand_profile: z
				.looseObject({
					business_name: z.string().nullish(),
					core_identity: z.string().nullish(),
					market_positioning: z.string().nullish(),
					competitors: z.array(z.string()).nullish(),
					competitive_advantages: z.array(z.string()).nullish(),
					primary_customer_segments: z.array(z.string()).nullish(),
					primary_value_drivers: z.array(z.string()).nullish(),
				})
				.nullish(),
			brand_voice: z
				.looseObject({
					purpose: z.string().nullish(),
					audience: z.string().nullish(),
					tone: z.array(z.string()).nullish(),
					emotion: z.array(z.string()).nullish(),
					character: z.array(z.string()).nullish(),
					language: z.array(z.string()).nullish(),
					voice_description: z.string().nullish(),
				})
				.nullish(),
			brand_topics: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			source_materials: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						url: z.string().nullish(),
						status: z.string().nullish(),
						last_synced_at: z.string().nullish(),
						added_at: z.string().nullish(),
					}),
				)
				.nullish(),
			brand_assets: z.array(z.record(z.string(), z.json())).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const brandUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			schema_version: numeric.nullish(),
			is_set_up: z.boolean().nullish(),
			brand_enabled: z.boolean().nullish(),
			brand_style: z
				.looseObject({
					logo: z.string().nullish(),
					colors: z
						.array(
							z.looseObject({
								hex: z.string().nullish(),
								role: z.string().nullish(),
							}),
						)
						.nullish(),
					title_font: z.string().nullish(),
					body_font: z.string().nullish(),
					visual_identity_description: z.string().nullish(),
				})
				.nullish(),
			brand_profile: z
				.looseObject({
					business_name: z.string().nullish(),
					core_identity: z.string().nullish(),
					market_positioning: z.string().nullish(),
					competitors: z.array(z.string()).nullish(),
					competitive_advantages: z.array(z.string()).nullish(),
					primary_customer_segments: z.array(z.string()).nullish(),
					primary_value_drivers: z.array(z.string()).nullish(),
				})
				.nullish(),
			brand_voice: z
				.looseObject({
					purpose: z.string().nullish(),
					audience: z.string().nullish(),
					tone: z.array(z.string()).nullish(),
					emotion: z.array(z.string()).nullish(),
					character: z.array(z.string()).nullish(),
					language: z.array(z.string()).nullish(),
					voice_description: z.string().nullish(),
				})
				.nullish(),
			brand_topics: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			source_materials: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						url: z.string().nullish(),
						status: z.string().nullish(),
						last_synced_at: z.string().nullish(),
						added_at: z.string().nullish(),
					}),
				)
				.nullish(),
			brand_assets: z.array(z.record(z.string(), z.json())).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const analyticsGetSummaryOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		summary: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
				difference: z.record(z.string(), z.json()).nullish(),
				percentage: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		summary: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
				difference: z.record(z.string(), z.json()).nullish(),
				percentage: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		capabilities: z.record(z.string(), z.json()).nullish(),
	}),
]);
const analyticsGetAudienceGrowthOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		audience_growth: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					fan_count: numeric.nullish(),
					page_fans_daily: numeric.nullish(),
					page_fans_by_like: numeric.nullish(),
					page_fans_by_unlike: numeric.nullish(),
					page_impressions: numeric.nullish(),
					page_engagements: numeric.nullish(),
				}),
			)
			.nullish(),
		audience_growth_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		audience_growth: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					followers: numeric.nullish(),
					followers_daily: numeric.nullish(),
				}),
			)
			.nullish(),
		audience_growth_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		audience_growth: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					organic_follower_count: numeric.nullish(),
					organic_followers_daily: numeric.nullish(),
					paid_follower_count: numeric.nullish(),
					paid_followers_daily: numeric.nullish(),
					total_follower_count: numeric.nullish(),
					total_followers_daily: numeric.nullish(),
				}),
			)
			.nullish(),
		audience_growth_rollup: z
			.looseObject({
				current: z
					.looseObject({
						organic_follower_count: numeric.nullish(),
						paid_follower_count: numeric.nullish(),
						total_follower_count: numeric.nullish(),
						avg_follower_count: numeric.nullish(),
					})
					.nullish(),
				previous: z
					.looseObject({
						organic_follower_count: numeric.nullish(),
						paid_follower_count: numeric.nullish(),
						total_follower_count: numeric.nullish(),
						avg_follower_count: numeric.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		follower_trend: z
			.array(
				z.looseObject({
					platform_id: reference.nullish(),
					display_name: z.string().nullish(),
					logo: z.string().nullish(),
					followers_count: z.array(numeric).nullish(),
					views_per_day: z.array(numeric).nullish(),
					followers_count_diff: z.array(numeric).nullish(),
					views_per_day_diff: z.array(numeric).nullish(),
					day_bucket: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		subscriber_trend: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					subscribers_gained_daily: numeric.nullish(),
					subscribers_total: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		aggregation_level: z.string().nullish(),
		follower_trend: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					followers_daily: numeric.nullish(),
					followers_gained: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		platform_id: reference.nullish(),
		name: z.string().nullish(),
		username: z.string().nullish(),
		follower_trend: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					follower_count: numeric.nullish(),
					follower_count_daily: numeric.nullish(),
					following_count: numeric.nullish(),
					following_count_daily: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		audience_growth: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					followers_count: numeric.nullish(),
					followers_daily: numeric.nullish(),
					profile_views: numeric.nullish(),
					tracked: z.boolean().nullish(),
				}),
			)
			.nullish(),
		audience_growth_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		audience_growth: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					followers_count: numeric.nullish(),
					followers_daily: numeric.nullish(),
					following_count: numeric.nullish(),
					tracked: z.boolean().nullish(),
				}),
			)
			.nullish(),
		audience_growth_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		capabilities: z.record(z.string(), z.json()).nullish(),
	}),
]);
const analyticsGetEngagementOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		engagement: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					page_engagements: numeric.nullish(),
				}),
			)
			.nullish(),
		engagement_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		engagements: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					engagement: numeric.nullish(),
					comments: numeric.nullish(),
					reactions: numeric.nullish(),
					post_count: numeric.nullish(),
				}),
			)
			.nullish(),
		engagements_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		engagement_trend: z
			.array(
				z.looseObject({
					tiktok_id: reference.nullish(),
					page_name: z.string().nullish(),
					logo: z.string().nullish(),
					total_video_likes: z.array(numeric).nullish(),
					total_video_comments: z.array(numeric).nullish(),
					total_video_shares: z.array(numeric).nullish(),
					daily_video_likes: z.array(numeric).nullish(),
					daily_video_comments: z.array(numeric).nullish(),
					daily_video_shares: z.array(numeric).nullish(),
					total_engagement: z.array(numeric).nullish(),
					daily_engagement: z.array(numeric).nullish(),
					days_bucket: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		engagement_trend: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					like_daily: numeric.nullish(),
					like_total: numeric.nullish(),
					dislike_daily: numeric.nullish(),
					dislike_total: numeric.nullish(),
					share_daily: numeric.nullish(),
					share_total: numeric.nullish(),
					comment_daily: numeric.nullish(),
					comment_total: numeric.nullish(),
					engagement_daily: numeric.nullish(),
					engagement_total: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		aggregation_level: z.string().nullish(),
		engagement_trend: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					saves_daily: numeric.nullish(),
					saves_total: numeric.nullish(),
					outbound_clicks_daily: numeric.nullish(),
					outbound_clicks_total: numeric.nullish(),
					pin_clicks_daily: numeric.nullish(),
					pin_clicks_total: numeric.nullish(),
					engagement_daily: numeric.nullish(),
					engagement_total: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		engagement: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					likes: numeric.nullish(),
					replies: numeric.nullish(),
					reposts: numeric.nullish(),
					quotes: numeric.nullish(),
					total_posts: numeric.nullish(),
					engagement: numeric.nullish(),
					engagement_rate: numeric.nullish(),
				}),
			)
			.nullish(),
		engagement_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		engagement: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					likes: numeric.nullish(),
					reposts: numeric.nullish(),
					replies: numeric.nullish(),
					quotes: numeric.nullish(),
					total_posts: numeric.nullish(),
					engagement: numeric.nullish(),
					engagement_rate: numeric.nullish(),
				}),
			)
			.nullish(),
		engagement_rollup: z.record(z.string(), z.json()).nullish(),
		capabilities: z.record(z.string(), z.json()).nullish(),
	}),
]);
const analyticsGetImpressionsOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		impressions: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					page_impressions: numeric.nullish(),
				}),
			)
			.nullish(),
		impressions_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		impressions: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					impressions: numeric.nullish(),
				}),
			)
			.nullish(),
		impressions_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		aggregation_level: z.string().nullish(),
		impressions_trend: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					impressions_daily: numeric.nullish(),
					impressions_total: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		impressions: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					desktop_maps: numeric.nullish(),
					desktop_search: numeric.nullish(),
					mobile_maps: numeric.nullish(),
					mobile_search: numeric.nullish(),
					total_impressions: numeric.nullish(),
				}),
			)
			.nullish(),
		impressions_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
]);
const analyticsGetPublishingBehaviourOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					reactions_engagement: numeric.nullish(),
					comments_engagement: numeric.nullish(),
					shares_engagement: numeric.nullish(),
					paid_impressions: numeric.nullish(),
					organic_impressions: numeric.nullish(),
					viral_impressions: numeric.nullish(),
					paid_reach: numeric.nullish(),
					organic_reach: numeric.nullish(),
					viral_reach: numeric.nullish(),
					post_count: numeric.nullish(),
				}),
			)
			.nullish(),
		publishing_behaviour_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		publishing_behaviour_breakdown: z
			.looseObject({
				current: z.array(z.record(z.string(), z.json())).nullish(),
				previous: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					likes: numeric.nullish(),
					comments: numeric.nullish(),
					saved: numeric.nullish(),
					shares: numeric.nullish(),
					engagement: numeric.nullish(),
					reach: numeric.nullish(),
					impressions: numeric.nullish(),
					views: numeric.nullish(),
					total_posts: numeric.nullish(),
					collab_posts: numeric.nullish(),
				}),
			)
			.nullish(),
		publishing_behaviour_rollup: z
			.looseObject({
				current: z.array(z.record(z.string(), z.json())).nullish(),
				previous: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					likes: numeric.nullish(),
					comments: numeric.nullish(),
					shares: numeric.nullish(),
					clicks: numeric.nullish(),
					engagement_rate: numeric.nullish(),
					impressions: numeric.nullish(),
					total_posts: numeric.nullish(),
					engagement: numeric.nullish(),
					reach: numeric.nullish(),
				}),
			)
			.nullish(),
		publishing_behaviour_rollup: z
			.looseObject({
				current: z
					.array(
						z.looseObject({
							media_type: z.string().nullish(),
							total_posts: numeric.nullish(),
							likes: numeric.nullish(),
							comments: numeric.nullish(),
							shares: numeric.nullish(),
							clicks: numeric.nullish(),
							engagements: numeric.nullish(),
							impressions: numeric.nullish(),
							reach: numeric.nullish(),
						}),
					)
					.nullish(),
				previous: z
					.array(
						z.looseObject({
							media_type: z.string().nullish(),
							total_posts: numeric.nullish(),
							likes: numeric.nullish(),
							comments: numeric.nullish(),
							shares: numeric.nullish(),
							clicks: numeric.nullish(),
							engagements: numeric.nullish(),
							impressions: numeric.nullish(),
							reach: numeric.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z
			.array(
				z.looseObject({
					tiktok_id: reference.nullish(),
					page_name: z.string().nullish(),
					logo: z.string().nullish(),
					days_bucket: z.array(z.string()).nullish(),
					sum_view_count: z.array(numeric).nullish(),
					sum_like_count: z.array(numeric).nullish(),
					sum_comments_count: z.array(numeric).nullish(),
					sum_share_count: z.array(numeric).nullish(),
					sum_engagement_count: z.array(numeric).nullish(),
					avg_engagement_rate: z.array(numeric).nullish(),
					post_count: z.array(numeric).nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour_breakdown: z
			.looseObject({
				current: z.array(z.record(z.string(), z.json())).nullish(),
				previous: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z.array(z.record(z.string(), z.json())).nullish(),
		publishing_behaviour_rollup: z
			.looseObject({
				current: z
					.array(
						z.looseObject({
							media_type: z.string().nullish(),
							total_posts: numeric.nullish(),
							likes: numeric.nullish(),
							replies: numeric.nullish(),
							reposts: numeric.nullish(),
							quotes: numeric.nullish(),
							total_engagement: numeric.nullish(),
							engagement_rate: numeric.nullish(),
						}),
					)
					.nullish(),
				previous: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z.array(z.record(z.string(), z.json())).nullish(),
		publishing_behaviour_rollup: z
			.looseObject({
				current: z.array(z.record(z.string(), z.json())).nullish(),
				previous: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
		capabilities: z.record(z.string(), z.json()).nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		publishing_behaviour: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					post_count: numeric.nullish(),
				}),
			)
			.nullish(),
		topic_types: z
			.array(
				z.looseObject({ name: z.string().nullish(), count: numeric.nullish() }),
			)
			.nullish(),
	}),
]);
const analyticsGetDemographicsOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		audience_age: z.record(z.string(), z.json()).nullish(),
		audience_gender: z.record(z.string(), z.json()).nullish(),
		max_audience_age: z
			.looseObject({
				gender: z.string().nullish(),
				age: z.string().nullish(),
				value: numeric.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		follower_demographics: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		age_gender: z
			.array(
				z.looseObject({
					age_group: z.string().nullish(),
					gender: z.string().nullish(),
					perc_value: numeric.nullish(),
				}),
			)
			.nullish(),
		device_type: z
			.looseObject({
				views: z.array(z.record(z.string(), z.json())).nullish(),
				watch_time: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
		subscribers: z
			.looseObject({
				gained: numeric.nullish(),
				lost: numeric.nullish(),
				net: numeric.nullish(),
			})
			.nullish(),
	}),
]);
const analyticsGetAudienceLocationOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		audience_country: z.record(z.string(), z.json()).nullish(),
		audience_city: z.record(z.string(), z.json()).nullish(),
		available_countries: z.array(z.string()).nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		audience_city: z
			.array(
				z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
			)
			.nullish(),
		audience_country: z
			.array(
				z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
			)
			.nullish(),
		available_countries: z.array(z.string()).nullish(),
	}),
]);
const analyticsGetHashtagsOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		top_hashtags: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					engagement: numeric.nullish(),
					likes: numeric.nullish(),
					comments: numeric.nullish(),
					saved: numeric.nullish(),
					shares: numeric.nullish(),
					posts: numeric.nullish(),
				}),
			)
			.nullish(),
		top_hashtags_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		top_hashtags: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					engagements: numeric.nullish(),
					likes: numeric.nullish(),
					comments: numeric.nullish(),
					shares: numeric.nullish(),
					posts: numeric.nullish(),
				}),
			)
			.nullish(),
		top_hashtags_rollup: z
			.looseObject({
				current: z
					.looseObject({
						total_hashtags: numeric.nullish(),
						total_times_used: numeric.nullish(),
						total_likes: numeric.nullish(),
						total_comments: numeric.nullish(),
						total_shares: numeric.nullish(),
						post_engagement: numeric.nullish(),
						total_impressions: numeric.nullish(),
						total_reach: numeric.nullish(),
					})
					.nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		kind: z.string().nullish(),
		top_hashtags: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					engagements: numeric.nullish(),
					likes: numeric.nullish(),
					replies: numeric.nullish(),
					reposts: numeric.nullish(),
					quotes: numeric.nullish(),
					posts: numeric.nullish(),
				}),
			)
			.nullish(),
		top_hashtags_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		top_hashtags: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					engagements: numeric.nullish(),
					likes: numeric.nullish(),
					reposts: numeric.nullish(),
					replies: numeric.nullish(),
					quotes: numeric.nullish(),
					posts: numeric.nullish(),
				}),
			)
			.nullish(),
		top_hashtags_rollup: z.record(z.string(), z.json()).nullish(),
		capabilities: z.record(z.string(), z.json()).nullish(),
	}),
]);
const analyticsListTopPostsOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		top_posts: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		top_posts_ordered_by_views: z
			.array(z.record(z.string(), z.json()))
			.nullish(),
		top_posts_ordered_by_engagement: z
			.array(z.record(z.string(), z.json()))
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		top_posts: z.array(z.record(z.string(), z.json())).nullish(),
		least_posts: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		top_posts: z
			.array(
				z.looseObject({
					post_id: reference.nullish(),
					uri: z.string().nullish(),
					permalink: z.string().nullish(),
					media_type: z.string().nullish(),
					like_count: numeric.nullish(),
					share_count: numeric.nullish(),
					reply_count: numeric.nullish(),
					quote_count: numeric.nullish(),
					bookmark_count: numeric.nullish(),
					post_engagement: numeric.nullish(),
					last_synced_at: z.string().nullish(),
				}),
			)
			.nullish(),
		capabilities: z.record(z.string(), z.json()).nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		posts: z
			.array(
				z.looseObject({
					post_name: z.string().nullish(),
					summary: z.string().nullish(),
					state: z.string().nullish(),
					topic_type: z.string().nullish(),
					search_url: z.string().nullish(),
					media_names: z.array(z.string()).nullish(),
					media_formats: z.array(z.string()).nullish(),
					media_google_urls: z.array(z.string()).nullish(),
					created_at: z.string().nullish(),
					published_at: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
]);
const analyticsGetPostOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		post: z.record(z.string(), z.json()).nullish(),
	}),
	z.union([
		z.looseObject({
			status: z.boolean().nullish(),
			post: z.record(z.string(), z.json()).nullish(),
		}),
		z.looseObject({
			status: z.boolean().nullish(),
			entity_type: z.string().nullish(),
			code: z.string().nullish(),
			section: z.string().nullish(),
			message: z.string().nullish(),
			reason: z.string().nullish(),
		}),
	]),
]);
const analyticsGetReelsOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		reels: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					total_reels: numeric.nullish(),
					total_seconds_watched: numeric.nullish(),
					initial_plays: numeric.nullish(),
					engagement: numeric.nullish(),
					reactions: numeric.nullish(),
					comments: numeric.nullish(),
					shares: numeric.nullish(),
				}),
			)
			.nullish(),
		reels_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		reels: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					total_posts: numeric.nullish(),
					collab_posts: numeric.nullish(),
					engagement: numeric.nullish(),
					likes: numeric.nullish(),
					comments: numeric.nullish(),
					saves: numeric.nullish(),
					shares: numeric.nullish(),
					avg_watch_time: numeric.nullish(),
					total_watch_time: numeric.nullish(),
				}),
			)
			.nullish(),
		reels_rollup: z
			.looseObject({
				current: z.record(z.string(), z.json()).nullish(),
				previous: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
]);
const analyticsGetInstagramStoriesOutput = z.looseObject({
	status: z.boolean().nullish(),
	stories_performance: z
		.array(
			z.looseObject({
				date: z.string().nullish(),
				avg_story_impressions: numeric.nullish(),
				story_impressions: numeric.nullish(),
				story_reach: numeric.nullish(),
				story_reply: numeric.nullish(),
				story_exits: numeric.nullish(),
				story_taps_forward: numeric.nullish(),
				story_taps_back: numeric.nullish(),
				published_stories: numeric.nullish(),
			}),
		)
		.nullish(),
	stories_rollup: z
		.looseObject({
			current: z.record(z.string(), z.json()).nullish(),
			previous: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
});
const analyticsListTopTweetsOutput = z.looseObject({
	status: z.boolean().nullish(),
	top_tweets: z.array(z.record(z.string(), z.json())).nullish(),
});
const analyticsGetTweetOutput = z.looseObject({
	status: z.boolean().nullish(),
	tweet: z.record(z.string(), z.json()).nullish(),
});
const analyticsGetPinOutput = z.looseObject({
	status: z.boolean().nullish(),
	post: z.record(z.string(), z.json()).nullish(),
});
const analyticsListTopPinsOutput = z.looseObject({
	status: z.boolean().nullish(),
	top: z.array(z.record(z.string(), z.json())).nullish(),
	least: z.array(z.record(z.string(), z.json())).nullish(),
});
const analyticsGetYouTubeVideoOutput = z.looseObject({
	status: z.boolean().nullish(),
	post: z.record(z.string(), z.json()).nullish(),
});
const analyticsGetYouTubeWatchTimeOutput = z.looseObject({
	status: z.boolean().nullish(),
	watch_time: z
		.array(
			z.looseObject({
				date: z.string().nullish(),
				subscriber_watch_time_daily: numeric.nullish(),
				subscriber_watch_time_total: numeric.nullish(),
				non_subscriber_watch_time_daily: numeric.nullish(),
				non_subscriber_watch_time_total: numeric.nullish(),
				average_watch_time: numeric.nullish(),
			}),
		)
		.nullish(),
});
const analyticsGetBusinessReviewsOutput = z.looseObject({
	status: z.boolean().nullish(),
	reviews: z
		.looseObject({
			avg_rating: numeric.nullish(),
			total_reviews: numeric.nullish(),
			star_distribution: z.record(z.string(), numeric).nullish(),
			daily_reviews: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						daily_reviews: numeric.nullish(),
					}),
				)
				.nullish(),
			reviews_list: z
				.array(
					z.looseObject({
						review_id: reference.nullish(),
						reviewer_display_name: z.string().nullish(),
						reviewer_profile_photo_url: z.string().nullish(),
						star_rating: numeric.nullish(),
						comment: z.string().nullish(),
						reply_comment: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	reviews_rollup: z
		.looseObject({
			current: z.record(z.string(), z.json()).nullish(),
			previous: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
});
const analyticsGetCampaignSummaryOutput = z.looseObject({
	status: z.boolean().nullish(),
	summary: z
		.looseObject({
			current: z.record(z.string(), z.json()).nullish(),
			previous: z.record(z.string(), z.json()).nullish(),
			difference: z.record(z.string(), z.json()).nullish(),
			percentage: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
});
const analyticsListCampaignPostsOutput = z.looseObject({
	status: z.boolean().nullish(),
	top_posts: z
		.array(
			z.looseObject({
				platform: z.string().nullish(),
				account_id: reference.nullish(),
				post_id: reference.nullish(),
				caption: z.string().nullish(),
				thumbnail: z.string().nullish(),
				permalink: z.string().nullish(),
				post_type: z.string().nullish(),
				published_at: z.string().nullish(),
				campaigns: z.array(z.string()).nullish(),
				labels: z.array(z.string()).nullish(),
				metrics: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
});
const adsListAccountsOutput = z.looseObject({
	status: z.boolean().nullish(),
	total: numeric.nullish(),
	limit: numeric.nullish(),
	offset: numeric.nullish(),
	accounts: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				platform: z.string().nullish(),
				status: z.json().nullish(),
				currency: z.string().nullish(),
				image: z.string().nullish(),
				last_analytics_updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const adsGetSummaryOutput = z.looseObject({
	status: z.boolean().nullish(),
	currency: z.string().nullish(),
	account_id: reference.nullish(),
	summary: z.record(z.string(), z.json()).nullish(),
});
const adsListCampaignsOutput = z.union([
	z.looseObject({
		status: z.boolean().nullish(),
		currency: z.string().nullish(),
		total: numeric.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		available_statuses: z.array(z.string()).nullish(),
		available_types: z.array(z.string()).nullish(),
		campaigns: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	z.looseObject({
		status: z.boolean().nullish(),
		currency: z.string().nullish(),
		total: numeric.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		available_statuses: z.array(z.string()).nullish(),
		available_objectives: z.array(z.string()).nullish(),
		campaigns: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					parent_id: reference.nullish(),
					parent_name: z.string().nullish(),
					status: z.string().nullish(),
					objective: z.string().nullish(),
					results: numeric.nullish(),
					spend: numeric.nullish(),
					purchase_value: numeric.nullish(),
					roas: numeric.nullish(),
					reach: numeric.nullish(),
					impressions: numeric.nullish(),
					frequency: numeric.nullish(),
					clicks: numeric.nullish(),
					cpm: numeric.nullish(),
					cpc: numeric.nullish(),
					ctr: numeric.nullish(),
					link_clicks: numeric.nullish(),
					page_likes: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
]);
const adsListAdsOutput = z.union([
	undocumented,
	z.looseObject({
		status: z.boolean().nullish(),
		currency: z.string().nullish(),
		total: numeric.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		available_statuses: z.array(z.string()).nullish(),
		ads: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					parent_id: reference.nullish(),
					parent_name: z.string().nullish(),
					status: z.string().nullish(),
					objective: z.string().nullish(),
					results: numeric.nullish(),
					spend: numeric.nullish(),
					purchase_value: numeric.nullish(),
					roas: numeric.nullish(),
					reach: numeric.nullish(),
					impressions: numeric.nullish(),
					frequency: numeric.nullish(),
					clicks: numeric.nullish(),
					cpm: numeric.nullish(),
					cpc: numeric.nullish(),
					ctr: numeric.nullish(),
					link_clicks: numeric.nullish(),
					page_likes: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
]);
const adsGetPerformanceOverTimeOutput = z.looseObject({
	status: z.boolean().nullish(),
	currency: z.string().nullish(),
	metric: z.string().nullish(),
	total: numeric.nullish(),
	performance_trend: z
		.array(
			z.looseObject({ date: z.string().nullish(), value: numeric.nullish() }),
		)
		.nullish(),
	series: z.record(z.string(), z.json()).nullish(),
	totals: z.record(z.string(), z.json()).nullish(),
});
const adsListKeywordsOutput = undocumented;
const competitorsSearchOutput = z.looseObject({
	status: z.boolean().nullish(),
	not_trackable: z.boolean().nullish(),
	search_unavailable: z.boolean().nullish(),
	retryable: z.boolean().nullish(),
	reason: z.string().nullish(),
	results: z
		.array(
			z.looseObject({
				competitor_id: reference.nullish(),
				name: z.string().nullish(),
				image: z.string().nullish(),
			}),
		)
		.nullish(),
});
const competitorsListReportsOutput = z.looseObject({
	status: z.boolean().nullish(),
	competitor_reports: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				platform_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				competitors: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							competitor_id: reference.nullish(),
							name: z.string().nullish(),
							slug: z.string().nullish(),
							image: z.string().nullish(),
							state: z.string().nullish(),
							is_active: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const competitorsGetReportOutput = z.looseObject({
	status: z.boolean().nullish(),
	competitor_report: z.record(z.string(), z.json()).nullish(),
});
const competitorsCreateReportOutput = undocumented.nullable();
const competitorsUpdateReportOutput = undocumented.nullable();
const competitorsDeleteReportOutput = undocumented.nullable();
const competitorsCompareOutput = z.record(z.string(), z.json());
const competitorsGetFollowerGrowthOutput = z.record(z.string(), z.json());
const competitorsListTopPostsOutput = z.record(z.string(), z.json());
const analyticsLinksListOutput = z.looseObject({
	status: z.boolean().nullish(),
	share_links: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				link_id: reference.nullish(),
				share_url: z.string().nullish(),
				title: z.string().nullish(),
				platform: z.string().nullish(),
				account_id: reference.nullish(),
				is_password_protected: z.boolean().nullish(),
				is_disabled: z.boolean().nullish(),
				is_date_range_fixed: z.boolean().nullish(),
				is_account_switching_enabled: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const analyticsLinksCreateOutput = undocumented.nullable();
const analyticsLinksDeleteOutput = undocumented.nullable();
const reportsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	reports: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				platform_type: z.string().nullish(),
				status: z.string().nullish(),
				progress: numeric.nullish(),
				export_url: z.string().nullish(),
				source: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsListOptionsOutput = z.looseObject({
	status: z.boolean().nullish(),
	report_types: z.array(z.string()).nullish(),
	sections: z.record(z.string(), z.json()).nullish(),
});
const reportsGetOutput = undocumented;
const reportsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	report: z.record(z.string(), z.json()).nullish(),
});
const reportsDeleteOutput = undocumented.nullable();
const reportSchedulesListOutput = z.looseObject({
	status: z.boolean().nullish(),
	report_schedules: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				platform_type: z.string().nullish(),
				frequency: z.string().nullish(),
				day_of_week: numeric.nullish(),
				day_of_month: numeric.nullish(),
				time: z.string().nullish(),
				timezone: z.string().nullish(),
				next_run_at: z.string().nullish(),
				email_list: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const reportSchedulesGetOutput = undocumented;
const reportSchedulesCreateOutput = undocumented.nullable();
const reportSchedulesSetActiveOutput = undocumented.nullable();
const reportSchedulesRunNowOutput = undocumented.nullable();
const reportSchedulesDeleteOutput = undocumented.nullable();
const webhookEndpointsListEventTypesOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.array(
			z.looseObject({
				value: z.string().nullish(),
				label: z.string().nullish(),
				group: z.string().nullish(),
				description: z.string().nullish(),
				payload_schema: z.string().nullish(),
			}),
		)
		.nullish(),
});
const webhookEndpointsListOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	used: numeric.nullish(),
	limit: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				event_types: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				has_secret: z.boolean().nullish(),
				custom_headers: z.record(z.string(), z.string()).nullish(),
				last_delivery_at: z.string().nullish(),
				last_delivery_status: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const webhookEndpointsCreateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			event_types: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			has_secret: z.boolean().nullish(),
			custom_headers: z.record(z.string(), z.string()).nullish(),
			last_delivery_at: z.string().nullish(),
			last_delivery_status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			secret: z.string().nullish(),
		})
		.nullish(),
});
const webhookEndpointsUpdateOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			event_types: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			has_secret: z.boolean().nullish(),
			custom_headers: z.record(z.string(), z.string()).nullish(),
			last_delivery_at: z.string().nullish(),
			last_delivery_status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const webhookEndpointsDeleteOutput = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
});
export const contentstudioEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'workspaces.list': typeof workspacesListOutput;
	'workspaces.create': typeof workspacesCreateOutput;
	'workspaces.update': typeof workspacesUpdateOutput;
	'workspaces.setPublishing': typeof workspacesSetPublishingOutput;
	'workspaces.delete': typeof workspacesDeleteOutput;
	'workspaces.getSettings': typeof workspacesGetSettingsOutput;
	'workspaces.getLimits': typeof workspacesGetLimitsOutput;
	'workspaces.pausePosting': typeof workspacesPausePostingOutput;
	'workspaces.resumePosting': typeof workspacesResumePostingOutput;
	'accounts.list': typeof accountsListOutput;
	'accounts.createConnectLink': typeof accountsCreateConnectLinkOutput;
	'accounts.disconnect': typeof accountsDisconnectOutput;
	'queue.get': typeof queueGetOutput;
	'queue.replace': typeof queueReplaceOutput;
	'queue.addSlot': typeof queueAddSlotOutput;
	'queue.removeSlot': typeof queueRemoveSlotOutput;
	'queue.getOptimalTimes': typeof queueGetOptimalTimesOutput;
	'posts.list': typeof postsListOutput;
	'posts.get': typeof postsGetOutput;
	'posts.create': typeof postsCreateOutput;
	'posts.createDraft': typeof postsCreateDraftOutput;
	'posts.update': typeof postsUpdateOutput;
	'posts.delete': typeof postsDeleteOutput;
	'posts.review': typeof postsReviewOutput;
	'posts.listComments': typeof postsListCommentsOutput;
	'posts.addComment': typeof postsAddCommentOutput;
	'posts.listFacebookBackgrounds': typeof postsListFacebookBackgroundsOutput;
	'labels.list': typeof labelsListOutput;
	'labels.create': typeof labelsCreateOutput;
	'labels.update': typeof labelsUpdateOutput;
	'labels.delete': typeof labelsDeleteOutput;
	'campaigns.list': typeof campaignsListOutput;
	'campaigns.create': typeof campaignsCreateOutput;
	'campaigns.update': typeof campaignsUpdateOutput;
	'campaigns.delete': typeof campaignsDeleteOutput;
	'categories.list': typeof categoriesListOutput;
	'categories.get': typeof categoriesGetOutput;
	'categories.create': typeof categoriesCreateOutput;
	'categories.update': typeof categoriesUpdateOutput;
	'categories.delete': typeof categoriesDeleteOutput;
	'categories.listSlots': typeof categoriesListSlotsOutput;
	'categories.addSlot': typeof categoriesAddSlotOutput;
	'categories.updateSlot': typeof categoriesUpdateSlotOutput;
	'categories.deleteSlot': typeof categoriesDeleteSlotOutput;
	'media.list': typeof mediaListOutput;
	'media.addFromUrl': typeof mediaAddFromUrlOutput;
	'media.setArchived': typeof mediaSetArchivedOutput;
	'media.move': typeof mediaMoveOutput;
	'media.delete': typeof mediaDeleteOutput;
	'media.listFolders': typeof mediaListFoldersOutput;
	'media.createFolder': typeof mediaCreateFolderOutput;
	'media.renameFolder': typeof mediaRenameFolderOutput;
	'media.deleteFolder': typeof mediaDeleteFolderOutput;
	'approvalWorkflows.list': typeof approvalWorkflowsListOutput;
	'approvalWorkflows.get': typeof approvalWorkflowsGetOutput;
	'approvalWorkflows.create': typeof approvalWorkflowsCreateOutput;
	'approvalWorkflows.update': typeof approvalWorkflowsUpdateOutput;
	'approvalWorkflows.setDefault': typeof approvalWorkflowsSetDefaultOutput;
	'approvalWorkflows.removeDefault': typeof approvalWorkflowsRemoveDefaultOutput;
	'approvalWorkflows.delete': typeof approvalWorkflowsDeleteOutput;
	'approvalWorkflows.getJob': typeof approvalWorkflowsGetJobOutput;
	'shareLinks.list': typeof shareLinksListOutput;
	'shareLinks.get': typeof shareLinksGetOutput;
	'shareLinks.reveal': typeof shareLinksRevealOutput;
	'shareLinks.create': typeof shareLinksCreateOutput;
	'shareLinks.update': typeof shareLinksUpdateOutput;
	'shareLinks.delete': typeof shareLinksDeleteOutput;
	'shareLinks.sendInvitations': typeof shareLinksSendInvitationsOutput;
	'team.list': typeof teamListOutput;
	'team.invite': typeof teamInviteOutput;
	'team.update': typeof teamUpdateOutput;
	'team.getAccounts': typeof teamGetAccountsOutput;
	'team.setAccounts': typeof teamSetAccountsOutput;
	'team.remove': typeof teamRemoveOutput;
	'rssAutomations.list': typeof rssAutomationsListOutput;
	'rssAutomations.get': typeof rssAutomationsGetOutput;
	'rssAutomations.checkFeed': typeof rssAutomationsCheckFeedOutput;
	'rssAutomations.create': typeof rssAutomationsCreateOutput;
	'rssAutomations.update': typeof rssAutomationsUpdateOutput;
	'rssAutomations.setActive': typeof rssAutomationsSetActiveOutput;
	'rssAutomations.pullNow': typeof rssAutomationsPullNowOutput;
	'rssAutomations.listPosts': typeof rssAutomationsListPostsOutput;
	'rssAutomations.listHistory': typeof rssAutomationsListHistoryOutput;
	'rssAutomations.delete': typeof rssAutomationsDeleteOutput;
	'evergreenAutomations.list': typeof evergreenAutomationsListOutput;
	'evergreenAutomations.get': typeof evergreenAutomationsGetOutput;
	'evergreenAutomations.create': typeof evergreenAutomationsCreateOutput;
	'evergreenAutomations.addPosts': typeof evergreenAutomationsAddPostsOutput;
	'evergreenAutomations.setActive': typeof evergreenAutomationsSetActiveOutput;
	'evergreenAutomations.delete': typeof evergreenAutomationsDeleteOutput;
	'inbox.search': typeof inboxSearchOutput;
	'inbox.getSummary': typeof inboxGetSummaryOutput;
	'inbox.updateItems': typeof inboxUpdateItemsOutput;
	'inbox.markRead': typeof inboxMarkReadOutput;
	'inbox.listMessages': typeof inboxListMessagesOutput;
	'inbox.sendMessage': typeof inboxSendMessageOutput;
	'inbox.listNotes': typeof inboxListNotesOutput;
	'inbox.addNote': typeof inboxAddNoteOutput;
	'inbox.listComments': typeof inboxListCommentsOutput;
	'inbox.addComment': typeof inboxAddCommentOutput;
	'inbox.sendPrivateReply': typeof inboxSendPrivateReplyOutput;
	'inbox.hideComment': typeof inboxHideCommentOutput;
	'inbox.showComment': typeof inboxShowCommentOutput;
	'inbox.deleteComment': typeof inboxDeleteCommentOutput;
	'inbox.setReviewReply': typeof inboxSetReviewReplyOutput;
	'inbox.deleteReviewReply': typeof inboxDeleteReviewReplyOutput;
	'inbox.getContact': typeof inboxGetContactOutput;
	'inbox.listTags': typeof inboxListTagsOutput;
	'inbox.createTag': typeof inboxCreateTagOutput;
	'inbox.addTags': typeof inboxAddTagsOutput;
	'inbox.removeTag': typeof inboxRemoveTagOutput;
	'ai.listImageModels': typeof aiListImageModelsOutput;
	'ai.generateImage': typeof aiGenerateImageOutput;
	'ai.listVideoModels': typeof aiListVideoModelsOutput;
	'ai.estimateVideo': typeof aiEstimateVideoOutput;
	'ai.generateVideo': typeof aiGenerateVideoOutput;
	'ai.listCarouselTemplates': typeof aiListCarouselTemplatesOutput;
	'ai.estimateCarousel': typeof aiEstimateCarouselOutput;
	'ai.generateCarousel': typeof aiGenerateCarouselOutput;
	'ai.listJobs': typeof aiListJobsOutput;
	'ai.getJob': typeof aiGetJobOutput;
	'ai.cancelJob': typeof aiCancelJobOutput;
	'brand.get': typeof brandGetOutput;
	'brand.update': typeof brandUpdateOutput;
	'analytics.getSummary': typeof analyticsGetSummaryOutput;
	'analytics.getAudienceGrowth': typeof analyticsGetAudienceGrowthOutput;
	'analytics.getEngagement': typeof analyticsGetEngagementOutput;
	'analytics.getImpressions': typeof analyticsGetImpressionsOutput;
	'analytics.getPublishingBehaviour': typeof analyticsGetPublishingBehaviourOutput;
	'analytics.getDemographics': typeof analyticsGetDemographicsOutput;
	'analytics.getAudienceLocation': typeof analyticsGetAudienceLocationOutput;
	'analytics.getHashtags': typeof analyticsGetHashtagsOutput;
	'analytics.listTopPosts': typeof analyticsListTopPostsOutput;
	'analytics.getPost': typeof analyticsGetPostOutput;
	'analytics.getReels': typeof analyticsGetReelsOutput;
	'analytics.getInstagramStories': typeof analyticsGetInstagramStoriesOutput;
	'analytics.listTopTweets': typeof analyticsListTopTweetsOutput;
	'analytics.getTweet': typeof analyticsGetTweetOutput;
	'analytics.getPin': typeof analyticsGetPinOutput;
	'analytics.listTopPins': typeof analyticsListTopPinsOutput;
	'analytics.getYouTubeVideo': typeof analyticsGetYouTubeVideoOutput;
	'analytics.getYouTubeWatchTime': typeof analyticsGetYouTubeWatchTimeOutput;
	'analytics.getBusinessReviews': typeof analyticsGetBusinessReviewsOutput;
	'analytics.getCampaignSummary': typeof analyticsGetCampaignSummaryOutput;
	'analytics.listCampaignPosts': typeof analyticsListCampaignPostsOutput;
	'ads.listAccounts': typeof adsListAccountsOutput;
	'ads.getSummary': typeof adsGetSummaryOutput;
	'ads.listCampaigns': typeof adsListCampaignsOutput;
	'ads.listAds': typeof adsListAdsOutput;
	'ads.getPerformanceOverTime': typeof adsGetPerformanceOverTimeOutput;
	'ads.listKeywords': typeof adsListKeywordsOutput;
	'competitors.search': typeof competitorsSearchOutput;
	'competitors.listReports': typeof competitorsListReportsOutput;
	'competitors.getReport': typeof competitorsGetReportOutput;
	'competitors.createReport': typeof competitorsCreateReportOutput;
	'competitors.updateReport': typeof competitorsUpdateReportOutput;
	'competitors.deleteReport': typeof competitorsDeleteReportOutput;
	'competitors.compare': typeof competitorsCompareOutput;
	'competitors.getFollowerGrowth': typeof competitorsGetFollowerGrowthOutput;
	'competitors.listTopPosts': typeof competitorsListTopPostsOutput;
	'analyticsLinks.list': typeof analyticsLinksListOutput;
	'analyticsLinks.create': typeof analyticsLinksCreateOutput;
	'analyticsLinks.delete': typeof analyticsLinksDeleteOutput;
	'reports.list': typeof reportsListOutput;
	'reports.listOptions': typeof reportsListOptionsOutput;
	'reports.get': typeof reportsGetOutput;
	'reports.create': typeof reportsCreateOutput;
	'reports.delete': typeof reportsDeleteOutput;
	'reportSchedules.list': typeof reportSchedulesListOutput;
	'reportSchedules.get': typeof reportSchedulesGetOutput;
	'reportSchedules.create': typeof reportSchedulesCreateOutput;
	'reportSchedules.setActive': typeof reportSchedulesSetActiveOutput;
	'reportSchedules.runNow': typeof reportSchedulesRunNowOutput;
	'reportSchedules.delete': typeof reportSchedulesDeleteOutput;
	'webhookEndpoints.listEventTypes': typeof webhookEndpointsListEventTypesOutput;
	'webhookEndpoints.list': typeof webhookEndpointsListOutput;
	'webhookEndpoints.create': typeof webhookEndpointsCreateOutput;
	'webhookEndpoints.update': typeof webhookEndpointsUpdateOutput;
	'webhookEndpoints.delete': typeof webhookEndpointsDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'workspaces.list': workspacesListOutput,
	'workspaces.create': workspacesCreateOutput,
	'workspaces.update': workspacesUpdateOutput,
	'workspaces.setPublishing': workspacesSetPublishingOutput,
	'workspaces.delete': workspacesDeleteOutput,
	'workspaces.getSettings': workspacesGetSettingsOutput,
	'workspaces.getLimits': workspacesGetLimitsOutput,
	'workspaces.pausePosting': workspacesPausePostingOutput,
	'workspaces.resumePosting': workspacesResumePostingOutput,
	'accounts.list': accountsListOutput,
	'accounts.createConnectLink': accountsCreateConnectLinkOutput,
	'accounts.disconnect': accountsDisconnectOutput,
	'queue.get': queueGetOutput,
	'queue.replace': queueReplaceOutput,
	'queue.addSlot': queueAddSlotOutput,
	'queue.removeSlot': queueRemoveSlotOutput,
	'queue.getOptimalTimes': queueGetOptimalTimesOutput,
	'posts.list': postsListOutput,
	'posts.get': postsGetOutput,
	'posts.create': postsCreateOutput,
	'posts.createDraft': postsCreateDraftOutput,
	'posts.update': postsUpdateOutput,
	'posts.delete': postsDeleteOutput,
	'posts.review': postsReviewOutput,
	'posts.listComments': postsListCommentsOutput,
	'posts.addComment': postsAddCommentOutput,
	'posts.listFacebookBackgrounds': postsListFacebookBackgroundsOutput,
	'labels.list': labelsListOutput,
	'labels.create': labelsCreateOutput,
	'labels.update': labelsUpdateOutput,
	'labels.delete': labelsDeleteOutput,
	'campaigns.list': campaignsListOutput,
	'campaigns.create': campaignsCreateOutput,
	'campaigns.update': campaignsUpdateOutput,
	'campaigns.delete': campaignsDeleteOutput,
	'categories.list': categoriesListOutput,
	'categories.get': categoriesGetOutput,
	'categories.create': categoriesCreateOutput,
	'categories.update': categoriesUpdateOutput,
	'categories.delete': categoriesDeleteOutput,
	'categories.listSlots': categoriesListSlotsOutput,
	'categories.addSlot': categoriesAddSlotOutput,
	'categories.updateSlot': categoriesUpdateSlotOutput,
	'categories.deleteSlot': categoriesDeleteSlotOutput,
	'media.list': mediaListOutput,
	'media.addFromUrl': mediaAddFromUrlOutput,
	'media.setArchived': mediaSetArchivedOutput,
	'media.move': mediaMoveOutput,
	'media.delete': mediaDeleteOutput,
	'media.listFolders': mediaListFoldersOutput,
	'media.createFolder': mediaCreateFolderOutput,
	'media.renameFolder': mediaRenameFolderOutput,
	'media.deleteFolder': mediaDeleteFolderOutput,
	'approvalWorkflows.list': approvalWorkflowsListOutput,
	'approvalWorkflows.get': approvalWorkflowsGetOutput,
	'approvalWorkflows.create': approvalWorkflowsCreateOutput,
	'approvalWorkflows.update': approvalWorkflowsUpdateOutput,
	'approvalWorkflows.setDefault': approvalWorkflowsSetDefaultOutput,
	'approvalWorkflows.removeDefault': approvalWorkflowsRemoveDefaultOutput,
	'approvalWorkflows.delete': approvalWorkflowsDeleteOutput,
	'approvalWorkflows.getJob': approvalWorkflowsGetJobOutput,
	'shareLinks.list': shareLinksListOutput,
	'shareLinks.get': shareLinksGetOutput,
	'shareLinks.reveal': shareLinksRevealOutput,
	'shareLinks.create': shareLinksCreateOutput,
	'shareLinks.update': shareLinksUpdateOutput,
	'shareLinks.delete': shareLinksDeleteOutput,
	'shareLinks.sendInvitations': shareLinksSendInvitationsOutput,
	'team.list': teamListOutput,
	'team.invite': teamInviteOutput,
	'team.update': teamUpdateOutput,
	'team.getAccounts': teamGetAccountsOutput,
	'team.setAccounts': teamSetAccountsOutput,
	'team.remove': teamRemoveOutput,
	'rssAutomations.list': rssAutomationsListOutput,
	'rssAutomations.get': rssAutomationsGetOutput,
	'rssAutomations.checkFeed': rssAutomationsCheckFeedOutput,
	'rssAutomations.create': rssAutomationsCreateOutput,
	'rssAutomations.update': rssAutomationsUpdateOutput,
	'rssAutomations.setActive': rssAutomationsSetActiveOutput,
	'rssAutomations.pullNow': rssAutomationsPullNowOutput,
	'rssAutomations.listPosts': rssAutomationsListPostsOutput,
	'rssAutomations.listHistory': rssAutomationsListHistoryOutput,
	'rssAutomations.delete': rssAutomationsDeleteOutput,
	'evergreenAutomations.list': evergreenAutomationsListOutput,
	'evergreenAutomations.get': evergreenAutomationsGetOutput,
	'evergreenAutomations.create': evergreenAutomationsCreateOutput,
	'evergreenAutomations.addPosts': evergreenAutomationsAddPostsOutput,
	'evergreenAutomations.setActive': evergreenAutomationsSetActiveOutput,
	'evergreenAutomations.delete': evergreenAutomationsDeleteOutput,
	'inbox.search': inboxSearchOutput,
	'inbox.getSummary': inboxGetSummaryOutput,
	'inbox.updateItems': inboxUpdateItemsOutput,
	'inbox.markRead': inboxMarkReadOutput,
	'inbox.listMessages': inboxListMessagesOutput,
	'inbox.sendMessage': inboxSendMessageOutput,
	'inbox.listNotes': inboxListNotesOutput,
	'inbox.addNote': inboxAddNoteOutput,
	'inbox.listComments': inboxListCommentsOutput,
	'inbox.addComment': inboxAddCommentOutput,
	'inbox.sendPrivateReply': inboxSendPrivateReplyOutput,
	'inbox.hideComment': inboxHideCommentOutput,
	'inbox.showComment': inboxShowCommentOutput,
	'inbox.deleteComment': inboxDeleteCommentOutput,
	'inbox.setReviewReply': inboxSetReviewReplyOutput,
	'inbox.deleteReviewReply': inboxDeleteReviewReplyOutput,
	'inbox.getContact': inboxGetContactOutput,
	'inbox.listTags': inboxListTagsOutput,
	'inbox.createTag': inboxCreateTagOutput,
	'inbox.addTags': inboxAddTagsOutput,
	'inbox.removeTag': inboxRemoveTagOutput,
	'ai.listImageModels': aiListImageModelsOutput,
	'ai.generateImage': aiGenerateImageOutput,
	'ai.listVideoModels': aiListVideoModelsOutput,
	'ai.estimateVideo': aiEstimateVideoOutput,
	'ai.generateVideo': aiGenerateVideoOutput,
	'ai.listCarouselTemplates': aiListCarouselTemplatesOutput,
	'ai.estimateCarousel': aiEstimateCarouselOutput,
	'ai.generateCarousel': aiGenerateCarouselOutput,
	'ai.listJobs': aiListJobsOutput,
	'ai.getJob': aiGetJobOutput,
	'ai.cancelJob': aiCancelJobOutput,
	'brand.get': brandGetOutput,
	'brand.update': brandUpdateOutput,
	'analytics.getSummary': analyticsGetSummaryOutput,
	'analytics.getAudienceGrowth': analyticsGetAudienceGrowthOutput,
	'analytics.getEngagement': analyticsGetEngagementOutput,
	'analytics.getImpressions': analyticsGetImpressionsOutput,
	'analytics.getPublishingBehaviour': analyticsGetPublishingBehaviourOutput,
	'analytics.getDemographics': analyticsGetDemographicsOutput,
	'analytics.getAudienceLocation': analyticsGetAudienceLocationOutput,
	'analytics.getHashtags': analyticsGetHashtagsOutput,
	'analytics.listTopPosts': analyticsListTopPostsOutput,
	'analytics.getPost': analyticsGetPostOutput,
	'analytics.getReels': analyticsGetReelsOutput,
	'analytics.getInstagramStories': analyticsGetInstagramStoriesOutput,
	'analytics.listTopTweets': analyticsListTopTweetsOutput,
	'analytics.getTweet': analyticsGetTweetOutput,
	'analytics.getPin': analyticsGetPinOutput,
	'analytics.listTopPins': analyticsListTopPinsOutput,
	'analytics.getYouTubeVideo': analyticsGetYouTubeVideoOutput,
	'analytics.getYouTubeWatchTime': analyticsGetYouTubeWatchTimeOutput,
	'analytics.getBusinessReviews': analyticsGetBusinessReviewsOutput,
	'analytics.getCampaignSummary': analyticsGetCampaignSummaryOutput,
	'analytics.listCampaignPosts': analyticsListCampaignPostsOutput,
	'ads.listAccounts': adsListAccountsOutput,
	'ads.getSummary': adsGetSummaryOutput,
	'ads.listCampaigns': adsListCampaignsOutput,
	'ads.listAds': adsListAdsOutput,
	'ads.getPerformanceOverTime': adsGetPerformanceOverTimeOutput,
	'ads.listKeywords': adsListKeywordsOutput,
	'competitors.search': competitorsSearchOutput,
	'competitors.listReports': competitorsListReportsOutput,
	'competitors.getReport': competitorsGetReportOutput,
	'competitors.createReport': competitorsCreateReportOutput,
	'competitors.updateReport': competitorsUpdateReportOutput,
	'competitors.deleteReport': competitorsDeleteReportOutput,
	'competitors.compare': competitorsCompareOutput,
	'competitors.getFollowerGrowth': competitorsGetFollowerGrowthOutput,
	'competitors.listTopPosts': competitorsListTopPostsOutput,
	'analyticsLinks.list': analyticsLinksListOutput,
	'analyticsLinks.create': analyticsLinksCreateOutput,
	'analyticsLinks.delete': analyticsLinksDeleteOutput,
	'reports.list': reportsListOutput,
	'reports.listOptions': reportsListOptionsOutput,
	'reports.get': reportsGetOutput,
	'reports.create': reportsCreateOutput,
	'reports.delete': reportsDeleteOutput,
	'reportSchedules.list': reportSchedulesListOutput,
	'reportSchedules.get': reportSchedulesGetOutput,
	'reportSchedules.create': reportSchedulesCreateOutput,
	'reportSchedules.setActive': reportSchedulesSetActiveOutput,
	'reportSchedules.runNow': reportSchedulesRunNowOutput,
	'reportSchedules.delete': reportSchedulesDeleteOutput,
	'webhookEndpoints.listEventTypes': webhookEndpointsListEventTypesOutput,
	'webhookEndpoints.list': webhookEndpointsListOutput,
	'webhookEndpoints.create': webhookEndpointsCreateOutput,
	'webhookEndpoints.update': webhookEndpointsUpdateOutput,
	'webhookEndpoints.delete': webhookEndpointsDeleteOutput,
};
