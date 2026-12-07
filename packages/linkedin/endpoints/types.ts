import { z } from 'zod';

// Shapes follow LinkedIn's docs for the versioned Marketing APIs
// (https://learn.microsoft.com/en-us/linkedin/marketing/?view=li-lms-2026-11)
// and Sign In with LinkedIn (/v2/userinfo). Response fields stay optional or
// nullable and objects stay loose, so a field LinkedIn adds or drops does not
// break a read.

// ─────────────────────────────────────────────────────────────────────────────
// Shared fragments
// ─────────────────────────────────────────────────────────────────────────────

const Pagination = z
	.object({
		start: z.number().optional(),
		count: z.number().optional(),
		total: z.number().optional(),
		links: z.array(z.record(z.string(), z.unknown())).optional(),
	})
	.loose()
	.optional();

const Urn = z
	.string()
	.describe(
		'A LinkedIn URN, e.g. urn:li:person:123, urn:li:organization:456, or urn:li:ugcPost:789.',
	);

const AuditStamp = z
	.object({
		actor: z.string().optional(),
		impersonator: z.string().optional(),
		time: z.number().optional(),
	})
	.loose();

const StartInput = z
	.number()
	.int()
	.min(0)
	.optional()
	.describe('Zero-based index of the first result to return.');

const CountInput = z
	.number()
	.int()
	.min(1)
	.optional()
	.describe('Number of results per page.');

const TimeRangeInput = z
	.object({
		// Epoch milliseconds, serialized into timeIntervals=(timeRange:(start:..,end:..),...).
		start: z
			.number()
			.optional()
			.describe('Start of the range, in epoch milliseconds.'),
		end: z
			.number()
			.optional()
			.describe(
				'End of the range, in epoch milliseconds. LinkedIn uses the current time when unset.',
			),
	})
	.optional();

const ImageUrn = z
	.string()
	.regex(/^urn:li:image:/, 'Must be an image URN (urn:li:image:...).');

// ─────────────────────────────────────────────────────────────────────────────
// Inputs
// ─────────────────────────────────────────────────────────────────────────────

const GetMyInfoInputSchema = z
	.object({
		projection: z
			.string()
			.optional()
			.describe(
				'Optional projection of profile fields to return (e.g. "(sub,name,email)").',
			),
	})
	.describe(
		"Fetch the authenticated member's OpenID Connect profile (id, name, picture, email). Scopes: openid, profile, email.",
	);

const GetPersonInputSchema = z
	.object({
		person_id: z
			.string()
			.describe(
				'The member ID, or a person URN (urn:li:person:{id}), of the profile to retrieve.',
			),
		projection: z
			.string()
			.optional()
			.describe(
				'Optional projection of fields. Defaults to the lite profile; add headline and vanityName for the basic profile (requires r_basicprofile).',
			),
	})
	.describe(
		'Retrieve a LinkedIn member profile by person ID via /v2/people/(id:{id}). Scope: r_basicprofile. LinkedIn restricts lookups of other members to approved developers.',
	);

const PostVisibility = z
	.enum(['PUBLIC', 'CONNECTIONS', 'LOGGED_IN'])
	.optional()
	.describe(
		'Who can see the post: PUBLIC (anyone), CONNECTIONS (1st-degree network) or LOGGED_IN (signed-in members). Defaults to PUBLIC.',
	);

const PublishedOnly = z
	.enum(['PUBLISHED'])
	.optional()
	.describe(
		'PUBLISHED is the only lifecycle state LinkedIn accepts when creating a post. Defaults to PUBLISHED.',
	);

const CreatePostInputSchema = z
	.object({
		author: Urn.describe(
			'Author URN. Use urn:li:person:... to post as a member (w_member_social) or urn:li:organization:... to post as an organization (w_organization_social).',
		),
		commentary: z.string().describe('The text commentary (body) of the post.'),
		visibility: PostVisibility,
		lifecycleState: PublishedOnly,
		isReshareDisabledByAuthor: z
			.boolean()
			.optional()
			.describe('When true, other members cannot reshare this post.'),
		article_url: z
			.string()
			.optional()
			.describe('Optional URL to attach as article content with the post.'),
		article_title: z
			.string()
			.max(400)
			.optional()
			.describe(
				'Title for the attached article, under 400 characters. Required with article_url: LinkedIn does not scrape the URL.',
			),
		article_description: z
			.string()
			.optional()
			.describe('Description for the attached article. Requires article_url.'),
		article_thumbnail: ImageUrn.optional().describe(
			'Image URN (urn:li:image:...) for the article thumbnail, from images.initializeUpload. Requires article_url.',
		),
		image_urn: Urn.optional().describe(
			'Optional media URN to attach (urn:li:image:... from images.initializeUpload).',
		),
		image_alt_text: z
			.string()
			.optional()
			.describe('Alt text for the attached image. Requires image_urn.'),
	})
	.refine((data) => !data.image_alt_text || !!data.image_urn, {
		message: 'image_alt_text requires image_urn.',
	})
	.refine((data) => !(data.article_url && data.image_urn), {
		message:
			'A post can attach either an article (article_url) or an image (image_urn), not both.',
	})
	.refine((data) => !data.article_url || !!data.article_title, {
		message:
			'article_title is required with article_url: the Posts API does not scrape article URLs.',
	})
	.refine(
		(data) =>
			!!data.article_url ||
			!(
				data.article_title ||
				data.article_description ||
				data.article_thumbnail
			),
		{
			message:
				'article_title, article_description and article_thumbnail require article_url.',
		},
	)
	.describe(
		'Create a LinkedIn post for a member or organization via the Posts API (/rest/posts).',
	);

