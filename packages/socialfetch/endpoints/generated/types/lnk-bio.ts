// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Link = {
	id?: string | null;
	title?: string | null;
	url?: string | null;
	type?: string | null;
	thumbnailUrl?: string | null;
	position?: number | null;
	group?: {
		id?: string | null;
		title?: string | null;
	} | null;
	badge?: string | null;
	blockType?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type LnkBioInputs = {
	'lnkBio.getProfile': {
		handle: string;
	};
	'lnkBio.listLinks': {
		handle: string;
		cursor?: string;
		limit?: number;
	};
	'lnkBio.listProfiles': {
		cursor?: string;
		limit?: number;
		modifiedSince?: string;
	};
	'lnkBio.searchLinks': {
		handle: string;
		query: string;
	};
};
export type LnkBioOutputs = {
	'lnkBio.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'lnk-bio' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			id?: string | null;
			connectedUsername?: string | null;
			timezone?: string | null;
			customDomainUrl?: string | null;
			shareImageUrl?: string | null;
			welcomePlaceholder?: boolean | null;
			pages?: Array<{
				id?: string | null;
				title?: string | null;
				heading?: string | null;
				text?: string | null;
			}> | null;
		} | null;
		links?: Array<Link> | null;
		socials?: Array<{
			platform?: string | null;
			url?: string | null;
			title?: string | null;
			networkCode?: string | null;
		}> | null;
		linksTotal?: number | null;
		linksTruncated?: boolean | null;
		embeds?: Array<{
			provider?: string | null;
			url?: string | null;
			title?: string | null;
		}> | null;
	}>;
	'lnkBio.listLinks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		handle?: string | null;
		links?: Array<Link> | null;
		linksTotal?: number | null;
		page?: Page | null;
	}>;
	'lnkBio.listProfiles': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		profiles?: Array<{
			handle?: string | null;
			profileUrl?: string | null;
			lastModified?: string | null;
			changeFrequency?: string | null;
			priority?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'lnkBio.searchLinks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		handle?: string | null;
		query?: string | null;
		links?: Array<Link> | null;
		truncatedAtLimit?: boolean | null;
		page?: Page | null;
	}>;
};
