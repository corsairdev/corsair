// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type LinkmeInputs = {
	'linkme.getProfile': {
		handle: string;
	};
};
export type LinkmeOutputs = {
	'linkme.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'linkme' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			id?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			followers?: number | null;
			profileViews?: string | null;
			private?: boolean | null;
			adult?: boolean | null;
			customDomainUrl?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		} | null;
		links?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			type?: string | null;
			thumbnailUrl?: string | null;
			position?: number | null;
			description?: string | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		linksTotal?: number | null;
		linksTruncated?: boolean | null;
		socials?: Array<{
			platform?: string | null;
			url?: string | null;
		}> | null;
		gallery?: Array<{
			id?: string | null;
			url?: string | null;
			position?: number | null;
		}> | null;
		sections?: Array<{
			name?: string | null;
			position?: number | null;
		}> | null;
	}>;
};
