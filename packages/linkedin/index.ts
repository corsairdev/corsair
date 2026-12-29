import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';

import {
	AdsEndpoints,
	CommentsEndpoints,
	ImagesEndpoints,
	OrganizationsEndpoints,
	PostsEndpoints,
	ProfileEndpoints,
	ReactionsEndpoints,
	VideosEndpoints,
} from './endpoints/index';
import type {
	LinkedInEndpointInputs,
	LinkedInEndpointOutputs,
} from './endpoints/types';
import {
	LinkedInEndpointInputSchemas,
	LinkedInEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LinkedInSchema } from './schema';

export const linkedinAuthConfig = {
	oauth_2: {
		// client_id and client_secret are provided by the base framework and must not
		// be declared in the integration array.
		integration: [] as const,
	},
	managed: {
		integration: [] as const,
	},
} as const satisfies PluginAuthConfig;

type LinkedInEndpoint<K extends keyof LinkedInEndpointOutputs> =
	CorsairEndpoint<
		LinkedInContext,
		LinkedInEndpointInputs[K],
		LinkedInEndpointOutputs[K]
	>;

export type LinkedInEndpoints = {
	GetMyInfo: LinkedInEndpoint<'GetMyInfo'>;
	GetPerson: LinkedInEndpoint<'GetPerson'>;
	CreatePost: LinkedInEndpoint<'CreatePost'>;
	CreateArticleShare: LinkedInEndpoint<'CreateArticleShare'>;
	GetPostContent: LinkedInEndpoint<'GetPostContent'>;
	ListPosts: LinkedInEndpoint<'ListPosts'>;
	DeletePost: LinkedInEndpoint<'DeletePost'>;
	DeleteSharePost: LinkedInEndpoint<'DeleteSharePost'>;
	DeleteUgcPost: LinkedInEndpoint<'DeleteUgcPost'>;
	CreateComment: LinkedInEndpoint<'CreateComment'>;
	ListComments: LinkedInEndpoint<'ListComments'>;
	ListReactions: LinkedInEndpoint<'ListReactions'>;
	GetImage: LinkedInEndpoint<'GetImage'>;
	GetImages: LinkedInEndpoint<'GetImages'>;
	InitializeImageUpload: LinkedInEndpoint<'InitializeImageUpload'>;
	RegisterImageUpload: LinkedInEndpoint<'RegisterImageUpload'>;
	GetVideos: LinkedInEndpoint<'GetVideos'>;
	GetCompanyInfo: LinkedInEndpoint<'GetCompanyInfo'>;
	GetNetworkSize: LinkedInEndpoint<'GetNetworkSize'>;
	GetFollowerStats: LinkedInEndpoint<'GetFollowerStats'>;
	GetOrgPageStats: LinkedInEndpoint<'GetOrgPageStats'>;
	GetShareStats: LinkedInEndpoint<'GetShareStats'>;
	GetAdTargetingFacets: LinkedInEndpoint<'GetAdTargetingFacets'>;
	GetAudienceCounts: LinkedInEndpoint<'GetAudienceCounts'>;
	SearchAdTargetingEntities: LinkedInEndpoint<'SearchAdTargetingEntities'>;
	ListAdAccounts: LinkedInEndpoint<'ListAdAccounts'>;
	ListAdCampaigns: LinkedInEndpoint<'ListAdCampaigns'>;
	GetAdAnalytics: LinkedInEndpoint<'GetAdAnalytics'>;
};

