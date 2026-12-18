import { z } from 'zod';

/**
 * Each platform answers in its own shape (a TikTok profile is not a YouTube channel), so results are the
 * platform's record as the provider documents it, kept loose so a field added later still comes through, under
 * a `platform` tag. The provider account's credit fields are removed (client.ts).
 */
const PlatformRecord = z.looseObject({});

/** Provider credits the call used; Hub bills by `usage.units`. */
const Usage = z.object({ units: z.number().min(0) });

export const PROFILE_PLATFORMS = [
	'tiktok',
	'instagram',
	'youtube',
	'twitter',
	'threads',
	'bluesky',
	'twitch',
] as const;
export const POSTS_PLATFORMS = [
	'tiktok',
	'instagram',
	'youtube',
	'twitter',
	'threads',
	'bluesky',
] as const;
export const SEARCH_PLATFORMS = [
	'tiktok',
	'instagram',
	'youtube',
	'threads',
] as const;
export const CONTACT_PLATFORMS = [
	'tiktok',
	'instagram',
	'youtube',
	'twitter',
	'facebook',
] as const;

const Handle = z
	.string()
	.trim()
	.min(1)
	.max(200)
	.transform((h) => h.replace(/^@/, ''))
	.describe(
		'The account handle, with or without the leading @, such as mrbeast.',
	);

const Cursor = z
	.string()
	.trim()
	.min(1)
	.optional()
	.describe(
		"The `cursor` of the previous page's result, to read the next page.",
	);

export const creatorsProfileInput = z.object({
	platform: z.enum(PROFILE_PLATFORMS).describe('Where the account is.'),
	handle: Handle,
});
export const creatorsProfileOutput = z.object({
	platform: z.enum(PROFILE_PLATFORMS),
	profile: PlatformRecord,
	usage: Usage,
});

export const creatorsPostsInput = z.object({
	platform: z.enum(POSTS_PLATFORMS).describe('Where the account is.'),
	handle: Handle,
	cursor: Cursor,
});
export const creatorsPostsOutput = z.object({
	platform: z.enum(POSTS_PLATFORMS),
	result: PlatformRecord,
	cursor: z
		.string()
		.nullable()
		.describe('Pass as `cursor` for the next page; null when there is none.'),
	usage: Usage,
});

export const creatorsSearchInput = z.object({
	platform: z.enum(SEARCH_PLATFORMS).describe('Where to look for accounts.'),
	query: z
		.string()
		.trim()
		.min(1)
		.max(200)
		.describe(
			'Words to match in names, handles and bios, such as "vegan recipes".',
		),
	cursor: Cursor,
});
export const creatorsSearchOutput = creatorsPostsOutput.extend({
	platform: z.enum(SEARCH_PLATFORMS),
});

export const creatorsFindEmailsInput = z.object({
	platform: z
		.enum(CONTACT_PLATFORMS)
		.describe('Where the account to start from is.'),
	handle: Handle,
});
export const creatorsFindEmailsOutput = z.object({
	platform: z.enum(CONTACT_PLATFORMS),
	result: PlatformRecord.describe(
		'`emails`: the publicly listed addresses found, each with the public pages it was found on. An account with none listed has an empty `emails`.',
	),
	usage: Usage,
});

export const creatorsFindSocialProfilesInput = creatorsFindEmailsInput;
export const creatorsFindSocialProfilesOutput = z.object({
	platform: z.enum(CONTACT_PLATFORMS),
	result: PlatformRecord.describe(
		"The creator's other accounts, found through links they publish themselves.",
	),
	usage: Usage,
});

export const POST_PLATFORMS = [
	'tiktok',
	'instagram',
	'youtube',
	'twitter',
	'threads',
] as const;

export const postsGetInput = z.object({
	url: z
		.string()
		.trim()
		.url()
		.describe(
			'Link to one post, video or tweet on TikTok, Instagram, YouTube, X or Threads.',
		),
});
export const postsGetOutput = z.object({
	platform: z.enum(POST_PLATFORMS),
	post: PlatformRecord,
	usage: Usage,
});

export type CorsairSocialEndpointInputs = {
	'creators.profile': z.input<typeof creatorsProfileInput>;
	'creators.posts': z.input<typeof creatorsPostsInput>;
	'creators.search': z.input<typeof creatorsSearchInput>;
	'creators.findEmails': z.input<typeof creatorsFindEmailsInput>;
	'creators.findSocialProfiles': z.input<
		typeof creatorsFindSocialProfilesInput
	>;
	'posts.get': z.input<typeof postsGetInput>;
};

export type CorsairSocialEndpointOutputs = {
	'creators.profile': z.infer<typeof creatorsProfileOutput>;
	'creators.posts': z.infer<typeof creatorsPostsOutput>;
	'creators.search': z.infer<typeof creatorsSearchOutput>;
	'creators.findEmails': z.infer<typeof creatorsFindEmailsOutput>;
	'creators.findSocialProfiles': z.infer<
		typeof creatorsFindSocialProfilesOutput
	>;
	'posts.get': z.infer<typeof postsGetOutput>;
};

export const CorsairSocialEndpointInputSchemas = {
	'creators.profile': creatorsProfileInput,
	'creators.posts': creatorsPostsInput,
	'creators.search': creatorsSearchInput,
	'creators.findEmails': creatorsFindEmailsInput,
	'creators.findSocialProfiles': creatorsFindSocialProfilesInput,
	'posts.get': postsGetInput,
} as const;

export const CorsairSocialEndpointOutputSchemas = {
	'creators.profile': creatorsProfileOutput,
	'creators.posts': creatorsPostsOutput,
	'creators.search': creatorsSearchOutput,
	'creators.findEmails': creatorsFindEmailsOutput,
	'creators.findSocialProfiles': creatorsFindSocialProfilesOutput,
	'posts.get': postsGetOutput,
} as const;
