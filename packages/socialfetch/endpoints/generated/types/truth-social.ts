// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	platform?: 'truthsocial' | (string & {}) | null;
	id?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
	profileUrl?: string | null;
};
export type LinkPreview = {
	url?: string | null;
	title?: string | null;
	description?: string | null;
	providerName?: string | null;
	imageUrl?: string | null;
};
export type Media = {
	type?:
		| 'image'
		| 'video'
		| 'audio'
		| 'gifv'
		| 'unknown'
		| (string & {})
		| null;
	url?: string | null;
	previewUrl?: string | null;
	description?: string | null;
	width?: number | null;
	height?: number | null;
	durationSeconds?: number | null;
};
export type Metric = {
	replies?: number | null;
	reposts?: number | null;
	favorites?: number | null;
	upvotes?: number | null;
	downvotes?: number | null;
};
export type Poll = {
	expiresAt?: string | null;
	expired?: boolean | null;
	multiple?: boolean | null;
	votesCount?: number | null;
	options?: Array<{
		title?: string | null;
		votesCount?: number | null;
	}> | null;
};
export type Profile = {
	platform?: 'truthsocial' | (string & {}) | null;
	id?: string | null;
	handle?: string | null;
	displayName?: string | null;
	bio?: string | null;
	profileUrl?: string | null;
	avatarUrl?: string | null;
	headerUrl?: string | null;
	websiteUrl?: string | null;
	location?: string | null;
	createdAt?: string | null;
	lastStatusAt?: string | null;
	isVerified?: boolean | null;
	isLocked?: boolean | null;
	isBot?: boolean | null;
	metrics?: {
		followers?: number | null;
		following?: number | null;
		posts?: number | null;
	} | null;
};
export type Quote = {
	id?: string | null;
	url?: string | null;
	text?: string | null;
	authorHandle?: string | null;
};
export type TruthSocialInputs = {
	'truthSocial.getPost': {
		url: string;
	};
	'truthSocial.getProfile': {
		handle: string;
	};
	'truthSocial.getProfilePosts': {
		handle: string;
		cursor?: string;
		includeReplies?: boolean;
		limit?: number;
		labels?: boolean;
	};
};
export type TruthSocialOutputs = {
	'truthSocial.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			url?: string | null;
			createdAt?: string | null;
			editedAt?: string | null;
			text?: string | null;
			spoilerText?: string | null;
			language?: string | null;
			visibility?: string | null;
			isSensitive?: boolean | null;
			author?: Author | null;
			inReplyToStatusId?: string | null;
			inReplyToAccountId?: string | null;
			quoteId?: string | null;
			repostOfId?: string | null;
			metrics?: Metric | null;
			media?: Array<Media> | null;
			linkPreview?: LinkPreview | null;
			poll?: Poll | null;
			quote?: Quote | null;
		} | null;
	}>;
	'truthSocial.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Profile | null;
	}>;
	'truthSocial.getProfilePosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Profile | null;
		posts?: Array<{
			id?: string | null;
			url?: string | null;
			createdAt?: string | null;
			editedAt?: string | null;
			text?: string | null;
			spoilerText?: string | null;
			language?: string | null;
			visibility?: string | null;
			isSensitive?: boolean | null;
			author?: Author | null;
			inReplyToStatusId?: string | null;
			inReplyToAccountId?: string | null;
			quoteId?: string | null;
			repostOfId?: string | null;
			metrics?: Metric | null;
			media?: Array<Media> | null;
			linkPreview?: LinkPreview | null;
			poll?: Poll | null;
			quote?: Quote | null;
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
