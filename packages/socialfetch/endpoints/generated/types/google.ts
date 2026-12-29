// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Included = {
	criterionId?: string | null;
	name?: string | null;
	fullName?: string | null;
	countryCodes?: Array<string> | null;
};
export type GoogleInputs = {
	'google.getAdLibraryAd': {
		url: string;
	};
	'google.listCompanyAds': {
		domain?: string;
		advertiserId?: string | number;
		topic?: 'all' | 'political';
		region?: string;
		startDate?: string;
		endDate?: string;
		platform?:
			| 'google_maps'
			| 'google_play'
			| 'google_search'
			| 'google_shopping'
			| 'youtube';
		format?: 'text' | 'image' | 'video';
		cursor?: string;
	};
	'google.searchAdLibraryAdvertisers': {
		query: string;
		region?: string;
	};
};
export type GoogleOutputs = {
	'google.getAdLibraryAd': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ad?: {
			advertiserId?: string | null;
			creativeId?: string | null;
			url?: string | null;
			format?: string | null;
			firstShown?: string | null;
			lastShown?: string | null;
			overallImpressions?: {
				min?: number | null;
				max?: number | null;
			} | null;
			creativeRegions?: Array<{
				regionCode?: string | null;
				regionName?: string | null;
			}> | null;
			regionStats?: Array<{
				regionCode?: string | null;
				regionName?: string | null;
				firstShown?: string | null;
				lastShown?: string | null;
				impressions?: {
					min?: number | null;
					max?: number | null;
				} | null;
				platformImpressions?: Array<{
					platform?: string | null;
					impressions?: {
						min?: number | null;
						max?: number | null;
					} | null;
				}> | null;
			}> | null;
			targeting?: {
				age?: {
					included?: Array<string> | null;
					excluded?: Array<string> | null;
				} | null;
				gender?: {
					included?: Array<string> | null;
					excluded?: Array<string> | null;
				} | null;
				location?: {
					included?: Array<Included> | null;
					excluded?: Array<Included> | null;
				} | null;
			} | null;
			variations?: Array<{
				destinationUrl?: string | null;
				headline?: string | null;
				description?: string | null;
				allText?: string | null;
				imageUrl?: string | null;
				images?: Array<string> | null;
			}> | null;
		} | null;
	}>;
	'google.listCompanyAds': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ads?: Array<{
			advertiserId?: string | null;
			creativeId?: string | null;
			format?: string | null;
			adUrl?: string | null;
			advertiserName?: string | null;
			domain?: string | null;
			imageUrl?: string | null;
			firstShown?: string | null;
			lastShown?: string | null;
			overallImpressions?: {
				min?: number | null;
				max?: number | null;
			} | null;
			creativeRegions?: Array<{
				regionCode?: string | null;
				regionName?: string | null;
			}> | null;
			variations?: Array<{
				destinationUrl?: string | null;
				headline?: string | null;
				description?: string | null;
				allText?: string | null;
				imageUrl?: string | null;
				images?: Array<string> | null;
				visibleUrl?: string | null;
				youtubeUrl?: string | null;
			}> | null;
		}> | null;
		adsEstimate?: number | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'google.searchAdLibraryAdvertisers': SocialfetchResult<{
		query?: string | null;
		advertisers?: Array<{
			name?: string | null;
			advertiserId?: string | null;
			region?: string | null;
			adsEstimate?: number | null;
		}> | null;
		websites?: Array<{
			domain?: string | null;
		}> | null;
		totalAdvertisers?: number | null;
	}>;
};
