// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	handle?: string | null;
	displayName?: string | null;
	profileUrl?: string | null;
	avatarUrl?: string | null;
};
export type Spotlight = {
	id?: string | null;
	url?: string | null;
	caption?: string | null;
	generatedTitle?: string | null;
	generatedDescription?: string | null;
	keywords?: Array<string> | null;
	hashtags?: Array<string> | null;
	sound?: {
		title?: string | null;
		creatorHandle?: string | null;
	} | null;
	thumbnailUrl?: string | null;
	videoUrl?: string | null;
	durationSeconds?: number | null;
	width?: number | null;
	height?: number | null;
	createdAt?: string | null;
	author?: Author | null;
	metrics?: {
		views?: number | null;
		shares?: number | null;
		comments?: number | null;
		boosts?: number | null;
		recommends?: number | null;
	} | null;
};
export type SpotlightHighlight = {
	id?: string | null;
	title?: string | null;
	thumbnailUrl?: string | null;
	snaps?: Array<{
		id?: string | null;
		mediaType?: 'image' | 'video' | (string & {}) | null | null;
		mediaUrl?: string | null;
		previewUrl?: string | null;
		createdAt?: string | null;
	}> | null;
};
export type SnapchatInputs = {
	'snapchat.getProfile': {
		handle: string;
	};
	'snapchat.getSpotlight': {
		url: string;
	};
	'snapchat.listSpotlightComments': {
		url: string;
		cursor?: string;
		labels?: boolean;
	};
};
export type SnapchatOutputs = {
	'snapchat.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'snapchat' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			profileUrl?: string | null;
			websiteUrl?: string | null;
			snapcodeUrl?: string | null;
			address?: string | null;
			category?: string | null;
			subcategory?: string | null;
			publisherType?: string | null;
			businessProfileId?: string | null;
			hasStory?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
		metrics?: {
			followers?: number | null;
		} | null;
		spotlights?: Array<Spotlight> | null;
		spotlightHighlights?: Array<SpotlightHighlight> | null;
		curatedHighlights?: Array<SpotlightHighlight> | null;
		story?: SpotlightHighlight | null;
		relatedAccounts?: Array<Author> | null;
	}>;
	'snapchat.getSpotlight': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		spotlight?: Spotlight | null;
	}>;
	'snapchat.listSpotlightComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		spotlight?: {
			id?: string | null;
			url?: string | null;
		} | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			likeCount?: number | null;
			replyCount?: number | null;
			author?: {
				id?: string | null;
				displayName?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
