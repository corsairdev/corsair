// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type TrustpilotInputs = {
	'trustpilot.getBusiness': {
		domain: string;
	};
	'trustpilot.listBusinessReviews': {
		domain: string;
		sort?: 'recency' | 'relevance';
		language?: string;
		stars?: Array<number> | string;
		date?: 'last30days' | 'last3months' | 'last6months' | 'last12months';
		query?: string;
		topic?: string;
		verified?: boolean;
		withReplies?: boolean;
		cursor?: string;
		labels?: boolean;
	};
	'trustpilot.searchBusinesses': {
		query: string;
		minTrustScore?: '3' | '4' | '4.5';
		minReviews?: '25' | '50' | '100' | '250' | '500';
		claimed?: boolean;
		location?: string;
		cursor?: string;
	};
};
export type TrustpilotOutputs = {
	'trustpilot.getBusiness': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		domain?: string | null;
		business?: {
			id?: string | null;
			domain?: string | null;
			name?: string | null;
			url?: string | null;
			logoUrl?: string | null;
			trustScore?: number | null;
			stars?: number | null;
			reviewCount?: number | null;
			websiteUrl?: string | null;
			description?: string | null;
			reviewCountLast12Months?: number | null;
			ratingDistribution?: {
				one?: number | null;
				two?: number | null;
				three?: number | null;
				four?: number | null;
				five?: number | null;
			} | null;
			languages?: Array<{
				code?: string | null;
				name?: string | null;
				reviewCount?: number | null;
			}> | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
				isPrimary?: boolean | null;
			}> | null;
			countryCode?: string | null;
			contact?: {
				address?: string | null;
				city?: string | null;
				zipCode?: string | null;
				country?: string | null;
				email?: string | null;
				phone?: string | null;
			} | null;
			isClaimed?: boolean | null;
			claimedAt?: string | null;
			isClosed?: boolean | null;
			isTemporarilyClosed?: boolean | null;
			isCollectingReviews?: boolean | null;
			verification?: {
				identity?: boolean | null;
				paymentMethod?: boolean | null;
				google?: boolean | null;
			} | null;
			replyBehavior?: {
				replyPercentage?: number | null;
				averageDaysToReply?: number | null;
				negativeReviewCount?: number | null;
				negativeReviewsRepliedCount?: number | null;
				lastReplyToNegativeReviewAt?: string | null;
			} | null;
			alerts?: Array<string> | null;
			reviewSummary?: string | null;
			topics?: Array<{
				id?: string | null;
				name?: string | null;
				summary?: string | null;
			}> | null;
			similarBusinesses?: Array<{
				id?: string | null;
				domain?: string | null;
				name?: string | null;
				url?: string | null;
				logoUrl?: string | null;
				trustScore?: number | null;
				stars?: number | null;
				reviewCount?: number | null;
			}> | null;
		} | null;
	}>;
	'trustpilot.listBusinessReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		domain?: string | null;
		businessId?: string | null;
		businessName?: string | null;
		totalResults?: number | null;
		reviews?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			text?: string | null;
			rating?: number | null;
			language?: string | null;
			publishedAt?: string | null;
			experiencedAt?: string | null;
			updatedAt?: string | null;
			likes?: number | null;
			isVerified?: boolean | null;
			verificationLevel?: string | null;
			source?: string | null;
			author?: {
				id?: string | null;
				name?: string | null;
				countryCode?: string | null;
				reviewCount?: number | null;
				imageUrl?: string | null;
				isVerified?: boolean | null;
			} | null;
			reply?: {
				text?: string | null;
				publishedAt?: string | null;
				updatedAt?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'trustpilot.searchBusinesses': SocialfetchResult<{
		query?: string | null;
		totalResults?: number | null;
		businesses?: Array<{
			id?: string | null;
			domain?: string | null;
			name?: string | null;
			url?: string | null;
			logoUrl?: string | null;
			trustScore?: number | null;
			stars?: number | null;
			reviewCount?: number | null;
			websiteUrl?: string | null;
			email?: string | null;
			phone?: string | null;
			location?: {
				address?: string | null;
				city?: string | null;
				zipCode?: string | null;
				country?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			isRecommended?: boolean | null;
		}> | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			parentName?: string | null;
		}> | null;
		page?: Page | null;
	}>;
};