const CreateArticleShareInputSchema = z
	.object({
		authorUrn: Urn.describe(
			'Author URN, e.g. urn:li:person:... (w_member_social) or urn:li:organization:... (w_organization_social).',
		),
		text: z
			.string()
			.optional()
			.describe('Optional commentary to include alongside the shared URL.'),
		article_url: z.string().describe('The URL to share as an article.'),
		article_title: z
			.string()
			.max(400)
			.describe(
				'Title for the article, under 400 characters. Required: the Posts API does not scrape the URL.',
			),
		article_description: z
			.string()
			.optional()
			.describe('Optional description for the article.'),
		article_thumbnail: ImageUrn.optional().describe(
			'Optional thumbnail as an image URN (urn:li:image:...) from images.initializeUpload. The Posts API does not accept a thumbnail URL.',
		),
		visibility: z
			.enum(['PUBLIC', 'CONNECTIONS'])
			.optional()
			.describe('Visibility of the share. Defaults to PUBLIC.'),
		lifecycleState: PublishedOnly,
	})
	.describe(
		'Create an article (URL) post on LinkedIn. Now sent to the Posts API (/rest/posts); the legacy /v2/ugcPosts call it used is replaced.',
	);

const ViewContext = z
	.enum(['READER', 'AUTHOR'])
	.optional()
	.describe(
		"READER (default) returns the post as a reader sees it; AUTHOR includes the author's view, e.g. drafts and failed publishes.",
	);

const GetPostContentInputSchema = z
	.object({
		post_urn: z
			.string()
			.describe(
				'The post URN (urn:li:share:... or urn:li:ugcPost:...) whose content to retrieve.',
			),
		view_context: ViewContext,
	})
	.describe(
		'Retrieve a LinkedIn post by URN. Scopes: r_organization_social for organization posts; member posts need r_member_social, which LinkedIn no longer grants to new apps.',
	);

const ListPostsInputSchema = z
	.object({
		author: Urn.describe(
			'Author URN whose posts to list, e.g. urn:li:organization:2414183.',
		),
		start: StartInput,
		count: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Posts per page, up to 100. LinkedIn defaults to 10.'),
		sort_by: z
			.enum(['LAST_MODIFIED', 'CREATED'])
			.optional()
			.describe('Sort order. LinkedIn defaults to LAST_MODIFIED.'),
		view_context: ViewContext,
	})
	.describe(
		'List posts by an author (organization or member). Scopes: r_organization_social for organizations; member authors need r_member_social, which LinkedIn no longer grants to new apps.',
	);

const DeletePostInputSchema = z
	.object({
		post_id: z
			.string()
			.describe(
				'The post URN (urn:li:share:... or urn:li:ugcPost:...) to delete. Idempotent: LinkedIn returns 204 even if already deleted.',
			),
	})
	.describe(
		'Delete a LinkedIn post via the Posts API. Scopes: w_member_social or w_organization_social.',
	);

const DeleteSharePostInputSchema = z
	.object({
		share_id: z
			.string()
			.describe(
				'The share ID (e.g. 6844785523593134080) or share URN (urn:li:share:...) to delete.',
			),
	})
	.describe(
		'Delete a LinkedIn share. Now sent to the Posts API (DELETE /rest/posts/{share URN}); the retired /v2/shares call it used is replaced.',
	);

const DeleteUgcPostInputSchema = z
	.object({
		ugc_post_urn: z
			.string()
			.describe(
				'The UGC post URN (e.g. urn:li:ugcPost:12345) or its numeric ID to delete.',
			),
	})
	.describe(
		'Delete a UGC post. Now sent to the Posts API (DELETE /rest/posts/{ugcPost URN}); the legacy /v2/ugcPosts call it used is replaced.',
	);

const CreateCommentInputSchema = z
	.object({
		commented_on_urn: z
			.string()
			.describe(
				'URN of what is being commented on: a post (urn:li:share:..., urn:li:ugcPost:..., urn:li:activity:...) or, for a reply, the parent comment URN (urn:li:comment:(...)).',
			),
		actor: Urn.describe(
			'URN of the member or organization posting the comment, e.g. urn:li:person:... or urn:li:organization:....',
		),
		message: z.string().describe('The text of the comment.'),
	})
	.describe(
		'Create a comment, or a reply to a comment, on a LinkedIn post. Scopes: w_member_social or w_organization_social per the Posts API. The 202611 Comments reference lists the Community Management *_feed scopes instead; which it enforces is unconfirmed.',
	);

const ListCommentsInputSchema = z
	.object({
		entity_urn: z
			.string()
			.describe(
				'URN of the post (urn:li:share:..., urn:li:ugcPost:..., urn:li:activity:...) or comment whose comments to list.',
			),
		start: StartInput,
		count: CountInput,
	})
	.describe(
		'List comments on a LinkedIn post or comment. Scope: r_organization_social for organization posts per the Posts API. The 202611 Comments reference lists the Community Management *_feed scopes instead; which it enforces is unconfirmed.',
	);

const ListReactionsInputSchema = z
	.object({
		entity_urn: z
			.string()
			.describe(
				'URN of the entity (share, UGC post, activity or comment) whose reactions to list.',
			),
		sort: z
			.enum(['REVERSE_CHRONOLOGICAL', 'CHRONOLOGICAL', 'RELEVANCE'])
			.optional()
			.describe(
				'Sort order. Defaults to REVERSE_CHRONOLOGICAL (newest first).',
			),
		start: StartInput,
		count: CountInput,
	})
	.describe(
		'List reactions (LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION, ENTERTAINMENT) on a LinkedIn entity via the Reactions API. Scope: r_organization_social for organization posts.',
	);

const GetImageInputSchema = z
	.object({
		image_urn: z
			.string()
			.describe(
				'The image URN (e.g. urn:li:image:C4E10AQFn10iWtKexVA) whose details to retrieve.',
			),
	})
	.describe(
		'Retrieve details of a single LinkedIn image by its URN. Scopes: w_organization_social or rw_ads (w_member_social alone cannot read images).',
	);

const AssociatedAccount = z
	.string()
	.regex(
		/^urn:li:sponsoredAccount:/,
		'Must be an ad account URN (urn:li:sponsoredAccount:...).',
	);