export const LinkedInEndpointsNested = {
	profile: {
		getMyInfo: ProfileEndpoints.getMyInfo,
		getPerson: ProfileEndpoints.getPerson,
	},

	posts: {
		create: PostsEndpoints.create,
		createArticleShare: PostsEndpoints.createArticleShare,
		getContent: PostsEndpoints.getContent,
		list: PostsEndpoints.list,
		delete: PostsEndpoints.delete,
		deleteShare: PostsEndpoints.deleteShare,
		deleteUgc: PostsEndpoints.deleteUgc,
	},

	comments: {
		create: CommentsEndpoints.create,
		list: CommentsEndpoints.list,
	},

	reactions: {
		list: ReactionsEndpoints.list,
	},

	images: {
		get: ImagesEndpoints.get,
		list: ImagesEndpoints.list,
		initializeUpload: ImagesEndpoints.initializeUpload,
		registerUpload: ImagesEndpoints.registerUpload,
	},

	videos: {
		list: VideosEndpoints.list,
	},

	organizations: {
		getCompanyInfo: OrganizationsEndpoints.getCompanyInfo,
		getNetworkSize: OrganizationsEndpoints.getNetworkSize,
		getFollowerStats: OrganizationsEndpoints.getFollowerStats,
		getPageStats: OrganizationsEndpoints.getPageStats,
		getShareStats: OrganizationsEndpoints.getShareStats,
	},

	ads: {
		getTargetingFacets: AdsEndpoints.getTargetingFacets,
		getAudienceCounts: AdsEndpoints.getAudienceCounts,
		searchTargetingEntities: AdsEndpoints.searchTargetingEntities,
		listAccounts: AdsEndpoints.listAccounts,
		listCampaigns: AdsEndpoints.listCampaigns,
		getAnalytics: AdsEndpoints.getAnalytics,
	},
} as const;

export type LinkedInBoundEndpoints = BindEndpoints<
	typeof LinkedInEndpointsNested
>;

