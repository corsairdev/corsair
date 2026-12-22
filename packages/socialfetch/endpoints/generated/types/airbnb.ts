// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type AirbnbInputs = {
	'airbnb.getListing': {
		listingId: string | number;
	};
	'airbnb.getListingAvailability': {
		listingId: string | number;
		month?: string;
		months?: number;
	};
	'airbnb.listListingReviews': {
		listingId: string | number;
		sort?: 'most_recent' | 'most_relevant' | 'highest_rated' | 'lowest_rated';
		limit?: number;
		language?:
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'et'
			| 'fi'
			| 'fr'
			| 'ga'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'ja'
			| 'ka'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'mr'
			| 'ms'
			| 'mt'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'th'
			| 'tl'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh'
			| 'zh-TW'
			| 'zh-HK';
		cursor?: string;
		labels?: boolean;
	};
	'airbnb.searchStays': {
		location: string;
		checkIn?: string;
		checkOut?: string;
		adults?: number;
		children?: number;
		infants?: number;
		pets?: number;
		currency?: string;
		cursor?: string;
	};
};
export type AirbnbOutputs = {
	'airbnb.getListing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		listing?: {
			listingId?: string | null;
			url?: string | null;
			name?: string | null;
			summary?: string | null;
			propertyType?: string | null;
			roomType?: string | null;
			description?: string | null;
			descriptionHtml?: string | null;
			overview?: Array<string> | null;
			maxGuests?: number | null;
			bedrooms?: number | null;
			beds?: number | null;
			bathrooms?: number | null;
			bathroomsText?: string | null;
			petsAllowed?: boolean | null;
			location?: {
				name?: string | null;
				subtitle?: string | null;
				coordinates?: {
					latitude?: number | null;
					longitude?: number | null;
				} | null;
				isApproximate?: boolean | null;
				breadcrumbs?: Array<string> | null;
			} | null;
			rating?: {
				average?: number | null;
				reviewCount?: number | null;
				categories?: Array<{
					category?: string | null;
					label?: string | null;
					rating?: number | null;
				}> | null;
				distribution?: Array<{
					stars?: number | null;
					share?: number | null;
				}> | null;
			} | null;
			isGuestFavorite?: boolean | null;
			isNew?: boolean | null;
			isLuxe?: boolean | null;
			host?: {
				userId?: string | null;
				name?: string | null;
				profileUrl?: string | null;
				photoUrl?: string | null;
				isSuperhost?: boolean | null;
				isVerified?: boolean | null;
				yearsHosting?: number | null;
				monthsHosting?: number | null;
				rating?: number | null;
				reviewCount?: number | null;
				responseRate?: string | null;
				responseTime?: string | null;
				about?: string | null;
				highlights?: Array<string> | null;
			} | null;
			highlights?: Array<{
				type?: string | null;
				title?: string | null;
				description?: string | null;
			}> | null;
			amenities?: Array<{
				group?: string | null;
				name?: string | null;
				description?: string | null;
				available?: boolean | null;
			}> | null;
			houseRules?: Array<{
				group?: string | null;
				title?: string | null;
				description?: string | null;
			}> | null;
			safetyAndProperty?: Array<{
				group?: string | null;
				title?: string | null;
				description?: string | null;
			}> | null;
			sleepingArrangements?: Array<{
				room?: string | null;
				beds?: string | null;
			}> | null;
			photos?: Array<{
				url?: string | null;
				caption?: string | null;
				room?: string | null;
			}> | null;
		} | null;
	}>;
	'airbnb.getListingAvailability': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		month?: string | null;
		months?: number | null;
		availableDays?: number | null;
		days?: Array<{
			date?: string | null;
			available?: boolean | null;
			availableForCheckIn?: boolean | null;
			availableForCheckOut?: boolean | null;
			bookable?: boolean | null;
			minNights?: number | null;
			maxNights?: number | null;
		}> | null;
	}>;
	'airbnb.listListingReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		sort?:
			| 'most_recent'
			| 'most_relevant'
			| 'highest_rated'
			| 'lowest_rated'
			| (string & {})
			| null;
		language?:
			| 'en'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bs'
			| 'ca'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'es'
			| 'et'
			| 'fi'
			| 'fr'
			| 'ga'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'ja'
			| 'ka'
			| 'kn'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'mr'
			| 'ms'
			| 'mt'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sl'
			| 'sq'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'th'
			| 'tl'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh'
			| 'zh-TW'
			| 'zh-HK'
			| (string & {})
			| null;
		totalCount?: number | null;
		tags?: Array<{
			name?: string | null;
			label?: string | null;
			count?: number | null;
		}> | null;
		reviews?: Array<{
			id?: string | null;
			rating?: number | null;
			text?: string | null;
			language?: string | null;
			translatedText?: string | null;
			createdAt?: string | null;
			dateText?: string | null;
			reviewer?: {
				profileId?: string | null;
				name?: string | null;
				photoUrl?: string | null;
				profileUrl?: string | null;
				subtitle?: string | null;
			} | null;
			stayDetails?: Array<string> | null;
			roomType?: string | null;
			photos?: Array<string> | null;
			hostResponse?: {
				text?: string | null;
				dateText?: string | null;
				host?: {
					userId?: string | null;
					name?: string | null;
					photoUrl?: string | null;
					profileUrl?: string | null;
				} | null;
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
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'airbnb.searchStays': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		location?: string | null;
		resolvedLocation?: string | null;
		checkIn?: string | null;
		checkOut?: string | null;
		adults?: number | null;
		children?: number | null;
		infants?: number | null;
		pets?: number | null;
		currency?: string | null;
		totalResults?: number | null;
		totalResultsText?: string | null;
		listings?: Array<{
			listingId?: string | null;
			url?: string | null;
			name?: string | null;
			title?: string | null;
			subtitle?: string | null;
			area?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			rating?: number | null;
			reviewCount?: number | null;
			isNew?: boolean | null;
			isGuestFavorite?: boolean | null;
			isSuperhost?: boolean | null;
			badges?: Array<string> | null;
			highlights?: Array<string> | null;
			offers?: Array<string> | null;
			photos?: Array<string> | null;
			propertyId?: string | null;
			checkIn?: string | null;
			checkOut?: string | null;
			price?: {
				total?: number | null;
				totalText?: string | null;
				originalTotal?: number | null;
				originalTotalText?: string | null;
				currency?: string | null;
				nights?: number | null;
				perNight?: number | null;
				feesIncluded?: true | null;
				taxesIncluded?: boolean | null;
				breakdown?: Array<{
					label?: string | null;
					amount?: number | null;
					amountText?: string | null;
				}> | null;
			} | null;
		}> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
			lastPage?: number | null;
			truncated?: boolean | null;
		} | null;
	}>;
};
