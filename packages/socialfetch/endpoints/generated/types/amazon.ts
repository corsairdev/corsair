// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type AmazonInputs = {
	'amazon.getShop': {
		url: string;
		cursor?: string;
	};
};
export type AmazonOutputs = {
	'amazon.getShop': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			handle?: string | null;
			name?: string | null;
			description?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			isTopCreator?: boolean | null;
			socials?: Array<{
				platform?: string | null;
				url?: string | null;
			}> | null;
		} | null;
		lists?: Array<{
			kind?: 'list' | 'photo' | (string & {}) | null | null;
			id?: string | null;
			title?: string | null;
			itemCount?: number | null;
			imageUrl?: string | null;
			url?: string | null;
		}> | null;
		trendingPicks?: Array<{
			asin?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			price?: number | null;
			discountPercent?: number | null;
		}> | null;
		curations?: Array<{
			id?: string | null;
			title?: string | null;
			postCount?: number | null;
			imageUrl?: string | null;
			url?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