export const LinkedInEndpointSchemas = {
	'profile.getMyInfo': {
		input: LinkedInEndpointInputSchemas.GetMyInfo,
		output: LinkedInEndpointOutputSchemas.GetMyInfo,
	},
	'profile.getPerson': {
		input: LinkedInEndpointInputSchemas.GetPerson,
		output: LinkedInEndpointOutputSchemas.GetPerson,
	},
	'posts.create': {
		input: LinkedInEndpointInputSchemas.CreatePost,
		output: LinkedInEndpointOutputSchemas.CreatePost,
	},
	'posts.createArticleShare': {
		input: LinkedInEndpointInputSchemas.CreateArticleShare,
		output: LinkedInEndpointOutputSchemas.CreateArticleShare,
	},
	'posts.getContent': {
		input: LinkedInEndpointInputSchemas.GetPostContent,
		output: LinkedInEndpointOutputSchemas.GetPostContent,
	},
	'posts.list': {
		input: LinkedInEndpointInputSchemas.ListPosts,
		output: LinkedInEndpointOutputSchemas.ListPosts,
	},
	'posts.delete': {
		input: LinkedInEndpointInputSchemas.DeletePost,
		output: LinkedInEndpointOutputSchemas.DeletePost,
	},
	'posts.deleteShare': {
		input: LinkedInEndpointInputSchemas.DeleteSharePost,
		output: LinkedInEndpointOutputSchemas.DeleteSharePost,
	},
	'posts.deleteUgc': {
		input: LinkedInEndpointInputSchemas.DeleteUgcPost,
		output: LinkedInEndpointOutputSchemas.DeleteUgcPost,
	},
	'comments.create': {
		input: LinkedInEndpointInputSchemas.CreateComment,
		output: LinkedInEndpointOutputSchemas.CreateComment,
	},
	'comments.list': {
		input: LinkedInEndpointInputSchemas.ListComments,
		output: LinkedInEndpointOutputSchemas.ListComments,
	},
	'reactions.list': {
		input: LinkedInEndpointInputSchemas.ListReactions,
		output: LinkedInEndpointOutputSchemas.ListReactions,
	},
	'images.get': {
		input: LinkedInEndpointInputSchemas.GetImage,
		output: LinkedInEndpointOutputSchemas.GetImage,
	},
	'images.list': {
		input: LinkedInEndpointInputSchemas.GetImages,
		output: LinkedInEndpointOutputSchemas.GetImages,
	},
	'images.initializeUpload': {
		input: LinkedInEndpointInputSchemas.InitializeImageUpload,
		output: LinkedInEndpointOutputSchemas.InitializeImageUpload,
	},
	'images.registerUpload': {
		input: LinkedInEndpointInputSchemas.RegisterImageUpload,
		output: LinkedInEndpointOutputSchemas.RegisterImageUpload,
	},
	'videos.list': {
		input: LinkedInEndpointInputSchemas.GetVideos,
		output: LinkedInEndpointOutputSchemas.GetVideos,
	},
	'organizations.getCompanyInfo': {
		input: LinkedInEndpointInputSchemas.GetCompanyInfo,
		output: LinkedInEndpointOutputSchemas.GetCompanyInfo,
	},
	'organizations.getNetworkSize': {
		input: LinkedInEndpointInputSchemas.GetNetworkSize,
		output: LinkedInEndpointOutputSchemas.GetNetworkSize,
	},
	'organizations.getFollowerStats': {
		input: LinkedInEndpointInputSchemas.GetFollowerStats,
		output: LinkedInEndpointOutputSchemas.GetFollowerStats,
	},
	'organizations.getPageStats': {
		input: LinkedInEndpointInputSchemas.GetOrgPageStats,
		output: LinkedInEndpointOutputSchemas.GetOrgPageStats,
	},
	'organizations.getShareStats': {
		input: LinkedInEndpointInputSchemas.GetShareStats,
		output: LinkedInEndpointOutputSchemas.GetShareStats,
	},
	'ads.getTargetingFacets': {
		input: LinkedInEndpointInputSchemas.GetAdTargetingFacets,
		output: LinkedInEndpointOutputSchemas.GetAdTargetingFacets,
	},
	'ads.getAudienceCounts': {
		input: LinkedInEndpointInputSchemas.GetAudienceCounts,
		output: LinkedInEndpointOutputSchemas.GetAudienceCounts,
	},
	'ads.searchTargetingEntities': {
		input: LinkedInEndpointInputSchemas.SearchAdTargetingEntities,
		output: LinkedInEndpointOutputSchemas.SearchAdTargetingEntities,
	},
	'ads.listAccounts': {
		input: LinkedInEndpointInputSchemas.ListAdAccounts,
		output: LinkedInEndpointOutputSchemas.ListAdAccounts,
	},
	'ads.listCampaigns': {
		input: LinkedInEndpointInputSchemas.ListAdCampaigns,
		output: LinkedInEndpointOutputSchemas.ListAdCampaigns,
	},
	'ads.getAnalytics': {
		input: LinkedInEndpointInputSchemas.GetAdAnalytics,
		output: LinkedInEndpointOutputSchemas.GetAdAnalytics,
	},
};

