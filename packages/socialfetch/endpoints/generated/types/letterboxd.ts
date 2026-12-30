// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Similar = {
	slug?: string | null;
	id?: number | null;
	shortCode?: string | null;
	shortUrl?: string | null;
	title?: string | null;
	year?: number | null;
};
export type User = {
	username?: string | null;
	displayName?: string | null;
	avatar?: string | null;
	badge?: string | null;
};
export type User2 = {
	username?: string | null;
	displayName?: string | null;
	avatar?: string | null;
	badge?: string | null;
	followersCount?: number | null;
	followingCount?: number | null;
	filmsWatched?: number | null;
	listsCount?: number | null;
	likesCount?: number | null;
};
export type LetterboxdInputs = {
	'letterboxd.getFilm': {
		slug: string;
	};
	'letterboxd.getList': {
		username: string;
		slug: string;
	};
	'letterboxd.getReview': {
		username: string;
		slug: string;
		entry?: number;
	};
	'letterboxd.getUser': {
		username: string;
	};
	'letterboxd.getUserActivity': {
		username: string;
	};
	'letterboxd.getUserStats': {
		username: string;
	};
	'letterboxd.listPersonFilms': {
		role:
			| 'director'
			| 'actor'
			| 'writer'
			| 'composer'
			| 'studio'
			| 'producer'
			| 'executive-producer'
			| 'editor'
			| 'cinematography'
			| 'original-writer'
			| 'story'
			| 'production-design'
			| 'art-direction'
			| 'set-decoration'
			| 'costume-design'
			| 'makeup'
			| 'hairstyling'
			| 'sound'
			| 'visual-effects'
			| 'stunts'
			| 'casting'
			| 'lighting'
			| 'camera-operator'
			| 'assistant-director'
			| 'additional-directing'
			| 'additional-photography'
			| 'special-effects'
			| 'songs';
		slug: string;
	};
	'letterboxd.listPopularMembers': Record<string, never>;
	'letterboxd.listUserDiary': {
		username: string;
	};
	'letterboxd.listUserFilms': {
		username: string;
	};
	'letterboxd.listUserFollowers': {
		username: string;
	};
	'letterboxd.listUserFollowing': {
		username: string;
	};
	'letterboxd.listUserLists': {
		username: string;
	};
	'letterboxd.listUserReviews': {
		username: string;
		labels?: boolean;
	};
	'letterboxd.listUserTags': {
		username: string;
	};
	'letterboxd.listUserWatchlist': {
		username: string;
	};
};
export type LetterboxdOutputs = {
	'letterboxd.getFilm': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		url?: string | null;
		film?: {
			id?: number | null;
			slug?: string | null;
			shortCode?: string | null;
			shortUrl?: string | null;
			title?: string | null;
			year?: number | null;
			kind?: 'movie' | 'tv' | (string & {}) | null | null;
			originalTitle?: string | null;
			originalTitleLanguage?: string | null;
			tagline?: string | null;
			description?: string | null;
			runtimeMinutes?: number | null;
			tmdb?: {
				id?: number | null;
				type?: 'movie' | 'tv' | (string & {}) | null | null;
			} | null;
			imdbId?: string | null;
			directors?: Array<{
				name?: string | null;
				slug?: string | null;
			}> | null;
			cast?: Array<{
				name?: string | null;
				slug?: string | null;
				character?: string | null;
			}> | null;
			crew?: Array<{
				department?: string | null;
				people?: Array<{
					name?: string | null;
					slug?: string | null;
				}> | null;
			}> | null;
			studios?: Array<{
				name?: string | null;
				slug?: string | null;
			}> | null;
			countries?: Array<{
				name?: string | null;
				slug?: string | null;
			}> | null;
			primaryLanguage?: {
				name?: string | null;
				slug?: string | null;
			} | null;
			spokenLanguages?: Array<{
				name?: string | null;
				slug?: string | null;
			}> | null;
			alternativeTitles?: Array<string> | null;
			genres?: Array<string> | null;
			themes?: Array<{
				name?: string | null;
				kind?: 'theme' | 'mini_theme' | (string & {}) | null;
			}> | null;
			releases?: Array<{
				date?: string | null;
				country?: string | null;
				type?: string | null;
				certification?: string | null;
				note?: string | null;
			}> | null;
			poster?: string | null;
			backdrop?: string | null;
			trailer?: {
				youtubeId?: string | null;
			} | null;
			rating?: {
				average?: number | null;
				count?: number | null;
				reviewCount?: number | null;
				best?: number | null;
				worst?: number | null;
			} | null;
			similar?: Array<Similar> | null;
			popularReviews?: Array<{
				id?: number | null;
				author?: {
					username?: string | null;
					displayName?: string | null;
				} | null;
				rating?: number | null;
				likes?: number | null;
				commentCount?: number | null;
				containsSpoilers?: boolean | null;
				text?: string | null;
				textTruncated?: boolean | null;
				watchedDate?: string | null;
				film?: Similar | null;
				tags?: Array<string> | null;
				rewatch?: boolean | null;
				url?: string | null;
			}> | null;
			collection?: {
				slug?: string | null;
			} | null;
		} | null;
	}>;
	'letterboxd.getList': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		list?: {
			slug?: string | null;
			title?: string | null;
			author?: {
				username?: string | null;
				displayName?: string | null;
			} | null;
			publishedAt?: string | null;
			updatedAt?: string | null;
			description?: string | null;
			descriptionTruncated?: boolean | null;
			tags?: Array<string> | null;
			films?: Array<Similar> | null;
			filmCount?: number | null;
			likes?: number | null;
			clones?: number | null;
			visibility?: string | null;
			url?: string | null;
		} | null;
	}>;
	'letterboxd.getReview': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		review?: {
			id?: number | null;
			entry?: number | null;
			rewatch?: boolean | null;
			author?: {
				username?: string | null;
				displayName?: string | null;
				badge?: string | null;
			} | null;
			film?: Similar | null;
			rating?: number | null;
			watchedDate?: string | null;
			text?: string | null;
			containsSpoilers?: boolean | null;
			tags?: Array<string> | null;
			likes?: number | null;
			url?: string | null;
		} | null;
	}>;
	'letterboxd.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		totalFilms?: number | null;
	}>;
	'letterboxd.getUserActivity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			username?: string | null;
			displayName?: string | null;
		} | null;
		activity?: Array<{
			kind?:
				| 'watch'
				| 'review'
				| 'list'
				| 'story'
				| 'other'
				| (string & {})
				| null;
			guid?: string | null;
			title?: string | null;
			url?: string | null;
			publishedAt?: string | null;
			watchedDate?: string | null;
			rewatch?: boolean | null;
			film?: {
				slug?: string | null;
				title?: string | null;
				year?: number | null;
				tmdbMovieId?: number | null;
				tmdbTvId?: number | null;
				poster?: string | null;
			} | null;
			rating?: number | null;
			liked?: boolean | null;
			reviewText?: string | null;
			list?: {
				description?: string | null;
				films?: Array<{
					slug?: string | null;
					title?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			storyText?: string | null;
			creator?: string | null;
		}> | null;
	}>;
	'letterboxd.getUserStats': SocialfetchResult<{
		lookupStatus?: 'found' | 'restricted' | 'not_found' | (string & {}) | null;
		user?: User | null;
		stats?: {
			filmCount?: number | null;
			hours?: number | null;
			directors?: number | null;
			countries?: number | null;
			longestStreak?: {
				value?: string | null;
				note?: string | null;
			} | null;
			twoPlusFilmDays?: number | null;
			statistics?: Array<{
				label?: string | null;
				value?: string | null;
			}> | null;
			listProgress?: Array<{
				name?: string | null;
				total?: number | null;
				url?: string | null;
			}> | null;
		} | null;
		url?: string | null;
	}>;
	'letterboxd.listPersonFilms': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		person?: {
			role?:
				| 'director'
				| 'actor'
				| 'writer'
				| 'composer'
				| 'studio'
				| 'producer'
				| 'executive-producer'
				| 'editor'
				| 'cinematography'
				| 'original-writer'
				| 'story'
				| 'production-design'
				| 'art-direction'
				| 'set-decoration'
				| 'costume-design'
				| 'makeup'
				| 'hairstyling'
				| 'sound'
				| 'visual-effects'
				| 'stunts'
				| 'casting'
				| 'lighting'
				| 'camera-operator'
				| 'assistant-director'
				| 'additional-directing'
				| 'additional-photography'
				| 'special-effects'
				| 'songs'
				| (string & {})
				| null;
			slug?: string | null;
			name?: string | null;
			heading?: string | null;
			tmdbId?: number | null;
			image?: string | null;
			bio?: string | null;
			bioTruncated?: boolean | null;
			films?: Array<Similar> | null;
		} | null;
	}>;
	'letterboxd.listPopularMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		users?: Array<{
			username?: string | null;
			displayName?: string | null;
			avatar?: string | null;
			badge?: string | null;
			filmsWatched?: number | null;
			listsCount?: number | null;
			likesCount?: number | null;
			reviewsCount?: number | null;
		}> | null;
	}>;
	'letterboxd.listUserDiary': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		totalEntries?: number | null;
		entries?: Array<{
			viewingId?: number | null;
			film?: Similar | null;
			watchedDate?: string | null;
			rating?: number | null;
			liked?: boolean | null;
			rewatch?: boolean | null;
			hasReview?: boolean | null;
			entry?: number | null;
			entryUrl?: string | null;
			reviewUrl?: string | null;
		}> | null;
	}>;
	'letterboxd.listUserFilms': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		totalFilms?: number | null;
		films?: Array<{
			film?: Similar | null;
			rating?: number | null;
			liked?: boolean | null;
		}> | null;
	}>;
	'letterboxd.listUserFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		users?: Array<User2> | null;
	}>;
	'letterboxd.listUserFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		users?: Array<User2> | null;
	}>;
	'letterboxd.listUserLists': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		lists?: Array<{
			id?: number | null;
			owner?: string | null;
			slug?: string | null;
			title?: string | null;
			url?: string | null;
			filmCount?: number | null;
			likes?: number | null;
			comments?: number | null;
			note?: string | null;
			posterSlugs?: Array<string> | null;
		}> | null;
	}>;
	'letterboxd.listUserReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		reviews?: Array<{
			id?: number | null;
			author?: {
				username?: string | null;
				displayName?: string | null;
			} | null;
			rating?: number | null;
			likes?: number | null;
			commentCount?: number | null;
			containsSpoilers?: boolean | null;
			text?: string | null;
			textTruncated?: boolean | null;
			watchedDate?: string | null;
			film?: Similar | null;
			tags?: Array<string> | null;
			rewatch?: boolean | null;
			url?: string | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
	}>;
	'letterboxd.listUserTags': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
		tags?: Array<{
			name?: string | null;
			slug?: string | null;
			count?: number | null;
		}> | null;
	}>;
	'letterboxd.listUserWatchlist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		user?: User | null;
		totalFilms?: number | null;
		films?: Array<Similar> | null;
	}>;
};
