// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	locationId?: number | null;
	place?: {
		locationId?: number | null;
		type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
		name?: string | null;
		url?: string | null;
		geoId?: number | null;
		rating?: number | null;
		reviewCount?: number | null;
		ratingCounts?: RatingCount | null;
		subratings?: Array<{
			name?: string | null;
			rating?: number | null;
		}> | null;
		ranking?: string | null;
		address?: {
			line1?: string | null;
			line2?: string | null;
			city?: string | null;
			region?: string | null;
			postalCode?: string | null;
			country?: string | null;
			formatted?: string | null;
		} | null;
		coordinates?: {
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		phone?: string | null;
		website?: string | null;
		priceRange?: string | null;
		image?: string | null;
		isClosed?: boolean | null;
		description?: string | null;
		categories?: Array<string> | null;
		openingHours?: Array<string> | null;
		cuisines?: Array<string> | null;
		amenities?: Array<{
			name?: string | null;
			value?: boolean | null;
		}> | null;
		roomFeatures?: Array<string> | null;
		languages?: Array<string> | null;
		styles?: Array<string> | null;
		roomCount?: number | null;
	} | null;
};
export type Data2 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	locationId?: number | null;
	totalCount?: number | null;
	reviews?: Array<Review> | null;
	page?: Page | null;
};
export type Data3 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	geoId?: number | null;
	totalCount?: number | null;
	truncated?: boolean | null;
	places?: Array<{
		locationId?: number | null;
		type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
		name?: string | null;
		url?: string | null;
		rating?: number | null;
		reviewCount?: number | null;
		ranking?: string | null;
		coordinates?: {
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		address?: string | null;
		phone?: string | null;
		priceRange?: string | null;
		cuisines?: Array<string> | null;
		categories?: Array<string> | null;
		description?: string | null;
		image?: string | null;
		award?: string | null;
	}> | null;
	page?: Page | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	offset?: number | null;
};
export type RatingCount = {
	'1'?: number | null;
	'2'?: number | null;
	'3'?: number | null;
	'4'?: number | null;
	'5'?: number | null;
};
export type Review = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	text?: string | null;
	rating?: number | null;
	language?: string | null;
	originalLanguage?: string | null;
	translated?: boolean | null;
	publishedAt?: string | null;
	travelDate?: string | null;
	tripType?: string | null;
	helpfulVotes?: number | null;
	pinned?: boolean | null;
	subratings?: Array<{
		name?: string | null;
		rating?: number | null;
	}> | null;
	photos?: Array<string> | null;
	author?: {
		name?: string | null;
		username?: string | null;
		profileUrl?: string | null;
		avatar?: string | null;
		hometown?: string | null;
		contributions?: number | null;
	} | null;
	ownerResponse?: {
		text?: string | null;
		publishedAt?: string | null;
		authorName?: string | null;
		role?: string | null;
		language?: string | null;
	} | null;
	labels?: {
		question?: boolean | null;
		complaint?: boolean | null;
		purchaseIntent?: boolean | null;
		sponsored?: boolean | null;
		sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
	} | null;
};
export type TripadvisorInputs = {
	'tripadvisor.getAttraction': {
		locationId: number | string;
	};
	'tripadvisor.getCruiseShip': {
		locationId: number | string;
	};
	'tripadvisor.getHotel': {
		locationId: number | string;
	};
	'tripadvisor.getPlace': {
		url: string;
	};
	'tripadvisor.getRestaurant': {
		locationId: number | string;
	};
	'tripadvisor.listAttractionReviews': {
		locationId: number | string;
		cursor?: string;
		labels?: boolean;
	};
	'tripadvisor.listAttractionTypes': {
		geoId: number | string;
	};
	'tripadvisor.listAttractions': {
		geoId: number | string;
		cursor?: string;
	};
	'tripadvisor.listCruiseShipReviews': {
		locationId: number | string;
		cursor?: string;
		labels?: boolean;
	};
	'tripadvisor.listHotelReviews': {
		locationId: number | string;
		cursor?: string;
		labels?: boolean;
	};
	'tripadvisor.listHotels': {
		geoId: number | string;
		cursor?: string;
	};
	'tripadvisor.listPlaceReviews': {
		locationId: number | string;
		cursor?: string;
		labels?: boolean;
	};
	'tripadvisor.listRestaurantReviews': {
		locationId: number | string;
		cursor?: string;
		labels?: boolean;
	};
	'tripadvisor.listRestaurants': {
		geoId: number | string;
		cursor?: string;
	};
	'tripadvisor.search': {
		query: string;
		type?: 'geo' | 'hotel' | 'restaurant' | 'attraction';
	};
	'tripadvisor.searchCruises': {
		geoId: number | string;
		departureMonth?: string;
		cabinType?: 'inside' | 'oceanview' | 'balcony' | 'suite';
		length?: '1-2' | '3-5' | '6-9' | '10-14' | '15+' | 'weekend';
		cursor?: string;
	};
};
export type TripadvisorOutputs = {
	'tripadvisor.getAttraction': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		place?: {
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			geoId?: number | null;
			rating?: number | null;
			reviewCount?: number | null;
			ratingCounts?: RatingCount | null;
			subratings?: Array<{
				name?: string | null;
				rating?: number | null;
			}> | null;
			ranking?: string | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				region?: string | null;
				postalCode?: string | null;
				country?: string | null;
				formatted?: string | null;
			} | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			phone?: string | null;
			website?: string | null;
			priceRange?: string | null;
			image?: string | null;
			isClosed?: boolean | null;
			description?: string | null;
			categories?: Array<string> | null;
			openingHours?: Array<string> | null;
			cuisines?: Array<string> | null;
			amenities?: Array<{
				name?: string | null;
				value?: boolean | null;
			}> | null;
			roomFeatures?: Array<string> | null;
			languages?: Array<string> | null;
			styles?: Array<string> | null;
			roomCount?: number | null;
		} | null;
	}>;
	'tripadvisor.getCruiseShip': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		ship?: {
			locationId?: number | null;
			name?: string | null;
			url?: string | null;
			cruiseLine?: {
				id?: number | null;
				name?: string | null;
			} | null;
			rating?: number | null;
			reviewCount?: number | null;
			ratingCounts?: RatingCount | null;
			image?: string | null;
			passengers?: number | null;
			crew?: number | null;
			launched?: number | null;
			cabins?: number | null;
			activities?: Array<string> | null;
			dining?: Array<{
				name?: string | null;
				kind?: string | null;
			}> | null;
		} | null;
	}>;
	'tripadvisor.getHotel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		place?: {
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			geoId?: number | null;
			rating?: number | null;
			reviewCount?: number | null;
			ratingCounts?: RatingCount | null;
			subratings?: Array<{
				name?: string | null;
				rating?: number | null;
			}> | null;
			ranking?: string | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				region?: string | null;
				postalCode?: string | null;
				country?: string | null;
				formatted?: string | null;
			} | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			phone?: string | null;
			website?: string | null;
			priceRange?: string | null;
			image?: string | null;
			isClosed?: boolean | null;
			description?: string | null;
			categories?: Array<string> | null;
			openingHours?: Array<string> | null;
			cuisines?: Array<string> | null;
			amenities?: Array<{
				name?: string | null;
				value?: boolean | null;
			}> | null;
			roomFeatures?: Array<string> | null;
			languages?: Array<string> | null;
			styles?: Array<string> | null;
			roomCount?: number | null;
		} | null;
	}>;
	'tripadvisor.getPlace': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		place?: {
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			geoId?: number | null;
			rating?: number | null;
			reviewCount?: number | null;
			ratingCounts?: RatingCount | null;
			subratings?: Array<{
				name?: string | null;
				rating?: number | null;
			}> | null;
			ranking?: string | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				region?: string | null;
				postalCode?: string | null;
				country?: string | null;
				formatted?: string | null;
			} | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			phone?: string | null;
			website?: string | null;
			priceRange?: string | null;
			image?: string | null;
			isClosed?: boolean | null;
			description?: string | null;
			categories?: Array<string> | null;
			openingHours?: Array<string> | null;
			cuisines?: Array<string> | null;
			amenities?: Array<{
				name?: string | null;
				value?: boolean | null;
			}> | null;
			roomFeatures?: Array<string> | null;
			languages?: Array<string> | null;
			styles?: Array<string> | null;
			roomCount?: number | null;
		} | null;
	}>;
	'tripadvisor.getRestaurant': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		place?: {
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			geoId?: number | null;
			rating?: number | null;
			reviewCount?: number | null;
			ratingCounts?: RatingCount | null;
			subratings?: Array<{
				name?: string | null;
				rating?: number | null;
			}> | null;
			ranking?: string | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				region?: string | null;
				postalCode?: string | null;
				country?: string | null;
				formatted?: string | null;
			} | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			phone?: string | null;
			website?: string | null;
			priceRange?: string | null;
			image?: string | null;
			isClosed?: boolean | null;
			description?: string | null;
			categories?: Array<string> | null;
			openingHours?: Array<string> | null;
			cuisines?: Array<string> | null;
			amenities?: Array<{
				name?: string | null;
				value?: boolean | null;
			}> | null;
			roomFeatures?: Array<string> | null;
			languages?: Array<string> | null;
			styles?: Array<string> | null;
			roomCount?: number | null;
		} | null;
	}>;
	'tripadvisor.listAttractionReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		totalCount?: number | null;
		reviews?: Array<Review> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listAttractionTypes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		geoId?: number | null;
		types?: Array<{
			id?: number | null;
			name?: string | null;
			count?: number | null;
			url?: string | null;
		}> | null;
	}>;
	'tripadvisor.listAttractions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		geoId?: number | null;
		totalCount?: number | null;
		truncated?: boolean | null;
		places?: Array<{
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			rating?: number | null;
			reviewCount?: number | null;
			ranking?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			address?: string | null;
			phone?: string | null;
			priceRange?: string | null;
			cuisines?: Array<string> | null;
			categories?: Array<string> | null;
			description?: string | null;
			image?: string | null;
			award?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listCruiseShipReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		totalCount?: number | null;
		reviews?: Array<Review> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listHotelReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		totalCount?: number | null;
		reviews?: Array<Review> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listHotels': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		geoId?: number | null;
		totalCount?: number | null;
		truncated?: boolean | null;
		places?: Array<{
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			rating?: number | null;
			reviewCount?: number | null;
			ranking?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			address?: string | null;
			phone?: string | null;
			priceRange?: string | null;
			cuisines?: Array<string> | null;
			categories?: Array<string> | null;
			description?: string | null;
			image?: string | null;
			award?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listPlaceReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		totalCount?: number | null;
		reviews?: Array<Review> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listRestaurantReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: number | null;
		totalCount?: number | null;
		reviews?: Array<Review> | null;
		page?: Page | null;
	}>;
	'tripadvisor.listRestaurants': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		geoId?: number | null;
		totalCount?: number | null;
		truncated?: boolean | null;
		places?: Array<{
			locationId?: number | null;
			type?: 'hotel' | 'restaurant' | 'attraction' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			rating?: number | null;
			reviewCount?: number | null;
			ranking?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			address?: string | null;
			phone?: string | null;
			priceRange?: string | null;
			cuisines?: Array<string> | null;
			categories?: Array<string> | null;
			description?: string | null;
			image?: string | null;
			award?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'tripadvisor.search': SocialfetchResult<{
		query?: string | null;
		results?: Array<{
			locationId?: number | null;
			type?: string | null;
			name?: string | null;
			url?: string | null;
			geoId?: number | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
		}> | null;
	}>;
	'tripadvisor.searchCruises': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		geoId?: number | null;
		totalCount?: number | null;
		cruises?: Array<{
			id?: number | null;
			title?: string | null;
			nights?: number | null;
			destination?: string | null;
			departurePort?: string | null;
			arrivalPort?: string | null;
			cruiseLine?: {
				id?: number | null;
				name?: string | null;
			} | null;
			ship?: {
				locationId?: number | null;
				name?: string | null;
				url?: string | null;
				rating?: number | null;
				reviewCount?: number | null;
				image?: string | null;
			} | null;
			itinerary?: Array<{
				day?: number | null;
				port?: string | null;
			}> | null;
			sailings?: Array<{
				id?: number | null;
				departureDate?: string | null;
			}> | null;
		}> | null;
		page?: Page | null;
	}>;
};