// Products and scopes (LinkedIn developer portal):
// - Sign In with LinkedIn using OpenID Connect: openid, profile, email.
// - Share on LinkedIn: w_member_social.
// - Advertising API: r_basicprofile, r_organization_social,
//   w_organization_social, r_organization_admin, rw_organization_admin,
//   r_ads, rw_ads, r_ads_reporting (also w_member_social).
// A call whose product the app lacks fails with 403 whatever scopes it asks.
const linkedinEndpointMeta = {
	'profile.getMyInfo': {
		riskLevel: 'read',
		description:
			"Fetch the authenticated member's profile (id, name, picture, email). Scopes: openid, profile, email.",
	},
	'profile.getPerson': {
		riskLevel: 'read',
		description:
			'Retrieve a LinkedIn member profile by person ID. Scope: r_basicprofile; LinkedIn limits lookups of other members to approved developers.',
	},
	'posts.create': {
		riskLevel: 'write',
		description:
			'Create a LinkedIn post (text, article or image) as a member (w_member_social) or organization (w_organization_social).',
	},
	'posts.createArticleShare': {
		riskLevel: 'write',
		description:
			'Share a URL as an article post. Now uses the Posts API (/rest/posts) instead of the legacy /v2/ugcPosts; article_title is required. Scopes: w_member_social or w_organization_social.',
	},
	'posts.getContent': {
		riskLevel: 'read',
		description:
			'Retrieve a LinkedIn post by URN. Scope: r_organization_social for organization posts.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			"List an organization's posts, newest first, with paging. Scope: r_organization_social.",
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a LinkedIn post via the Posts API. Scopes: w_member_social or w_organization_social.',
	},
	'posts.deleteShare': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a LinkedIn share by ID or URN. Now uses the Posts API; the /v2/shares endpoint is retired. Scopes: w_member_social or w_organization_social.',
	},
	'posts.deleteUgc': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a UGC post by URN. Now uses the Posts API instead of the legacy /v2/ugcPosts. Scopes: w_member_social or w_organization_social.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Comment on a LinkedIn post, or reply to a comment. Scopes: w_member_social or w_organization_social per the Posts API. The 202611 Comments reference lists the Community Management *_feed scopes instead; which it enforces is unconfirmed.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List comments on a LinkedIn post or comment. Scope: r_organization_social per the Posts API. The 202611 Comments reference lists the Community Management *_feed scopes instead; which it enforces is unconfirmed.',
	},
	'reactions.list': {
		riskLevel: 'read',
		description:
			'List reactions on a LinkedIn post or comment via the Reactions API. Scope: r_organization_social.',
	},
	'images.get': {
		riskLevel: 'read',
		description:
			'Retrieve a LinkedIn image (status, download URL) by URN. Scopes: w_organization_social or rw_ads.',
	},
	'images.list': {
		riskLevel: 'read',
		description:
			"Retrieve LinkedIn images by URN, or an ad account's media-library images. Scopes: w_organization_social or rw_ads.",
	},
	'images.initializeUpload': {
		riskLevel: 'write',
		description:
			'Start a LinkedIn image upload: returns an upload URL and the image URN to attach to a post. Scopes: w_member_social, w_organization_social or rw_ads.',
	},
	'images.registerUpload': {
		riskLevel: 'write',
		description:
			'Start an image upload. Now the same Images API call as images.initializeUpload, which LinkedIn says replaces the Assets API registerUpload; returns value.image and value.uploadUrl.',
	},
	'videos.list': {
		riskLevel: 'read',
		description:
			"Retrieve LinkedIn videos by URN, or an ad account's media-library videos. Scopes: w_organization_social, r_ads or rw_ads.",
	},
	'organizations.getCompanyInfo': {
		riskLevel: 'read',
		description:
			'List the organizations where the authenticated member holds a role. Scopes: r_organization_admin or rw_organization_admin.',
	},
	'organizations.getNetworkSize': {
		riskLevel: 'read',
		description:
			"Retrieve an organization's total follower count (networkSizes API). Scope: rw_organization_admin.",
	},
	'organizations.getFollowerStats': {
		riskLevel: 'read',
		description:
			"Retrieve an organization's follower demographics, or follower gains over time. Scope: rw_organization_admin.",
	},
	'organizations.getPageStats': {
		riskLevel: 'read',
		description:
			'Retrieve page view and click statistics for an organization. Scope: rw_organization_admin.',
	},
	'organizations.getShareStats': {
		riskLevel: 'read',
		description:
			'Retrieve organic post statistics for an organization or specific posts. Scope: rw_organization_admin.',
	},
	'ads.getTargetingFacets': {
		riskLevel: 'read',
		description:
			'List LinkedIn ad targeting facets. Needs the Advertising API product.',
	},
	'ads.getAudienceCounts': {
		riskLevel: 'read',
		description:
			'Estimate the audience size for ad targeting criteria. Needs the Advertising API product.',
	},
	'ads.searchTargetingEntities': {
		riskLevel: 'read',
		description:
			'Search ad targeting entities in one facet by typeahead. Needs the Advertising API product.',
	},
	'ads.listAccounts': {
		riskLevel: 'read',
		description:
			'List the ad accounts the authenticated member can access. Scope: r_ads.',
	},
	'ads.listCampaigns': {
		riskLevel: 'read',
		description: 'List the campaigns in an ad account. Scope: r_ads.',
	},
	'ads.getAnalytics': {
		riskLevel: 'read',
		description:
			'Retrieve ad performance (impressions, clicks, spend) for accounts, campaign groups or campaigns. Scope: r_ads_reporting.',
	},
} satisfies RequiredPluginEndpointMeta<typeof LinkedInEndpointsNested>;

