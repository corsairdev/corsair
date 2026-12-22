// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type LinktreeInputs = {
	'linktree.getProfile': {
		handle: string;
	};
};
export type LinktreeOutputs = {
	'linktree.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'linktree' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
		} | null;
		links?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			type?: string | null;
			thumbnailUrl?: string | null;
			position?: number | null;
		}> | null;
		socials?: Array<{
			platform?: string | null;
			url?: string | null;
		}> | null;
	}>;
};