const GetImagesInputSchema = z
	.object({
		urns: z
			.array(z.string())
			.optional()
			.describe('Image URNs to fetch in one batch request.'),
		associated_account: AssociatedAccount.optional().describe(
			'Ad account URN (urn:li:sponsoredAccount:...) whose media-library images to list, newest first. LinkedIn has no finder by member or organization owner.',
		),
		start: StartInput,
		count: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Images per page with associated_account, up to 1,000. LinkedIn defaults to 10.',
			),
	})
	.refine(
		(data) =>
			!!(data.associated_account || (data.urns && data.urns.length > 0)),
		{
			message:
				'getImages requires a non-empty urns list or associated_account (LinkedIn has no finder by owner).',
		},
	)
	.describe(
		'Retrieve LinkedIn image metadata (download URLs, status) for a batch of URNs or for an ad account media library. Scopes: w_organization_social or rw_ads.',
	);

const InitializeImageUploadInputSchema = z
	.object({
		owner: Urn.describe(
			'Owner URN that will own the uploaded image, e.g. urn:li:person:... or urn:li:organization:....',
		),
	})
	.describe(
		'Initialize a LinkedIn image upload and return a presigned upload URL plus the image URN. Scopes: w_member_social, w_organization_social or rw_ads.',
	);

const RegisterImageUploadInputSchema = z
	.object({
		owner: Urn.describe(
			'Owner URN for the image, e.g. urn:li:person:... or urn:li:organization:....',
		),
	})
	.describe(
		'Start an image upload. Now sent to the Images API (/rest/images?action=initializeUpload), which LinkedIn says replaces the Assets API registerUpload call; returns the same shape as images.initializeUpload.',
	);

const GetVideosInputSchema = z
	.object({
		video_urn: z
			.string()
			.optional()
			.describe('A single video URN to retrieve.'),
		urns: z
			.array(z.string())
			.optional()
			.describe('Video URNs to fetch in one batch request.'),
		associated_account: AssociatedAccount.optional().describe(
			'Ad account URN (urn:li:sponsoredAccount:...) whose media-library videos to list, newest first. LinkedIn has no finder by member or organization owner.',
		),
		start: StartInput,
		count: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Videos per page with associated_account, up to 1,000. LinkedIn defaults to 10.',
			),
	})
	.refine(
		(data) =>
			!!(
				data.video_urn ||
				data.associated_account ||
				(data.urns && data.urns.length > 0)
			),
		{
			message:
				'getVideos requires video_urn, a non-empty urns list, or associated_account (LinkedIn has no finder by owner).',
		},
	)
	.describe(
		'Retrieve LinkedIn video metadata (status, duration, download URL) for URNs or for an ad account media library. Scopes: w_organization_social, r_ads or rw_ads.',
	);

const OrganizationRole = z.enum([
	'ADMINISTRATOR',
	'DIRECT_SPONSORED_CONTENT_POSTER',
	'RECRUITING_POSTER',
	'LEAD_CAPTURE_ADMINISTRATOR',
	'LEAD_GEN_FORMS_MANAGER',
	'ANALYST',
	'CURATOR',
	'CONTENT_ADMINISTRATOR',
]);

const GetCompanyInfoInputSchema = z
	.object({
		role: z
			.union([OrganizationRole, z.array(OrganizationRole).max(1)])
			.optional()
			.describe(
				'Only return this role, e.g. ADMINISTRATOR. LinkedIn filters on one role per request; a one-item array is accepted.',
			),
		state: z
			.enum(['APPROVED', 'REQUESTED', 'REJECTED', 'REVOKED'])
			.optional()
			.describe('Only return roles in this state. Defaults to APPROVED.'),
		start: StartInput,
		count: CountInput,
	})
	.describe(
		'List the organizations where the authenticated member holds a role (organization ACLs). Scopes: r_organization_admin or rw_organization_admin.',
	);

const OrganizationUrnInput = Urn.describe(
	'The organization URN, e.g. urn:li:organization:2414183.',
);

const GetNetworkSizeInputSchema = z
	.object({
		organization_urn: OrganizationUrnInput,
	})
	.describe(
		"Retrieve an organization's total follower count via the networkSizes API. Scope: rw_organization_admin.",
	);

const GetFollowerStatsInputSchema = z
	.object({
		organization_urn: OrganizationUrnInput,
		time_integrated: TimeRangeInput.describe(
			'Optional time range. Without it, LinkedIn returns lifetime follower counts by seniority, industry, function, region and more; with it, daily, weekly or monthly follower gains (last 12 months, up to 2 days ago).',
		),
		time_granularity: z
			.enum(['DAY', 'WEEK', 'MONTH'])
			.optional()
			.describe('Bucket size for a time range. Defaults to DAY.'),
	})
	.refine(
		(data) => !data.time_integrated || data.time_integrated.start !== undefined,
		{
			message:
				'time_integrated needs start for follower statistics (LinkedIn requires timeRange.start).',
		},
	)
	.describe(
		"Retrieve an organization's follower statistics: lifetime follower demographics or follower gains over time. Scope: rw_organization_admin.",
	);

const GetOrgPageStatsInputSchema = z
	.object({
		organization_urn: OrganizationUrnInput,
		time_integrated: TimeRangeInput.describe(
			'Optional time range. Without it, LinkedIn returns lifetime statistics broken down by region, industry, function and more.',
		),
		time_granularity: z
			.enum(['DAY', 'MONTH'])
			.optional()
			.describe('Bucket size for a time range. Defaults to DAY.'),
		start: StartInput,
		count: CountInput,
	})
	.describe(
		'Retrieve page statistics (page views, custom button clicks) for a LinkedIn organization. Scope: rw_organization_admin.',
	);

