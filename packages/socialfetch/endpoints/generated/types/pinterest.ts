// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Page = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type Pinner = {
	id?: string | null;
	username?: string | null;
	fullName?: string | null;
	avatarUrl?: string | null;
};
export type Pins = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	altText?: string | null;
	link?: string | null;
	domain?: string | null;
	dominantColor?: string | null;
	createdAt?: string | null;
	image?: {
		url?: string | null;
		width?: number | null;
		height?: number | null;
	} | null;
	video?: Video | null;
	pinner?: Pinner | null;
	originPinner?: Pinner | null;
	isRepin?: boolean | null;
	board?: {
		id?: string | null;
		name?: string | null;
		url?: string | null;
	} | null;
	richPin?: RichPin | null;
	metrics?: {
		saves?: number | null;
		repins?: number | null;
		reactions?: number | null;
	} | null;
};
export type RichPin = {
	type?: string | null;
	title?: string | null;
	siteName?: string | null;
};
export type Video = {
	url?: string | null;
	width?: number | null;
	height?: number | null;
	durationMs?: number | null;
	thumbnailUrl?: string | null;
};
export type PinterestInputs = {
	'pinterest.getPin': {
		url: string;
		trim?: boolean;
	};
	'pinterest.getProfile': {
		handle: string;
	};
	'pinterest.getTopic': {
		url: string;
	};
	'pinterest.listBoardPins': {
		url: string;
		cursor?: string;
		trim?: boolean;
	};
	'pinterest.listProfileBoards': {
		handle: string;
		cursor?: string;
		trim?: boolean;
	};
	'pinterest.listProfilePins': {
		handle: string;
		feed?: 'profile' | 'created';
		cursor?: string;
	};
	'pinterest.searchPins': {
		query: string;
		cursor?: string;
		trim?: boolean;
	};
};
export type PinterestOutputs = {
	'pinterest.getPin': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		pin?: {
			id?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			altText?: string | null;
			link?: string | null;
			domain?: string | null;
			dominantColor?: string | null;
			createdAt?: string | null;
			images?: {
				orig?: {
					url?: string | null;
					width?: number | null;
					height?: number | null;
				} | null;
				size236?: {
					url?: string | null;
					width?: number | null;
					height?: number | null;
				} | null;
				size474?: {
					url?: string | null;
					width?: number | null;
					height?: number | null;
				} | null;
				size564?: {
					url?: string | null;
					width?: number | null;
					height?: number | null;
				} | null;
				size736?: {
					url?: string | null;
					width?: number | null;
					height?: number | null;
				} | null;
			} | null;
			video?: Video | null;
			pinner?: Pinner | null;
			originPinner?: Pinner | null;
			isRepin?: boolean | null;
			board?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			richPin?: RichPin | null;
			visualAnnotations?: Array<string> | null;
			metrics?: {
				saves?: number | null;
				comments?: number | null;
				reactions?: number | null;
				repins?: number | null;
				shares?: number | null;
			} | null;
		} | null;
	}>;
	'pinterest.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		profile?: {
			platform?: 'pinterest' | (string & {}) | null;
			platformUserId?: string | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			profileUrl?: string | null;
			canonicalDomain?: string | null;
			canonicalCountryCode?: string | null;
			websiteUrl?: string | null;
			websiteVerified?: boolean | null;
			verifiedDomains?: Array<string> | null;
			impressumUrl?: string | null;
			verified?: boolean | null;
			verifiedMerchant?: boolean | null;
			isBusiness?: boolean | null;
			accountType?: string | null;
			businessName?: string | null;
			businessCategory?: string | null;
			pronouns?: Array<string> | null;
			contact?: {
				email?: string | null;
				phone?: string | null;
				phoneCountryCode?: string | null;
				phoneDialCode?: string | null;
				messagingEnabled?: boolean | null;
				address?: {
					street?: string | null;
					extraStreet?: string | null;
					city?: string | null;
					region?: string | null;
					postalCode?: string | null;
					countryCode?: string | null;
				} | null;
			} | null;
			socialLinks?: {
				instagram?: {
					handle?: string | null;
					url?: string | null;
				} | null;
				amazonStorefront?: {
					name?: string | null;
					url?: string | null;
					storefrontId?: string | null;
				} | null;
			} | null;
			createdAt?: string | null;
			lastPinAt?: string | null;
		} | null;
		metrics?: {
			followers?: number | null;
			following?: number | null;
			pins?: number | null;
			boards?: number | null;
			monthlyViews?: number | null;
			monthlyReach?: number | null;
			storyPins?: number | null;
			groupBoards?: number | null;
		} | null;
	}>;
	'pinterest.getTopic': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topic?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			searchCount?: number | null;
			updatedAt?: string | null;
			refinements?: Array<{
				label?: string | null;
				name?: string | null;
				url?: string | null;
			}> | null;
		} | null;
	}>;
	'pinterest.listBoardPins': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		pins?: Array<Pins> | null;
		page?: Page | null;
	}>;
	'pinterest.listProfileBoards': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		boards?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			pinCount?: number | null;
			followerCount?: number | null;
			sectionCount?: number | null;
			isCollaborative?: boolean | null;
			collaboratorCount?: number | null;
			coverImageUrl?: string | null;
			createdAt?: string | null;
			privacy?: string | null;
			owner?: Pinner | null;
		}> | null;
		page?: Page | null;
	}>;
	'pinterest.listProfilePins': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'private' | (string & {}) | null;
		pins?: Array<Pins> | null;
		page?: Page | null;
	}>;
	'pinterest.searchPins': SocialfetchResult<{
		query?: string | null;
		pins?: Array<Pins> | null;
		page?: Page | null;
	}>;
};
