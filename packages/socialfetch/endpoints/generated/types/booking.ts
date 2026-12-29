// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Score = {
	category?: string | null;
	label?: string | null;
	score?: number | null;
	count?: number | null;
};
export type BookingInputs = {
	'booking.getProperty': {
		url: string;
		language?: string;
		currency?: string;
	};
	'booking.listPropertyReviews': {
		propertyId: number | string;
		sort?: 'relevance' | 'newest' | 'oldest' | 'score_highest' | 'score_lowest';
		language?: string;
		travellerType?:
			| 'families'
			| 'couples'
			| 'groups_of_friends'
			| 'solo_travellers'
			| 'business_travellers';
		season?: 'mar_may' | 'jun_aug' | 'sep_nov' | 'dec_feb';
		query?: string;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'booking.searchProperties': {
		query: string;
		checkIn?: string;
		checkOut?: string;
		adults?: number;
		childrenAges?: Array<number> | string;
		rooms?: number;
		currency?: string;
		language?: string;
		country?: string;
		filters?: Array<string> | string;
		sort?:
			| 'popularity'
			| 'homes_first'
			| 'price_lowest_first'
			| 'price_highest_first'
			| 'stars_highest_first'
			| 'stars_lowest_first'
			| 'stars_and_price'
			| 'distance'
			| 'review_score';
		limit?: number;
		cursor?: string;
	};
};
export type BookingOutputs = {
	'booking.getProperty': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		property?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			pageName?: string | null;
			accommodationType?: string | null;
			accommodationTypeId?: number | null;
			stars?: number | null;
			starsType?: 'stars' | 'squares' | 'other' | (string & {}) | null | null;
			description?: string | null;
			finePrint?: string | null;
			address?: string | null;
			city?: string | null;
			postalCode?: string | null;
			region?: string | null;
			countryCode?: string | null;
			latitude?: number | null;
			longitude?: number | null;
			reviewScore?: number | null;
			reviewCount?: number | null;
			scores?: Array<Score> | null;
			currency?: string | null;
			brand?: {
				id?: number | null;
				name?: string | null;
				logo?: string | null;
			} | null;
			languagesSpoken?: Array<string> | null;
			popularFacilities?: Array<string> | null;
			highlights?: Array<{
				category?: string | null;
				items?: Array<string> | null;
			}> | null;
			meals?: Array<{
				type?: string | null;
				offer?: string | null;
				price?: string | null;
				styles?: Array<string> | null;
				cuisines?: Array<string> | null;
				dietary?: Array<string> | null;
				food?: Array<string> | null;
				drinks?: Array<string> | null;
				hours?: {
					from?: string | null;
					until?: string | null;
				} | null;
				score?: number | null;
				scoreCount?: number | null;
			}> | null;
			rooms?: Array<{
				id?: number | null;
				name?: string | null;
				description?: string | null;
				sizeM2?: number | null;
				beds?: Array<{
					type?: string | null;
					count?: number | null;
				}> | null;
				bedArrangements?: number | null;
				maxGuests?: number | null;
				maxAdults?: number | null;
				maxChildren?: number | null;
				bathrooms?: number | null;
				smoking?: boolean | null;
				facilities?: Array<string> | null;
				photos?: Array<string> | null;
			}> | null;
			photos?: Array<{
				id?: number | null;
				url?: string | null;
				caption?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			photoCount?: number | null;
			policies?: {
				checkIn?: {
					from?: string | null;
					until?: string | null;
				} | null;
				checkOut?: {
					from?: string | null;
					until?: string | null;
				} | null;
				minCheckInAge?: number | null;
				pets?: string | null;
				petCharges?: string | null;
				childrenAllowed?: boolean | null;
				minChildAge?: number | null;
				cribsAllowed?: boolean | null;
				extraBedsAllowed?: boolean | null;
				childRules?: Array<{
					ageFrom?: number | null;
					ageTo?: number | null;
					bed?: string | null;
					price?: string | null;
					priceType?: string | null;
					priceMode?: string | null;
				}> | null;
				groupLimit?: number | null;
				quietHours?: {
					from?: string | null;
					until?: string | null;
				} | null;
				curfew?: {
					from?: string | null;
					until?: string | null;
				} | null;
				partiesAllowed?: boolean | null;
				smokingAllowed?: boolean | null;
				acceptedCards?: Array<string> | null;
				acceptsCash?: boolean | null;
				rules?: Array<string> | null;
			} | null;
			questions?: Array<{
				id?: number | null;
				question?: string | null;
				answer?: string | null;
				askedOn?: string | null;
				answeredOn?: string | null;
			}> | null;
			preferredPartner?: boolean | null;
			travelProud?: boolean | null;
			wheelchairAccessible?: boolean | null;
			sustainable?: boolean | null;
			newlyOpened?: boolean | null;
		} | null;
	}>;
	'booking.listPropertyReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		propertyId?: number | null;
		totalCount?: number | null;
		scores?: Array<Score> | null;
		reviews?: Array<{
			id?: string | null;
			score?: number | null;
			title?: string | null;
			positive?: string | null;
			negative?: string | null;
			language?: string | null;
			createdAt?: string | null;
			guest?: {
				name?: string | null;
				anonymous?: boolean | null;
				countryCode?: string | null;
				country?: string | null;
				travellerType?: string | null;
				avatar?: string | null;
			} | null;
			stay?: {
				roomName?: string | null;
				roomId?: number | null;
				checkIn?: string | null;
				checkOut?: string | null;
				nights?: number | null;
			} | null;
			photos?: Array<string> | null;
			helpfulVotes?: number | null;
			propertyReply?: string | null;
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
			offset?: number | null;
		} | null;
	}>;
	'booking.searchProperties': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		destination?: {
			id?: number | null;
			type?: string | null;
			name?: string | null;
			countryCode?: string | null;
		} | null;
		stay?: {
			checkIn?: string | null;
			checkOut?: string | null;
			nights?: number | null;
			adults?: number | null;
			childrenAges?: Array<number> | null;
			rooms?: number | null;
			currency?: string | null;
			language?: string | null;
			country?: string | null;
		} | null;
		totalCount?: number | null;
		properties?: Array<{
			id?: number | null;
			name?: string | null;
			url?: string | null;
			pageName?: string | null;
			accommodationType?: string | null;
			accommodationTypeId?: number | null;
			stars?: number | null;
			starsType?: 'stars' | 'squares' | 'other' | (string & {}) | null | null;
			reviewScore?: number | null;
			reviewScoreLabel?: string | null;
			reviewCount?: number | null;
			locationScore?: number | null;
			externalReviewScore?: number | null;
			externalReviewCount?: number | null;
			address?: string | null;
			city?: string | null;
			countryCode?: string | null;
			latitude?: number | null;
			longitude?: number | null;
			district?: string | null;
			distanceFromCentre?: string | null;
			publicTransport?: string | null;
			photo?: string | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
				text?: string | null;
				taxesIncluded?: boolean | null;
				taxesAndCharges?: number | null;
				originalAmount?: number | null;
				perNight?: number | null;
				propertyAmount?: number | null;
				propertyCurrency?: string | null;
			} | null;
			soldOut?: boolean | null;
			freeCancellation?: boolean | null;
			noPrepayment?: boolean | null;
			mealPlan?: string | null;
			rooms?: Array<{
				name?: string | null;
				count?: number | null;
				beds?: number | null;
				bedrooms?: number | null;
				bathrooms?: number | null;
				area?: string | null;
			}> | null;
			highlights?: Array<string> | null;
			sponsored?: boolean | null;
			sustainabilityCertified?: boolean | null;
		}> | null;
		availableFilters?: Array<{
			field?: string | null;
			title?: string | null;
			options?: Array<{
				id?: string | null;
				label?: string | null;
				count?: number | null;
				selected?: boolean | null;
			}> | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
			offset?: number | null;
			droppedCount?: number | null;
		} | null;
	}>;
};