const GetShareStatsInputSchema = z
	.object({
		organization_urn: OrganizationUrnInput,
		time_integrated: TimeRangeInput.describe(
			'Optional time range. Without it, LinkedIn returns lifetime totals (organic only, rolling 12 months). Cannot be combined with shares or ugc_posts.',
		),
		time_granularity: z
			.enum(['DAY', 'MONTH'])
			.optional()
			.describe('Bucket size for a time range. Defaults to DAY.'),
		shares: z
			.array(z.string())
			.optional()
			.describe(
				'Share URNs (urn:li:share:...) to return per-post statistics for.',
			),
		ugc_posts: z
			.array(z.string())
			.optional()
			.describe(
				'UGC post URNs (urn:li:ugcPost:...) to return per-post statistics for.',
			),
	})
	.refine(
		(data) =>
			!(
				data.time_integrated &&
				((data.shares?.length ?? 0) > 0 || (data.ugc_posts?.length ?? 0) > 0)
			),
		{
			message:
				'LinkedIn does not support time-bound statistics for specific shares or UGC posts.',
		},
	)
	.describe(
		'Retrieve organic share statistics (impressions, clicks, reactions, comments, shares, engagement) for an organization or for specific posts. Scope: rw_organization_admin.',
	);

const GetAdTargetingFacetsInputSchema = z
	.object({})
	.describe(
		'List the ad targeting facets (locations, industries, titles, skills, ...) and the finders each supports. Needs the Advertising API product.',
	);

const FacetValues = z.record(z.string(), z.array(z.string()));

const TargetingCriteria = z
	.object({
		include: z
			.object({
				and: z
					.array(
						z.object({
							or: FacetValues.describe(
								'Facet URN to the values that match, e.g. { "urn:li:adTargetingFacet:locations": ["urn:li:geo:102221843"] }.',
							),
						}),
					)
					.min(1),
			})
			.describe('Every and-clause must match; within a clause, any value.'),
		exclude: z
			.object({ or: FacetValues })
			.optional()
			.describe('Members matching any of these values are excluded.'),
	})
	.describe(
		'A targetingCriteria object, e.g. { include: { and: [ { or: { "urn:li:adTargetingFacet:locations": ["urn:li:geo:102221843"] } } ] } }.',
	);

const GetAudienceCountsInputSchema = z
	.object({
		target: TargetingCriteria,
	})
	.describe(
		'Estimate the audience size for ad targeting criteria (q=targetingCriteriaV2). LinkedIn returns 0 below 300 members. Needs the Advertising API product.',
	);

const SearchAdTargetingEntitiesInputSchema = z
	.object({
		query: z.string().describe('Partial text to match, e.g. "softw".'),
		facet: z
			.string()
			.optional()
			.describe(
				'Facet to search: a facet name such as locations, titles, industries or skills, or a facet URN (urn:li:adTargetingFacet:locations). Required unless type is set.',
			),
		type: z
			.string()
			.optional()
			.describe(
				'Older name for facet, kept for existing callers. Used only when facet is not set.',
			),
		entity_type: z
			.enum([
				'AGE',
				'COMPANY',
				'COMPANY_SIZE',
				'DEGREE',
				'FIELD_OF_STUDY',
				'FUNCTION',
				'GENDER',
				'GROUP',
				'INDUSTRY',
				'INTEREST',
				'LOCALE',
				'SCHOOL',
				'SENIORITY',
				'SKILL',
				'TITLE',
				'YEARS_OF_EXPERIENCE',
				'MEMBER_BEHAVIOR',
			])
			.optional()
			.describe('Only return entities of this type.'),
		locale: z
			.object({
				language: z
					.string()
					.describe('Lowercase ISO-639 language code, e.g. en.'),
				country: z
					.string()
					.describe('Uppercase ISO-3166 country code, e.g. US.'),
			})
			.optional()
			.describe('Language for entity names. LinkedIn defaults to en_US.'),
	})
	.refine((data) => !!(data.facet ?? data.type)?.trim(), {
		message: 'searchTargetingEntities requires facet (e.g. "locations").',
	})
	.describe(
		'Search ad targeting entities (locations, titles, industries, skills, ...) by typeahead within one facet. Needs the Advertising API product.',
	);

const AdSortOrder = z
	.enum(['ASCENDING', 'DESCENDING'])
	.optional()
	.describe('Sort by ID. LinkedIn defaults to ASCENDING.');

const PageSize = z
	.number()
	.int()
	.min(1)
	.max(1000)
	.optional()
	.describe('Results per page, up to 1,000.');

const PageToken = z
	.string()
	.optional()
	.describe('metadata.nextPageToken from the previous page.');

const ListAdAccountsInputSchema = z
	.object({
		status: z
			.array(
				z.enum(['ACTIVE', 'DRAFT', 'CANCELED', 'PENDING_DELETION', 'REMOVED']),
			)
			.optional()
			.describe('Only return accounts in these statuses.'),
		type: z
			.array(z.enum(['BUSINESS', 'ENTERPRISE']))
			.optional()
			.describe('Only return accounts of these types.'),
		page_size: PageSize,
		page_token: PageToken,
		sort_order: AdSortOrder,
	})
	.describe(
		'List the ad accounts the authenticated member can access. Scope: r_ads (or rw_ads).',
	);

const CampaignStatus = z.enum([
	'ACTIVE',
	'PAUSED',
	'ARCHIVED',
	'COMPLETED',
	'CANCELED',
	'DRAFT',
	'PENDING_DELETION',
	'REMOVED',
]);

const AdAccountInput = z
	.string()
	.describe(
		'Ad account ID (e.g. 507404993) or URN (urn:li:sponsoredAccount:507404993).',
	);

const ListAdCampaignsInputSchema = z
	.object({
		ad_account: AdAccountInput,
		status: z
			.array(CampaignStatus)
			.optional()
			.describe(
				'Only return campaigns in these statuses. Defaults to every status except PENDING_DELETION and REMOVED, since LinkedIn requires a search criterion.',
			),
		type: z
			.array(
				z.enum([
					'TEXT_AD',
					'SPONSORED_UPDATES',
					'SPONSORED_INMAILS',
					'DYNAMIC',
				]),
			)
			.optional()
			.describe('Only return campaigns of these types.'),
		campaign_group: z
			.array(z.string())
			.optional()
			.describe(
				'Only return campaigns in these campaign groups (urn:li:sponsoredCampaignGroup:...).',
			),
		page_size: PageSize,
		page_token: PageToken,
		sort_order: AdSortOrder,
	})
	.describe('List the campaigns in an ad account. Scope: r_ads (or rw_ads).');

