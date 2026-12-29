// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Book = {
	id?: number | null;
	workId?: number | null;
	title?: string | null;
	url?: string | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type TopBook = {
	id?: number | null;
	workId?: number | null;
	title?: string | null;
	url?: string | null;
	cover?: string | null;
	authors?: Array<{
		id?: number | null;
		name?: string | null;
		url?: string | null;
	}> | null;
	averageRating?: number | null;
	ratingsCount?: number | null;
	publishedYear?: number | null;
	editionsCount?: number | null;
};
export type GoodreadsInputs = {
	'goodreads.getAuthor': {
		authorId: number | string;
	};
	'goodreads.getBook': {
		bookId: number | string;
	};
	'goodreads.getList': {
		listId: number | string;
		page?: number;
	};
	'goodreads.getSeries': {
		seriesId: number | string;
		page?: number;
	};
	'goodreads.listAuthorBooks': {
		authorId: number | string;
		page?: number;
	};
	'goodreads.listBookEditions': {
		bookId: number | string;
		limit?: number;
		cursor?: string;
	};
	'goodreads.listBookReviews': {
		bookId: number | string;
		sort?: 'default' | 'newest' | 'oldest';
		rating?: number;
		language?: string;
		query?: string;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'goodreads.listLists': {
		tag: string;
		page?: number;
	};
	'goodreads.listQuotes': {
		tag?: string;
		authorId?: number | string;
		page?: number;
	};
	'goodreads.listReviewComments': {
		reviewId: string | number;
		sort?: 'newest' | 'oldest';
		cursor?: string;
		labels?: boolean;
	};
	'goodreads.searchBooks': {
		query: string;
	};
};
export type GoodreadsOutputs = {
	'goodreads.getAuthor': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		author?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			image?: string | null;
			bornAt?: string | null;
			birthPlace?: string | null;
			diedAt?: string | null;
			website?: string | null;
			genres?: Array<string> | null;
			influences?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			bio?: string | null;
			followers?: number | null;
			averageRating?: number | null;
			ratingsCount?: number | null;
			reviewCount?: number | null;
			worksCount?: number | null;
			topBooks?: Array<TopBook> | null;
			series?: Array<{
				id?: number | null;
				title?: string | null;
				url?: string | null;
			}> | null;
		} | null;
	}>;
	'goodreads.getBook': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		book?: {
			id?: number | null;
			workId?: number | null;
			url?: string | null;
			title?: string | null;
			fullTitle?: string | null;
			originalTitle?: string | null;
			description?: string | null;
			descriptionHtml?: string | null;
			cover?: string | null;
			authors?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
				role?: string | null;
				isGoodreadsAuthor?: boolean | null;
				image?: string | null;
				followers?: number | null;
				worksCount?: number | null;
			}> | null;
			series?: Array<{
				title?: string | null;
				url?: string | null;
				id?: number | null;
				position?: string | null;
			}> | null;
			genres?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			format?: string | null;
			pages?: number | null;
			publisher?: string | null;
			publishedAt?: string | null;
			firstPublishedAt?: string | null;
			language?: string | null;
			isbn?: string | null;
			isbn13?: string | null;
			asin?: string | null;
			rating?: {
				average?: number | null;
				count?: number | null;
				reviewCount?: number | null;
				distribution?: Array<number> | null;
				reviewsByLanguage?: Array<{
					language?: string | null;
					count?: number | null;
				}> | null;
			} | null;
			awards?: Array<{
				name?: string | null;
				url?: string | null;
				category?: string | null;
				year?: number | null;
				designation?: string | null;
			}> | null;
			places?: Array<{
				name?: string | null;
				country?: string | null;
				url?: string | null;
				year?: number | null;
			}> | null;
			characters?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			quotesCount?: number | null;
			questionsCount?: number | null;
		} | null;
	}>;
	'goodreads.getList': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		list?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			description?: string | null;
			booksCount?: number | null;
			voters?: number | null;
			likes?: number | null;
			tags?: Array<string> | null;
			books?: Array<{
				id?: number | null;
				workId?: number | null;
				title?: string | null;
				url?: string | null;
				cover?: string | null;
				authors?: Array<{
					id?: number | null;
					name?: string | null;
					url?: string | null;
				}> | null;
				averageRating?: number | null;
				ratingsCount?: number | null;
				publishedYear?: number | null;
				editionsCount?: number | null;
				rank?: number | null;
				score?: number | null;
				votes?: number | null;
			}> | null;
		} | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'goodreads.getSeries': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		series?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			description?: string | null;
			primaryWorksCount?: number | null;
			totalWorksCount?: number | null;
			books?: Array<{
				id?: number | null;
				workId?: number | null;
				title?: string | null;
				url?: string | null;
				cover?: string | null;
				authors?: Array<{
					id?: number | null;
					name?: string | null;
					url?: string | null;
				}> | null;
				averageRating?: number | null;
				ratingsCount?: number | null;
				publishedYear?: number | null;
				editionsCount?: number | null;
				position?: string | null;
				titleWithoutSeries?: string | null;
				pages?: number | null;
				reviewCount?: number | null;
				description?: string | null;
			}> | null;
		} | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'goodreads.listAuthorBooks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		author?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
		} | null;
		books?: Array<TopBook> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'goodreads.listBookEditions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		book?: Book | null;
		totalCount?: number | null;
		editions?: Array<{
			id?: number | null;
			title?: string | null;
			fullTitle?: string | null;
			url?: string | null;
			cover?: string | null;
			author?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
				role?: string | null;
			} | null;
			format?: string | null;
			pages?: number | null;
			publisher?: string | null;
			publishedAt?: string | null;
			language?: string | null;
			isbn?: string | null;
			isbn13?: string | null;
			asin?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'goodreads.listBookReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		book?: Book | null;
		totalCount?: number | null;
		reviews?: Array<{
			id?: string | null;
			url?: string | null;
			author?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
				avatar?: string | null;
				isAuthor?: boolean | null;
				followers?: number | null;
				reviewCount?: number | null;
			} | null;
			rating?: number | null;
			text?: string | null;
			textHtml?: string | null;
			containsSpoilers?: boolean | null;
			likes?: number | null;
			commentCount?: number | null;
			shelf?: string | null;
			tags?: Array<string> | null;
			recommendFor?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'goodreads.listLists': SocialfetchResult<{
		tag?: string | null;
		lists?: Array<{
			id?: number | null;
			title?: string | null;
			url?: string | null;
			booksCount?: number | null;
			voters?: number | null;
			covers?: Array<string> | null;
		}> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'goodreads.listQuotes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tag?: string | null;
		author?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
		} | null;
		quotes?: Array<{
			id?: number | null;
			text?: string | null;
			url?: string | null;
			author?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
			} | null;
			book?: {
				title?: string | null;
				url?: string | null;
				workId?: number | null;
			} | null;
			tags?: Array<string> | null;
			likes?: number | null;
			image?: string | null;
		}> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
	'goodreads.listReviewComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reviewId?: string | null;
		totalCount?: number | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			textHtml?: string | null;
			author?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
				avatar?: string | null;
				isAuthor?: boolean | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			labels?: Label | null;
		}> | null;
		truncated?: boolean | null;
		page?: Page | null;
	}>;
	'goodreads.searchBooks': SocialfetchResult<{
		query?: string | null;
		books?: Array<{
			id?: number | null;
			workId?: number | null;
			title?: string | null;
			url?: string | null;
			cover?: string | null;
			authors?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			averageRating?: number | null;
			ratingsCount?: number | null;
			publishedYear?: number | null;
			editionsCount?: number | null;
			titleWithoutSeries?: string | null;
			pages?: number | null;
			rank?: number | null;
			description?: string | null;
		}> | null;
	}>;
};
