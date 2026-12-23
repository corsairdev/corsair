// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type GoogleMapsInputs = {
	'googleMaps.getBusiness': {
		business: string;
		country?: string;
		language?: string;
	};
	'googleMaps.searchBusinesses': {
		query: string;
		location?: string;
		country?: string;
		language?: string;
		cursor?: string;
	};
};
export type GoogleMapsOutputs = {
	'googleMaps.getBusiness': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		business?: {
			featureId?: string | null;
			placeId?: string | null;
			cid?: string | null;
			name?: string | null;
			mapsUrl?: string | null;
			categories?: Array<string> | null;
			rating?: number | null;
			reviewCount?: number | null;
			address?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			phone?: string | null;
			website?: string | null;
			addressParts?: {
				street?: string | null;
				neighborhood?: string | null;
				city?: string | null;
				postalCode?: string | null;
				region?: string | null;
				countryCode?: string | null;
			} | null;
			phoneInternational?: string | null;
			summary?: string | null;
			description?: string | null;
			timezone?: string | null;
			openingHours?: Array<{
				day?: string | null;
				date?: string | null;
				hours?: Array<string> | null;
			}> | null;
			attributes?: Array<{
				group?: string | null;
				name?: string | null;
				available?: boolean | null;
			}> | null;
			ratingDistribution?: {
				one?: number | null;
				two?: number | null;
				three?: number | null;
				four?: number | null;
				five?: number | null;
			} | null;
			listingReviews?: Array<{
				id?: string | null;
				rating?: number | null;
				text?: string | null;
				language?: string | null;
				publishedAt?: string | null;
				publishedAtText?: string | null;
				url?: string | null;
				author?: {
					name?: string | null;
					profileUrl?: string | null;
					photoUrl?: string | null;
					reviewCount?: number | null;
					photoCount?: number | null;
					isLocalGuide?: boolean | null;
				} | null;
				photos?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
				}> | null;
				ownerReply?: {
					text?: string | null;
					publishedAt?: string | null;
					publishedAtText?: string | null;
				} | null;
			}> | null;
			listingPhotos?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
				id?: string | null;
			}> | null;
		} | null;
	}>;
	'googleMaps.searchBusinesses': SocialfetchResult<{
		query?: string | null;
		location?: string | null;
		businesses?: Array<{
			featureId?: string | null;
			placeId?: string | null;
			cid?: string | null;
			name?: string | null;
			mapsUrl?: string | null;
			categories?: Array<string> | null;
			rating?: number | null;
			reviewCount?: number | null;
			address?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			phone?: string | null;
			website?: string | null;
			summary?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