const DateInput = z.object({
	year: z.number().int().describe('Four-digit year.'),
	month: z.number().int().min(1).max(12).describe('Month, 1-12.'),
	day: z.number().int().min(1).max(31).describe('Day of the month.'),
});

const GetAdAnalyticsInputSchema = z
	.object({
		pivot: z
			.enum([
				'COMPANY',
				'ACCOUNT',
				'SHARE',
				'CAMPAIGN',
				'CREATIVE',
				'CAMPAIGN_GROUP',
				'CONVERSION',
				'CONVERSATION_NODE',
				'CONVERSATION_NODE_OPTION_INDEX',
				'SERVING_LOCATION',
				'CARD_INDEX',
				'MEMBER_COMPANY_SIZE',
				'MEMBER_INDUSTRY',
				'MEMBER_SENIORITY',
				'MEMBER_JOB_TITLE',
				'MEMBER_JOB_FUNCTION',
				'MEMBER_COUNTRY_V2',
				'MEMBER_REGION_V2',
				'MEMBER_COUNTY',
				'MEMBER_COMPANY',
				'MEMBER_DESIGNATED_MARKET_AREA',
				'PLACEMENT_NAME',
				'IMPRESSION_DEVICE_TYPE',
				'EVENT_STAGE',
			])
			.describe('What each row is grouped by, e.g. CAMPAIGN or CREATIVE.'),
		time_granularity: z
			.enum(['ALL', 'DAILY', 'MONTHLY', 'YEARLY'])
			.describe(
				'ALL for one row per pivot value, or DAILY/MONTHLY/YEARLY rows.',
			),
		date_range: z
			.object({
				start: DateInput.describe('Inclusive start date.'),
				end: DateInput.optional().describe(
					'Inclusive end date. Open-ended when unset.',
				),
			})
			.describe('Reporting date range.'),
		accounts: z
			.array(z.string())
			.optional()
			.describe(
				'Ad account IDs or URNs (urn:li:sponsoredAccount:...) to report on.',
			),
		campaigns: z
			.array(z.string())
			.optional()
			.describe(
				'Campaign IDs or URNs (urn:li:sponsoredCampaign:...) to report on.',
			),
		campaign_groups: z
			.array(z.string())
			.optional()
			.describe(
				'Campaign group IDs or URNs (urn:li:sponsoredCampaignGroup:...) to report on.',
			),
		fields: z
			.array(z.string())
			.max(20)
			.optional()
			.describe(
				'Metrics to return, up to 20 (e.g. impressions, clicks, costInLocalCurrency, dateRange, pivotValues). Without it LinkedIn returns impressions and clicks; list dateRange and pivotValues to keep them.',
			),
	})
	.refine(
		(data) =>
			(data.accounts?.length ?? 0) > 0 ||
			(data.campaigns?.length ?? 0) > 0 ||
			(data.campaign_groups?.length ?? 0) > 0,
		{
			message:
				'getAnalytics requires at least one of accounts, campaigns or campaign_groups.',
		},
	)
	.describe(
		'Retrieve ad performance (impressions, clicks, spend, conversions) for accounts, campaign groups or campaigns, grouped by one pivot. Scope: r_ads_reporting.',
	);

export const LinkedInEndpointInputSchemas = {
	GetMyInfo: GetMyInfoInputSchema,
	GetPerson: GetPersonInputSchema,
	CreatePost: CreatePostInputSchema,
	CreateArticleShare: CreateArticleShareInputSchema,
	GetPostContent: GetPostContentInputSchema,
	ListPosts: ListPostsInputSchema,
	DeletePost: DeletePostInputSchema,
	DeleteSharePost: DeleteSharePostInputSchema,
	DeleteUgcPost: DeleteUgcPostInputSchema,
	CreateComment: CreateCommentInputSchema,
	ListComments: ListCommentsInputSchema,
	ListReactions: ListReactionsInputSchema,
	GetImage: GetImageInputSchema,
	GetImages: GetImagesInputSchema,
	InitializeImageUpload: InitializeImageUploadInputSchema,
	RegisterImageUpload: RegisterImageUploadInputSchema,
	GetVideos: GetVideosInputSchema,
	GetCompanyInfo: GetCompanyInfoInputSchema,
	GetNetworkSize: GetNetworkSizeInputSchema,
	GetFollowerStats: GetFollowerStatsInputSchema,
	GetOrgPageStats: GetOrgPageStatsInputSchema,
	GetShareStats: GetShareStatsInputSchema,
	GetAdTargetingFacets: GetAdTargetingFacetsInputSchema,
	GetAudienceCounts: GetAudienceCountsInputSchema,
	SearchAdTargetingEntities: SearchAdTargetingEntitiesInputSchema,
	ListAdAccounts: ListAdAccountsInputSchema,
	ListAdCampaigns: ListAdCampaignsInputSchema,
	GetAdAnalytics: GetAdAnalyticsInputSchema,
} as const;