/**
 * Scopes every LinkedIn app can grant with the two self-serve products, Sign In
 * with LinkedIn using OpenID Connect and Share on LinkedIn. The default.
 */
export const LINKEDIN_SELF_SERVE_SCOPES = [
	'openid',
	'profile',
	'email',
	'w_member_social',
] as const;

/**
 * The self-serve scopes plus what the Advertising API product grants
 * (organization pages and ads). r_member_social is closed to new apps and
 * r_organization_relationships is no longer offered, so neither is here.
 */
export const LINKEDIN_ADVERTISING_SCOPES = [
	...LINKEDIN_SELF_SERVE_SCOPES,
	'r_basicprofile',
	'r_organization_social',
	'w_organization_social',
	'r_organization_admin',
	'rw_organization_admin',
	'r_ads',
	'rw_ads',
	'r_ads_reporting',
] as const;

export type LinkedInPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	/**
	 * OAuth scopes to ask for. Defaults to `LINKEDIN_SELF_SERVE_SCOPES`, which
	 * every LinkedIn app can grant. If your app has the Advertising API
	 * product, pass `LINKEDIN_ADVERTISING_SCOPES` to reach organization and
	 * ads operations. LinkedIn refuses the whole sign-in when the app lacks
	 * the product for any scope asked for.
	 */
	scopes?: readonly string[];
	hooks?: InternalLinkedInPlugin['hooks'];
	permissions?: PluginPermissionsConfig<typeof LinkedInEndpointsNested>;
	errorHandlers?: CorsairErrorHandler;
};

export type LinkedInContext = CorsairPluginContext<
	typeof LinkedInSchema,
	LinkedInPluginOptions,
	undefined,
	typeof linkedinAuthConfig
>;

export type LinkedInKeyBuilderContext = KeyBuilderContext<
	LinkedInPluginOptions,
	typeof linkedinAuthConfig
>;

const defaultAuthType = 'oauth_2' as const;

const LinkedInWebhooksNested = {} as const;

export type BaseLinkedInPlugin<T extends LinkedInPluginOptions> = CorsairPlugin<
	'linkedin',
	typeof LinkedInSchema,
	typeof LinkedInEndpointsNested,
	typeof LinkedInWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof linkedinAuthConfig
>;

export type InternalLinkedInPlugin = BaseLinkedInPlugin<LinkedInPluginOptions>;

export type ExternalLinkedInPlugin<T extends LinkedInPluginOptions> =
	BaseLinkedInPlugin<T>;

export function linkedin<const T extends LinkedInPluginOptions>(
	// Default to empty options; the assertion satisfies the `& T` intersection for
	// the generic default, matching the shared plugin factory pattern.
	incomingOptions: LinkedInPluginOptions & T = {} as LinkedInPluginOptions & T,
): ExternalLinkedInPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};

	return {
		id: 'linkedin',
		schema: LinkedInSchema,
		options,
		authConfig: linkedinAuthConfig,
		oauthConfig: {
			providerName: 'LinkedIn',
			authUrl: 'https://www.linkedin.com/oauth/v2/authorization',
			tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken',
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? LINKEDIN_SELF_SERVE_SCOPES)],
		},
		hooks: options.hooks,
		endpoints: LinkedInEndpointsNested,
		endpointSchemas: LinkedInEndpointSchemas,
		endpointMeta: linkedinEndpointMeta,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: LinkedInKeyBuilderContext) => {
			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'linkedin',
					tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken',
					tokenAuthMethod: 'body',
				});
			}

			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'linkedin');
			}

			throw new AuthMissingError('linkedin', 'oauth_2');
		},
	} satisfies InternalLinkedInPlugin;
}