export type LinkedInEndpointInputs = {
	[K in keyof typeof LinkedInEndpointInputSchemas]: z.infer<
		(typeof LinkedInEndpointInputSchemas)[K]
	>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Outputs
// ─────────────────────────────────────────────────────────────────────────────

const GetMyInfoOutputSchema = z
	.object({
		sub: z.string().optional().describe('The member ID (OIDC subject).'),
		id: z.string().optional(),
		name: z.string().nullable().optional(),
		given_name: z.string().nullable().optional(),
		family_name: z.string().nullable().optional(),
		picture: z.string().nullable().optional(),
		email: z.string().nullable().optional(),
		email_verified: z.boolean().nullable().optional(),
		locale: z.string().nullable().optional().describe('e.g. "en-US".'),
		vanityName: z.string().optional(),
		headline: z.string().optional(),
	})
	.loose()
	.describe('The authenticated LinkedIn member (OpenID Connect userinfo).');

const LocalizedString = z
	.object({
		localized: z.record(z.string(), z.string()).optional(),
		preferredLocale: z
			.object({
				country: z.string().optional(),
				language: z.string().optional(),
			})
			.loose()
			.optional(),
	})
	.loose();

const PersonProfileSchema = z
	.object({
		id: z.string().describe('The member ID.'),
		localizedFirstName: z.string().optional(),
		localizedLastName: z.string().optional(),
		localizedHeadline: z.string().optional(),
		vanityName: z.string().optional(),
		firstName: LocalizedString.optional(),
		lastName: LocalizedString.optional(),
		headline: LocalizedString.optional(),
		profilePicture: z
			.object({
				displayImage: z
					.string()
					.optional()
					.describe('Digital media asset URN of the profile photo.'),
			})
			.loose()
			.optional(),
	})
	.loose();

const CreatedPostOutputSchema = z
	.object({
		id: z
			.string()
			.describe(
				'URN of the new post (urn:li:share:... or urn:li:ugcPost:...), from the x-restli-id header.',
			),
	})
	.describe('Result of creating a LinkedIn post.');

const PostSchema = z
	.object({
		id: z
			.string()
			.describe('The post URN (urn:li:share:... or urn:li:ugcPost:...).'),
		author: z.string().optional(),
		commentary: z.string().optional(),
		visibility: z
			.string()
			.optional()
			.describe('PUBLIC, CONNECTIONS, LOGGED_IN or CONTAINER.'),
		lifecycleState: z
			.string()
			.optional()
			.describe('PUBLISHED, DRAFT, PUBLISH_REQUESTED or PUBLISH_FAILED.'),
		lifecycleStateInfo: z.record(z.string(), z.unknown()).optional(),
		distribution: z
			.object({
				feedDistribution: z.string().optional(),
				targetEntities: z.array(z.record(z.string(), z.unknown())).optional(),
				thirdPartyDistributionChannels: z.array(z.unknown()).optional(),
			})
			.loose()
			.optional(),
		content: z
			.record(z.string(), z.unknown())
			.optional()
			.describe('media, article, multiImage, poll, ... depending on the post.'),
		container: z.string().optional(),
		contentLandingPage: z.string().optional(),
		contentCallToActionLabel: z.string().optional(),
		isReshareDisabledByAuthor: z.boolean().optional(),
		reshareContext: z
			.object({ parent: z.string().optional(), root: z.string().optional() })
			.loose()
			.optional(),
		adContext: z.record(z.string(), z.unknown()).optional(),
		createdAt: z.number().optional().describe('Epoch milliseconds.'),
		publishedAt: z.number().optional().describe('Epoch milliseconds.'),
		lastModifiedAt: z.number().optional().describe('Epoch milliseconds.'),
	})
	.loose();

const ListPostsOutputSchema = z
	.object({
		elements: z.array(PostSchema),
		paging: Pagination,
	})
	.loose()
	.describe('A page of posts; paging.links holds the next page link.');

const DeleteResultSchema = z
	.object({
		success: z.boolean().describe('Whether the delete operation completed.'),
	})
	.describe('Result of deleting a post.');

const CommentSchema = z
	.object({
		id: z.string().optional().describe('The comment ID.'),
		commentUrn: z
			.string()
			.optional()
			.describe('Comment URN, usable as the parent of a reply.'),
		actor: z.string().optional(),
		agent: z.string().optional(),
		object: z
			.string()
			.optional()
			.describe('URN of the post that holds the comment.'),
		parentComment: z.string().optional(),
		message: z
			.object({
				text: z.string().optional(),
				attributes: z.array(z.record(z.string(), z.unknown())).optional(),
			})
			.loose()
			.optional()
			.describe('The comment text and any mentions.'),
		content: z.array(z.record(z.string(), z.unknown())).optional(),
		created: AuditStamp.optional(),
		lastModified: AuditStamp.optional(),
		likesSummary: z.record(z.string(), z.unknown()).optional(),
	})
	.loose();

const ListCommentsOutputSchema = z
	.object({
		elements: z.array(CommentSchema),
		paging: Pagination,
	})
	.loose();

const ReactionElementSchema = z
	.object({
		id: z
			.string()
			.optional()
			.describe('Reaction URN, urn:li:reaction:(actor,entity).'),
		reactionType: z
			.string()
			.optional()
			.describe(
				'LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION, ENTERTAINMENT (MAYBE is deprecated).',
			),
		root: z.string().optional().describe('URN of the thread reacted to.'),
		created: AuditStamp.optional().describe('created.actor is who reacted.'),
		lastModified: AuditStamp.optional(),
		deleted: AuditStamp.optional(),
	})
	.loose();

const ListReactionsOutputSchema = z
	.object({
		elements: z.array(ReactionElementSchema),
		paging: Pagination,
	})
	.loose()
	.describe('Reactions on a LinkedIn entity.');

const MediaLibraryMetadata = z
	.object({
		associatedAccount: z.string().optional(),
		assetName: z.string().optional(),
		mediaLibraryStatus: z.string().optional(),
	})
	.loose();

const ImageSchema = z
	.object({
		id: z.string().describe('The image URN.'),
		owner: z.string().optional(),
		status: z
			.string()
			.optional()
			.describe('WAITING_UPLOAD, PROCESSING, AVAILABLE or PROCESSING_FAILED.'),
		downloadUrl: z.string().nullable().optional(),
		downloadUrlExpiresAt: z.number().optional(),
		altText: z.string().optional(),
		aspectRatioHeight: z.number().optional(),
		aspectRatioWidth: z.number().optional(),
		mediaLibraryMetadata: MediaLibraryMetadata.optional(),
	})
	.loose();

const BatchStatuses = z
	.record(z.string(), z.number())
	.optional()
	.describe('Per-URN HTTP status from the batch lookup.');

const BatchErrors = z
	.record(z.string(), z.record(z.string(), z.unknown()))
	.optional()
	.describe('Per-URN errors from the batch lookup, e.g. NOT_FOUND.');

const GetImagesOutputSchema = z
	.object({
		elements: z
			.array(ImageSchema)
			.describe(
				'The images found, in request order for a urns lookup, newest first for an ad account.',
			),
		results: z.record(z.string(), ImageSchema).optional(),
		statuses: BatchStatuses,
		errors: BatchErrors,
		paging: Pagination,
	})
	.loose();

const InitializeImageUploadOutputSchema = z
	.object({
		value: z
			.object({
				image: z
					.string()
					.describe(
						'The new image URN to use when attaching the image to a post.',
					),
				uploadUrl: z
					.string()
					.optional()
					.describe('Presigned URL to PUT the image bytes to.'),
				uploadUrlExpiresAt: z
					.number()
					.optional()
					.describe('Epoch millis when the upload URL expires.'),
			})
			.loose(),
	})
	.loose()
	.describe('Result of initializing an image upload.');

const VideoSchema = z
	.object({
		id: z.string().describe('The video URN.'),
		owner: z.string().optional(),
		status: z
			.string()
			.optional()
			.describe('WAITING_UPLOAD, PROCESSING, AVAILABLE or PROCESSING_FAILED.'),
		processingFailureReason: z.string().optional(),
		downloadUrl: z.string().nullable().optional(),
		downloadUrlExpiresAt: z.number().optional(),
		duration: z.number().optional().describe('Length in milliseconds.'),
		aspectRatioWidth: z.number().optional(),
		aspectRatioHeight: z.number().optional(),
		thumbnail: z.string().optional(),
		captions: z.string().optional(),
		mediaLibraryMetadata: MediaLibraryMetadata.optional(),
	})
	.loose();

const GetVideosOutputSchema = z
	.object({
		elements: z
			.array(VideoSchema)
			.describe(
				'The videos found, in request order for a URN lookup, newest first for an ad account.',
			),
		results: z.record(z.string(), VideoSchema).optional(),
		statuses: BatchStatuses,
		errors: BatchErrors,
		paging: Pagination,
	})
	.loose();

const CompanyAclElementSchema = z
	.object({
		organization: z.string().optional().describe('Organization URN.'),
		roleAssignee: z.string().optional().describe('Person URN.'),
		role: z.string().optional().describe('The role held, e.g. ADMINISTRATOR.'),
		state: z
			.string()
			.optional()
			.describe('APPROVED, REQUESTED, REJECTED or REVOKED.'),
	})
	.loose();

const GetCompanyInfoOutputSchema = z
	.object({
		elements: z.array(CompanyAclElementSchema),
		paging: Pagination,
	})
	.loose();

const GetNetworkSizeOutputSchema = z
	.object({
		firstDegreeSize: z
			.number()
			.optional()
			.describe('Total followers of the organization, as LinkedIn returns it.'),
		totalFollowerCount: z
			.number()
			.optional()
			.describe('Same value as firstDegreeSize, kept for existing callers.'),
	})
	.loose()
	.describe('Follower count for a LinkedIn organization.');

const FollowerCounts = z
	.object({
		organicFollowerCount: z.number().optional(),
		paidFollowerCount: z.number().optional(),
	})
	.loose();

const TimeRangeOutput = z
	.object({ start: z.number().optional(), end: z.number().optional() })
	.loose();

const FollowerStatsElementSchema = z
	.object({
		organizationalEntity: z.string().optional(),
		timeRange: TimeRangeOutput.optional(),
		followerGains: z
			.object({
				organicFollowerGain: z.number().optional(),
				paidFollowerGain: z.number().optional(),
			})
			.loose()
			.optional()
			.describe('Present for time-bound requests.'),
		followerCountsByAssociationType: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
		followerCountsBySeniority: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
		followerCountsByIndustry: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
		followerCountsByFunction: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
		followerCountsByStaffCountRange: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
		followerCountsByGeo: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
		followerCountsByGeoCountry: z
			.array(z.object({ followerCounts: FollowerCounts.optional() }).loose())
			.optional(),
	})
	.loose();

const GetFollowerStatsOutputSchema = z
	.object({
		elements: z.array(FollowerStatsElementSchema),
		paging: Pagination,
	})
	.loose();

const PageStatsElementSchema = z
	.object({
		organization: z.string().optional(),
		timeRange: TimeRangeOutput.optional(),
		totalPageStatistics: z
			.record(z.string(), z.unknown())
			.optional()
			.describe('views (allPageViews, careersPageViews, ...) and clicks.'),
	})
	.loose();

const GetOrgPageStatsOutputSchema = z
	.object({
		elements: z
			.array(PageStatsElementSchema)
			.describe('Page statistics entries.'),
		paging: Pagination,
	})
	.loose();

const ShareStatsElementSchema = z
	.object({
		organizationalEntity: z.string().optional(),
		share: z.string().optional(),
		ugcPost: z.string().optional(),
		timeRange: TimeRangeOutput.optional(),
		totalShareStatistics: z
			.object({
				impressionCount: z.number().optional(),
				uniqueImpressionsCount: z.number().optional(),
				clickCount: z.number().optional(),
				likeCount: z.number().optional(),
				commentCount: z.number().optional(),
				shareCount: z.number().optional(),
				engagement: z.number().optional(),
			})
			.loose()
			.optional(),
	})
	.loose();

const GetShareStatsOutputSchema = z
	.object({
		elements: z
			.array(ShareStatsElementSchema)
			.describe(
				'Share statistics entries. Posts with no activity are left out and have counts of 0.',
			),
		paging: Pagination,
	})
	.loose();

const GetAdTargetingFacetsOutputSchema = z
	.object({
		elements: z.array(
			z
				.object({
					facetName: z.string().optional(),
					adTargetingFacetUrn: z.string().optional(),
					entityTypes: z.array(z.string()).optional(),
					availableEntityFinders: z
						.array(z.string())
						.optional()
						.describe('e.g. AD_TARGETING_FACET, TYPEAHEAD, SIMILAR_ENTITIES.'),
				})
				.loose(),
		),
		paging: Pagination,
	})
	.loose();

const GetAudienceCountsOutputSchema = z
	.object({
		elements: z.array(
			z
				.object({
					total: z
						.number()
						.optional()
						.describe('Audience size; 0 when below 300 members.'),
					active: z
						.number()
						.optional()
						.describe('Members more likely to visit LinkedIn.'),
				})
				.loose(),
		),
		paging: Pagination,
	})
	.loose();

const SearchAdTargetingEntitiesOutputSchema = z
	.object({
		elements: z.array(
			z
				.object({
					urn: z.string().optional(),
					name: z.string().optional(),
					facetUrn: z.string().optional(),
				})
				.loose(),
		),
		paging: Pagination,
	})
	.loose();

const CursorMetadata = z
	.object({
		nextPageToken: z
			.string()
			.optional()
			.describe(
				'Pass as page_token for the next page; absent on the last page.',
			),
	})
	.loose()
	.optional();

const Money = z
	.object({
		amount: z.string().optional(),
		currencyCode: z.string().optional(),
	})
	.loose();

const AdAccountSchema = z
	.object({
		id: z.number().optional(),
		name: z.string().optional(),
		currency: z.string().optional(),
		status: z.string().optional(),
		type: z.string().optional(),
		reference: z
			.string()
			.optional()
			.describe('Organization or person URN that owns the account.'),
		test: z.boolean().optional(),
		servingStatuses: z.array(z.string()).optional(),
		changeAuditStamps: z.record(z.string(), z.unknown()).optional(),
		version: z.record(z.string(), z.unknown()).optional(),
	})
	.loose();

const ListAdAccountsOutputSchema = z
	.object({
		elements: z.array(AdAccountSchema),
		metadata: CursorMetadata,
	})
	.loose();

const CampaignSchema = z
	.object({
		id: z.number().optional(),
		name: z.string().optional(),
		account: z.string().optional(),
		campaignGroup: z.string().optional(),
		status: z.string().optional(),
		type: z.string().optional(),
		costType: z.string().optional(),
		dailyBudget: Money.optional(),
		totalBudget: Money.optional(),
		unitCost: Money.optional(),
		runSchedule: TimeRangeOutput.optional(),
		targetingCriteria: z.record(z.string(), z.unknown()).optional(),
		locale: z.record(z.string(), z.unknown()).optional(),
		servingStatuses: z.array(z.string()).optional(),
		test: z.boolean().optional(),
		changeAuditStamps: z.record(z.string(), z.unknown()).optional(),
	})
	.loose();

const ListAdCampaignsOutputSchema = z
	.object({
		elements: z.array(CampaignSchema),
		metadata: CursorMetadata,
	})
	.loose();

const AnalyticsDate = z
	.object({
		year: z.number().optional(),
		month: z.number().optional(),
		day: z.number().optional(),
	})
	.loose();

const GetAdAnalyticsOutputSchema = z
	.object({
		elements: z.array(
			z
				.object({
					pivotValues: z.array(z.string()).optional(),
					dateRange: z
						.object({
							start: AnalyticsDate.optional(),
							end: AnalyticsDate.optional(),
						})
						.loose()
						.optional(),
					impressions: z.number().optional(),
					clicks: z.number().optional(),
					costInLocalCurrency: z
						.string()
						.optional()
						.describe('Spend as a decimal string.'),
				})
				.loose(),
		),
		paging: Pagination,
	})
	.loose()
	.describe('Ad analytics rows (up to 15,000; LinkedIn does not page them).');

export const LinkedInEndpointOutputSchemas = {
	GetMyInfo: GetMyInfoOutputSchema,
	GetPerson: PersonProfileSchema,
	CreatePost: CreatedPostOutputSchema,
	CreateArticleShare: CreatedPostOutputSchema,
	GetPostContent: PostSchema,
	ListPosts: ListPostsOutputSchema,
	DeletePost: DeleteResultSchema,
	DeleteSharePost: DeleteResultSchema,
	DeleteUgcPost: DeleteResultSchema,
	CreateComment: CommentSchema,
	ListComments: ListCommentsOutputSchema,
	ListReactions: ListReactionsOutputSchema,
	GetImage: ImageSchema,
	GetImages: GetImagesOutputSchema,
	InitializeImageUpload: InitializeImageUploadOutputSchema,
	RegisterImageUpload: InitializeImageUploadOutputSchema,
	GetVideos: GetVideosOutputSchema,
	GetCompanyInfo: GetCompanyInfoOutputSchema,
	GetNetworkSize: GetNetworkSizeOutputSchema,
	GetFollowerStats: GetFollowerStatsOutputSchema,
	GetOrgPageStats: GetOrgPageStatsOutputSchema,
	GetShareStats: GetShareStatsOutputSchema,
	GetAdTargetingFacets: GetAdTargetingFacetsOutputSchema,
	GetAudienceCounts: GetAudienceCountsOutputSchema,
	SearchAdTargetingEntities: SearchAdTargetingEntitiesOutputSchema,
	ListAdAccounts: ListAdAccountsOutputSchema,
	ListAdCampaigns: ListAdCampaignsOutputSchema,
	GetAdAnalytics: GetAdAnalyticsOutputSchema,
} as const;

export type LinkedInEndpointOutputs = {
	[K in keyof typeof LinkedInEndpointOutputSchemas]: z.infer<
		(typeof LinkedInEndpointOutputSchemas)[K]
	>;
};
