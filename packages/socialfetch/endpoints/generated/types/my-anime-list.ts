// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Anime = {
	id?: number | null;
	name?: string | null;
	subtitle?: string | null;
	url?: string | null;
	imageUrl?: string | null;
};
export type Anime2 = {
	id?: number | null;
	title?: string | null;
	url?: string | null;
	updated?: string | null;
	status?: string | null;
	progress?: string | null;
	score?: string | null;
};
export type AnimeStat = {
	days?: number | null;
	meanScore?: number | null;
	watching?: number | null;
	reading?: number | null;
	completed?: number | null;
	onHold?: number | null;
	dropped?: number | null;
	planned?: number | null;
	totalEntries?: number | null;
	rewatched?: number | null;
	reread?: number | null;
	episodes?: number | null;
	chapters?: number | null;
	volumes?: number | null;
};
export type Character = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	role?: string | null;
	favorites?: number | null;
	voiceActors?: Array<{
		id?: number | null;
		name?: string | null;
		language?: string | null;
		url?: string | null;
		imageUrl?: string | null;
	}> | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	title?: {
		id?: number | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		url?: string | null;
		title?: string | null;
		titleEnglish?: string | null;
		titleJapanese?: string | null;
		alternativeTitles?: {
			english?: string | null;
			synonyms?: Array<string> | null;
			german?: string | null;
			spanish?: string | null;
			french?: string | null;
		} | null;
		type?: string | null;
		episodes?: number | null;
		volumes?: number | null;
		chapters?: number | null;
		status?: string | null;
		aired?: {
			text?: string | null;
			from?: string | null;
			to?: string | null;
		} | null;
		published?: {
			text?: string | null;
			from?: string | null;
			to?: string | null;
		} | null;
		premiered?: {
			year?: number | null;
			season?: string | null;
		} | null;
		broadcast?: string | null;
		producers?: Array<Producer> | null;
		licensors?: Array<Producer> | null;
		studios?: Array<Producer> | null;
		authors?: Array<Producer> | null;
		source?: string | null;
		genres?: Array<Producer> | null;
		themes?: Array<Producer> | null;
		demographics?: Array<Producer> | null;
		serialization?: Array<Producer> | null;
		duration?: {
			text?: string | null;
			minutes?: number | null;
		} | null;
		rating?: {
			code?: string | null;
			text?: string | null;
			isAdult?: boolean | null;
		} | null;
		score?: number | null;
		scoredBy?: number | null;
		rank?: number | null;
		popularity?: number | null;
		members?: number | null;
		favorites?: number | null;
		synopsis?: string | null;
		background?: string | null;
		imageUrl?: string | null;
		links?: {
			official?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			resources?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
		} | null;
		streaming?: Array<{
			name?: string | null;
			kind?: string | null;
			available?: boolean | null;
		}> | null;
		promoVideo?: {
			title?: string | null;
			url?: string | null;
		} | null;
		related?: Array<{
			relation?: string | null;
			mediaKind?: 'anime' | 'manga' | (string & {}) | null;
			id?: number | null;
			title?: string | null;
			format?: string | null;
			url?: string | null;
		}> | null;
		characters?: Array<Character> | null;
		staff?: Array<Staff> | null;
		openingThemes?: Array<OpeningTheme> | null;
		endingThemes?: Array<OpeningTheme> | null;
		latestEpisodeVideos?: Array<LatestEpisodeVideo> | null;
		stacks?: Array<{
			id?: number | null;
			title?: string | null;
			author?: string | null;
			url?: string | null;
			entries?: number | null;
			restacks?: number | null;
		}> | null;
	} | null;
};
export type Data2 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	id?: number | null;
	counts?: {
		watching?: number | null;
		reading?: number | null;
		completed?: number | null;
		onHold?: number | null;
		dropped?: number | null;
		planned?: number | null;
		total?: number | null;
	} | null;
	scores?: Array<{
		score?: number | null;
		percent?: number | null;
		votes?: number | null;
	}> | null;
};
export type Data3 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	kind?: 'news' | 'featured' | (string & {}) | null;
	article?: {
		id?: number | null;
		kind?: 'news' | 'featured' | (string & {}) | null;
		title?: string | null;
		url?: string | null;
		author?: string | null;
		publishedAt?: string | null;
		tags?: Array<string> | null;
		relatedTitles?: Array<{
			kind?: 'anime' | 'manga' | (string & {}) | null;
			id?: number | null;
			title?: string | null;
			url?: string | null;
		}> | null;
		body?: string | null;
		bodyHtml?: string | null;
		imageUrl?: string | null;
		comments?: number | null;
		views?: number | null;
	} | null;
};
export type Data4 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	id?: number | null;
	characters?: Array<Character> | null;
	staff?: Array<Staff> | null;
};
export type Data5 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	id?: number | null;
	pictures?: Array<{
		url?: string | null;
		alt?: string | null;
	}> | null;
};
export type Data6 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	id?: number | null;
	recommendations?: Array<{
		id?: number | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		title?: string | null;
		url?: string | null;
		recommendedBy?: number | null;
		permalink?: string | null;
		items?: Array<{
			text?: string | null;
			username?: string | null;
		}> | null;
	}> | null;
};
export type Data7 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	id?: number | null;
	reviews?: Array<{
		reviewer?: string | null;
		postedAt?: string | null;
		tags?: Array<string> | null;
		rating?: number | null;
		reactions?: Reaction | null;
		helpfulCount?: number | null;
		title?: Title2 | null;
		text?: string | null;
		permalink?: string | null;
		labels?: {
			question?: boolean | null;
			complaint?: boolean | null;
			purchaseIntent?: boolean | null;
			sponsored?: boolean | null;
			sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
		} | null;
	}> | null;
	page?: Page | null;
};
export type Data8 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	kind?: 'news' | 'featured' | (string & {}) | null;
	items?: Array<{
		id?: number | null;
		kind?: 'news' | 'featured' | (string & {}) | null;
		title?: string | null;
		url?: string | null;
		summary?: string | null;
		imageUrl?: string | null;
		author?: string | null;
		publishedAt?: string | null;
		tags?: Array<string> | null;
		comments?: number | null;
		views?: number | null;
	}> | null;
	page?: Page | null;
};
export type LatestEpisodeVideo = {
	title?: string | null;
	episodeTitle?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	videoId?: string | null;
	animeId?: number | null;
	kind?: string | null;
};
export type OpeningTheme = {
	index?: number | null;
	title?: string | null;
	artist?: string | null;
	episodes?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Producer = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	role?: string | null;
};
export type Reaction = {
	nice?: number | null;
	loveIt?: number | null;
	funny?: number | null;
	confusing?: number | null;
	informative?: number | null;
	wellWritten?: number | null;
	creative?: number | null;
};
export type Staff = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	position?: string | null;
};
export type Title = {
	id?: number | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	role?: string | null;
	title?: string | null;
	titleEnglish?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	synopsis?: string | null;
	score?: number | null;
	members?: number | null;
	startDate?: string | null;
	mediaType?: string | null;
	status?: string | null;
	episodes?: number | null;
	duration?: string | null;
	source?: string | null;
	genres?: Array<Producer> | null;
	themes?: Array<Producer> | null;
	demographics?: Array<Producer> | null;
	studios?: Array<Producer> | null;
	authors?: Array<Producer> | null;
	hasVideo?: boolean | null;
};
export type Title2 = {
	id?: number | null;
	mediaKind?: 'anime' | 'manga' | (string & {}) | null;
	title?: string | null;
	url?: string | null;
};
export type MyAnimeListInputs = {
	'myAnimeList.getAnime': {
		id: number | string;
	};
	'myAnimeList.getAnimeEpisode': {
		id: number | string;
		number: number;
	};
	'myAnimeList.getAnimeStatistics': {
		id: number | string;
	};
	'myAnimeList.getCharacter': {
		id: number | string;
	};
	'myAnimeList.getClub': {
		id: number | string;
	};
	'myAnimeList.getCompany': {
		id: number | string;
	};
	'myAnimeList.getFeatured': {
		id: number | string;
	};
	'myAnimeList.getForumTopic': {
		id: number | string;
		cursor?: string;
	};
	'myAnimeList.getManga': {
		id: number | string;
	};
	'myAnimeList.getMangaStatistics': {
		id: number | string;
	};
	'myAnimeList.getNews': {
		id: number | string;
	};
	'myAnimeList.getPerson': {
		id: number | string;
	};
	'myAnimeList.getSeason': {
		year: number;
		season: 'winter' | 'spring' | 'summer' | 'fall';
	};
	'myAnimeList.getStack': {
		id: number | string;
	};
	'myAnimeList.getUser': {
		username: string;
	};
	'myAnimeList.listAnimeCharacters': {
		id: number | string;
	};
	'myAnimeList.listAnimeEpisodes': {
		id: number | string;
		cursor?: string;
	};
	'myAnimeList.listAnimePictures': {
		id: number | string;
	};
	'myAnimeList.listAnimeRecommendations': {
		id: number | string;
	};
	'myAnimeList.listAnimeReviews': {
		id: number | string;
		sort?: 'suggested' | 'newest' | 'mostvoted';
		includeSpoilers?: boolean;
		includePreliminary?: boolean;
		cursor?: string;
		labels?: boolean;
	};
	'myAnimeList.listAnimeVideos': {
		id: number | string;
		cursor?: string;
	};
	'myAnimeList.listFeatured': {
		cursor?: string;
	};
	'myAnimeList.listGenreTitles': {
		id: number | string;
		kind: 'anime' | 'manga';
		cursor?: string;
	};
	'myAnimeList.listMangaCharacters': {
		id: number | string;
	};
	'myAnimeList.listMangaPictures': {
		id: number | string;
	};
	'myAnimeList.listMangaRecommendations': {
		id: number | string;
	};
	'myAnimeList.listMangaReviews': {
		id: number | string;
		sort?: 'suggested' | 'newest' | 'mostvoted';
		includeSpoilers?: boolean;
		includePreliminary?: boolean;
		cursor?: string;
		labels?: boolean;
	};
	'myAnimeList.listNews': {
		cursor?: string;
	};
	'myAnimeList.listSeasons': {
		view?: 'archive' | 'later';
	};
	'myAnimeList.listTop': {
		kind: 'anime' | 'manga';
		type?:
			| 'airing'
			| 'upcoming'
			| 'tv'
			| 'movie'
			| 'ova'
			| 'ona'
			| 'special'
			| 'bypopularity'
			| 'favorite'
			| 'manga'
			| 'novels'
			| 'oneshots'
			| 'doujin'
			| 'manhwa'
			| 'manhua';
		cursor?: string;
	};
	'myAnimeList.listUserActivity': {
		username: string;
		kind?: 'anime' | 'episode' | 'manga';
	};
	'myAnimeList.listUserAnimeList': {
		username: string;
		status?: number;
		cursor?: string;
	};
	'myAnimeList.listUserMangaList': {
		username: string;
		status?: number;
		cursor?: string;
	};
	'myAnimeList.listUserReviews': {
		username: string;
		cursor?: string;
	};
	'myAnimeList.search': {
		query: string;
		kind?: 'anime' | 'manga' | 'character' | 'person';
		cursor?: string;
	};
	'myAnimeList.suggest': {
		query: string;
		kind?:
			| 'anime'
			| 'manga'
			| 'character'
			| 'person'
			| 'user'
			| 'company'
			| 'club'
			| 'news'
			| 'featured'
			| 'forum'
			| 'all';
	};
};
export type MyAnimeListOutputs = {
	'myAnimeList.getAnime': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		title?: {
			id?: number | null;
			mediaKind?: 'anime' | 'manga' | (string & {}) | null;
			url?: string | null;
			title?: string | null;
			titleEnglish?: string | null;
			titleJapanese?: string | null;
			alternativeTitles?: {
				english?: string | null;
				synonyms?: Array<string> | null;
				german?: string | null;
				spanish?: string | null;
				french?: string | null;
			} | null;
			type?: string | null;
			episodes?: number | null;
			volumes?: number | null;
			chapters?: number | null;
			status?: string | null;
			aired?: {
				text?: string | null;
				from?: string | null;
				to?: string | null;
			} | null;
			published?: {
				text?: string | null;
				from?: string | null;
				to?: string | null;
			} | null;
			premiered?: {
				year?: number | null;
				season?: string | null;
			} | null;
			broadcast?: string | null;
			producers?: Array<Producer> | null;
			licensors?: Array<Producer> | null;
			studios?: Array<Producer> | null;
			authors?: Array<Producer> | null;
			source?: string | null;
			genres?: Array<Producer> | null;
			themes?: Array<Producer> | null;
			demographics?: Array<Producer> | null;
			serialization?: Array<Producer> | null;
			duration?: {
				text?: string | null;
				minutes?: number | null;
			} | null;
			rating?: {
				code?: string | null;
				text?: string | null;
				isAdult?: boolean | null;
			} | null;
			score?: number | null;
			scoredBy?: number | null;
			rank?: number | null;
			popularity?: number | null;
			members?: number | null;
			favorites?: number | null;
			synopsis?: string | null;
			background?: string | null;
			imageUrl?: string | null;
			links?: {
				official?: Array<{
					name?: string | null;
					url?: string | null;
				}> | null;
				resources?: Array<{
					name?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			streaming?: Array<{
				name?: string | null;
				kind?: string | null;
				available?: boolean | null;
			}> | null;
			promoVideo?: {
				title?: string | null;
				url?: string | null;
			} | null;
			related?: Array<{
				relation?: string | null;
				mediaKind?: 'anime' | 'manga' | (string & {}) | null;
				id?: number | null;
				title?: string | null;
				format?: string | null;
				url?: string | null;
			}> | null;
			characters?: Array<Character> | null;
			staff?: Array<Staff> | null;
			openingThemes?: Array<OpeningTheme> | null;
			endingThemes?: Array<OpeningTheme> | null;
			latestEpisodeVideos?: Array<LatestEpisodeVideo> | null;
			stacks?: Array<{
				id?: number | null;
				title?: string | null;
				author?: string | null;
				url?: string | null;
				entries?: number | null;
				restacks?: number | null;
			}> | null;
		} | null;
	}>;
	'myAnimeList.getAnimeEpisode': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		animeId?: number | null;
		number?: number | null;
		episode?: {
			number?: number | null;
			title?: string | null;
			titleRomaji?: string | null;
			titleJapanese?: string | null;
			aired?: string | null;
			synopsis?: string | null;
			characters?: Array<{
				id?: number | null;
				name?: string | null;
				role?: string | null;
				voiceActors?: Array<{
					id?: number | null;
					name?: string | null;
					language?: string | null;
				}> | null;
			}> | null;
			discussionUrl?: string | null;
			url?: string | null;
		} | null;
	}>;
	'myAnimeList.getAnimeStatistics': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		counts?: {
			watching?: number | null;
			reading?: number | null;
			completed?: number | null;
			onHold?: number | null;
			dropped?: number | null;
			planned?: number | null;
			total?: number | null;
		} | null;
		scores?: Array<{
			score?: number | null;
			percent?: number | null;
			votes?: number | null;
		}> | null;
	}>;
	'myAnimeList.getCharacter': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		character?: {
			id?: number | null;
			name?: string | null;
			nameNative?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			favorites?: number | null;
			attributes?: Record<string, string> | null;
			description?: string | null;
			animeography?: Array<{
				id?: number | null;
				title?: string | null;
				role?: string | null;
				url?: string | null;
			}> | null;
			mangaography?: Array<{
				id?: number | null;
				title?: string | null;
				role?: string | null;
				url?: string | null;
			}> | null;
			voiceActors?: Array<{
				id?: number | null;
				name?: string | null;
				language?: string | null;
				url?: string | null;
			}> | null;
		} | null;
	}>;
	'myAnimeList.getClub': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		club?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			memberCount?: number | null;
			members?: Array<{
				username?: string | null;
				url?: string | null;
				avatarUrl?: string | null;
			}> | null;
			pictures?: Array<{
				url?: string | null;
				comments?: number | null;
			}> | null;
			pictureCount?: number | null;
			topics?: Array<{
				id?: number | null;
				title?: string | null;
				url?: string | null;
				author?: string | null;
				replies?: number | null;
				lastPostAt?: string | null;
				lastPostBy?: string | null;
			}> | null;
			topicCount?: number | null;
		} | null;
	}>;
	'myAnimeList.getCompany': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		company?: {
			id?: number | null;
			name?: string | null;
			nameJapanese?: string | null;
			synonyms?: Array<string> | null;
			established?: string | null;
			dissolved?: string | null;
			favorites?: number | null;
			description?: string | null;
			links?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			titles?: Array<Title> | null;
		} | null;
	}>;
	'myAnimeList.getFeatured': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'news' | 'featured' | (string & {}) | null;
		article?: {
			id?: number | null;
			kind?: 'news' | 'featured' | (string & {}) | null;
			title?: string | null;
			url?: string | null;
			author?: string | null;
			publishedAt?: string | null;
			tags?: Array<string> | null;
			relatedTitles?: Array<{
				kind?: 'anime' | 'manga' | (string & {}) | null;
				id?: number | null;
				title?: string | null;
				url?: string | null;
			}> | null;
			body?: string | null;
			bodyHtml?: string | null;
			imageUrl?: string | null;
			comments?: number | null;
			views?: number | null;
		} | null;
	}>;
	'myAnimeList.getForumTopic': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topicId?: number | null;
		title?: string | null;
		board?: string | null;
		isLocked?: boolean | null;
		posts?: Array<{
			id?: number | null;
			number?: number | null;
			author?: string | null;
			authorUrl?: string | null;
			postedAt?: string | null;
			body?: string | null;
			bodyHtml?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.getManga': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		title?: {
			id?: number | null;
			mediaKind?: 'anime' | 'manga' | (string & {}) | null;
			url?: string | null;
			title?: string | null;
			titleEnglish?: string | null;
			titleJapanese?: string | null;
			alternativeTitles?: {
				english?: string | null;
				synonyms?: Array<string> | null;
				german?: string | null;
				spanish?: string | null;
				french?: string | null;
			} | null;
			type?: string | null;
			episodes?: number | null;
			volumes?: number | null;
			chapters?: number | null;
			status?: string | null;
			aired?: {
				text?: string | null;
				from?: string | null;
				to?: string | null;
			} | null;
			published?: {
				text?: string | null;
				from?: string | null;
				to?: string | null;
			} | null;
			premiered?: {
				year?: number | null;
				season?: string | null;
			} | null;
			broadcast?: string | null;
			producers?: Array<Producer> | null;
			licensors?: Array<Producer> | null;
			studios?: Array<Producer> | null;
			authors?: Array<Producer> | null;
			source?: string | null;
			genres?: Array<Producer> | null;
			themes?: Array<Producer> | null;
			demographics?: Array<Producer> | null;
			serialization?: Array<Producer> | null;
			duration?: {
				text?: string | null;
				minutes?: number | null;
			} | null;
			rating?: {
				code?: string | null;
				text?: string | null;
				isAdult?: boolean | null;
			} | null;
			score?: number | null;
			scoredBy?: number | null;
			rank?: number | null;
			popularity?: number | null;
			members?: number | null;
			favorites?: number | null;
			synopsis?: string | null;
			background?: string | null;
			imageUrl?: string | null;
			links?: {
				official?: Array<{
					name?: string | null;
					url?: string | null;
				}> | null;
				resources?: Array<{
					name?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			streaming?: Array<{
				name?: string | null;
				kind?: string | null;
				available?: boolean | null;
			}> | null;
			promoVideo?: {
				title?: string | null;
				url?: string | null;
			} | null;
			related?: Array<{
				relation?: string | null;
				mediaKind?: 'anime' | 'manga' | (string & {}) | null;
				id?: number | null;
				title?: string | null;
				format?: string | null;
				url?: string | null;
			}> | null;
			characters?: Array<Character> | null;
			staff?: Array<Staff> | null;
			openingThemes?: Array<OpeningTheme> | null;
			endingThemes?: Array<OpeningTheme> | null;
			latestEpisodeVideos?: Array<LatestEpisodeVideo> | null;
			stacks?: Array<{
				id?: number | null;
				title?: string | null;
				author?: string | null;
				url?: string | null;
				entries?: number | null;
				restacks?: number | null;
			}> | null;
		} | null;
	}>;
	'myAnimeList.getMangaStatistics': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		counts?: {
			watching?: number | null;
			reading?: number | null;
			completed?: number | null;
			onHold?: number | null;
			dropped?: number | null;
			planned?: number | null;
			total?: number | null;
		} | null;
		scores?: Array<{
			score?: number | null;
			percent?: number | null;
			votes?: number | null;
		}> | null;
	}>;
	'myAnimeList.getNews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'news' | 'featured' | (string & {}) | null;
		article?: {
			id?: number | null;
			kind?: 'news' | 'featured' | (string & {}) | null;
			title?: string | null;
			url?: string | null;
			author?: string | null;
			publishedAt?: string | null;
			tags?: Array<string> | null;
			relatedTitles?: Array<{
				kind?: 'anime' | 'manga' | (string & {}) | null;
				id?: number | null;
				title?: string | null;
				url?: string | null;
			}> | null;
			body?: string | null;
			bodyHtml?: string | null;
			imageUrl?: string | null;
			comments?: number | null;
			views?: number | null;
		} | null;
	}>;
	'myAnimeList.getPerson': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		person?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			givenName?: string | null;
			familyName?: string | null;
			alternateNames?: Array<string> | null;
			birthday?: string | null;
			website?: string | null;
			favorites?: number | null;
			more?: Record<string, string> | null;
			about?: string | null;
			voiceRoles?: Array<{
				anime?: {
					id?: number | null;
					title?: string | null;
					url?: string | null;
				} | null;
				character?: {
					id?: number | null;
					name?: string | null;
					url?: string | null;
				} | null;
				role?: string | null;
			}> | null;
			staffPositions?: Array<{
				anime?: {
					id?: number | null;
					title?: string | null;
					url?: string | null;
				} | null;
				position?: string | null;
			}> | null;
			publishedWorks?: Array<{
				manga?: {
					id?: number | null;
					title?: string | null;
					url?: string | null;
				} | null;
				position?: string | null;
			}> | null;
		} | null;
	}>;
	'myAnimeList.getSeason': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		year?: number | null;
		season?: 'winter' | 'spring' | 'summer' | 'fall' | (string & {}) | null;
		titles?: Array<Title> | null;
	}>;
	'myAnimeList.getStack': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		stack?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			description?: string | null;
			kind?: string | null;
			isSpoiler?: boolean | null;
			author?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			restacks?: number | null;
			entries?: Array<Title> | null;
		} | null;
	}>;
	'myAnimeList.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			username?: string | null;
			url?: string | null;
			lastOnline?: string | null;
			joined?: string | null;
			gender?: string | null;
			birthday?: string | null;
			location?: string | null;
			counts?: {
				forumPosts?: number | null;
				reviews?: number | null;
				recommendations?: number | null;
				stacks?: number | null;
				blogPosts?: number | null;
				clubs?: number | null;
			} | null;
			animeStats?: AnimeStat | null;
			mangaStats?: AnimeStat | null;
			favorites?: {
				anime?: Array<Anime> | null;
				manga?: Array<Anime> | null;
				characters?: Array<Anime> | null;
				people?: Array<Anime> | null;
			} | null;
			recentUpdates?: {
				anime?: Array<Anime2> | null;
				manga?: Array<Anime2> | null;
			} | null;
		} | null;
	}>;
	'myAnimeList.listAnimeCharacters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		characters?: Array<Character> | null;
		staff?: Array<Staff> | null;
	}>;
	'myAnimeList.listAnimeEpisodes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		animeId?: number | null;
		episodes?: Array<{
			number?: number | null;
			title?: string | null;
			titleRomaji?: string | null;
			titleJapanese?: string | null;
			aired?: string | null;
			rating?: number | null;
			isFiller?: boolean | null;
			isRecap?: boolean | null;
			forumTopicId?: number | null;
			forumUrl?: string | null;
			forumReplies?: number | null;
			url?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listAnimePictures': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		pictures?: Array<{
			url?: string | null;
			alt?: string | null;
		}> | null;
	}>;
	'myAnimeList.listAnimeRecommendations': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		recommendations?: Array<{
			id?: number | null;
			mediaKind?: 'anime' | 'manga' | (string & {}) | null;
			title?: string | null;
			url?: string | null;
			recommendedBy?: number | null;
			permalink?: string | null;
			items?: Array<{
				text?: string | null;
				username?: string | null;
			}> | null;
		}> | null;
	}>;
	'myAnimeList.listAnimeReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		reviews?: Array<{
			reviewer?: string | null;
			postedAt?: string | null;
			tags?: Array<string> | null;
			rating?: number | null;
			reactions?: Reaction | null;
			helpfulCount?: number | null;
			title?: Title2 | null;
			text?: string | null;
			permalink?: string | null;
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
	'myAnimeList.listAnimeVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		animeId?: number | null;
		videos?: Array<LatestEpisodeVideo> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listFeatured': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'news' | 'featured' | (string & {}) | null;
		items?: Array<{
			id?: number | null;
			kind?: 'news' | 'featured' | (string & {}) | null;
			title?: string | null;
			url?: string | null;
			summary?: string | null;
			imageUrl?: string | null;
			author?: string | null;
			publishedAt?: string | null;
			tags?: Array<string> | null;
			comments?: number | null;
			views?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listGenreTitles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'anime' | 'manga' | (string & {}) | null;
		genreId?: number | null;
		titles?: Array<Title> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listMangaCharacters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		characters?: Array<Character> | null;
		staff?: Array<Staff> | null;
	}>;
	'myAnimeList.listMangaPictures': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		pictures?: Array<{
			url?: string | null;
			alt?: string | null;
		}> | null;
	}>;
	'myAnimeList.listMangaRecommendations': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		recommendations?: Array<{
			id?: number | null;
			mediaKind?: 'anime' | 'manga' | (string & {}) | null;
			title?: string | null;
			url?: string | null;
			recommendedBy?: number | null;
			permalink?: string | null;
			items?: Array<{
				text?: string | null;
				username?: string | null;
			}> | null;
		}> | null;
	}>;
	'myAnimeList.listMangaReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		mediaKind?: 'anime' | 'manga' | (string & {}) | null;
		id?: number | null;
		reviews?: Array<{
			reviewer?: string | null;
			postedAt?: string | null;
			tags?: Array<string> | null;
			rating?: number | null;
			reactions?: Reaction | null;
			helpfulCount?: number | null;
			title?: Title2 | null;
			text?: string | null;
			permalink?: string | null;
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
	'myAnimeList.listNews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'news' | 'featured' | (string & {}) | null;
		items?: Array<{
			id?: number | null;
			kind?: 'news' | 'featured' | (string & {}) | null;
			title?: string | null;
			url?: string | null;
			summary?: string | null;
			imageUrl?: string | null;
			author?: string | null;
			publishedAt?: string | null;
			tags?: Array<string> | null;
			comments?: number | null;
			views?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listSeasons': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		view?: 'archive' | 'later' | (string & {}) | null;
		seasons?: Array<{
			year?: number | null;
			season?: 'winter' | 'spring' | 'summer' | 'fall' | (string & {}) | null;
			url?: string | null;
		}> | null;
		titles?: Array<Title> | null;
	}>;
	'myAnimeList.listTop': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'anime' | 'manga' | (string & {}) | null;
		type?: string | null;
		results?: Array<{
			rank?: number | null;
			id?: number | null;
			title?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			mediaType?: string | null;
			episodes?: number | null;
			volumes?: number | null;
			aired?: string | null;
			members?: number | null;
			score?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listUserActivity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		kind?: 'anime' | 'episode' | 'manga' | (string & {}) | null;
		entries?: Array<{
			title?: string | null;
			url?: string | null;
			description?: string | null;
			mediaType?: string | null;
			status?: string | null;
			progress?: number | null;
			total?: number | null;
			publishedAt?: string | null;
		}> | null;
	}>;
	'myAnimeList.listUserAnimeList': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		entries?: Array<{
			id?: number | null;
			title?: string | null;
			titleEnglish?: string | null;
			status?: number | null;
			statusLabel?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			score?: number | null;
			tags?: string | null;
			isRewatching?: boolean | null;
			watchedEpisodes?: number | null;
			totalEpisodes?: number | null;
			airingStatus?: number | null;
			studios?: Array<string> | null;
			licensors?: Array<string> | null;
			season?: string | null;
			totalMembers?: number | null;
			totalScores?: number | null;
			scoreValue?: number | null;
			scoreDiff?: number | null;
			popularity?: number | null;
			hasEpisodeVideo?: boolean | null;
			hasPromotionVideo?: boolean | null;
			hasVideo?: boolean | null;
			videoUrl?: string | null;
			genres?: Array<Producer> | null;
			demographics?: Array<Producer> | null;
			url?: string | null;
			imageUrl?: string | null;
			mediaType?: string | null;
			rating?: string | null;
			startDate?: string | null;
			finishDate?: string | null;
			airedFrom?: string | null;
			airedTo?: string | null;
			days?: number | null;
			notes?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listUserMangaList': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		entries?: Array<{
			id?: number | null;
			mangaId?: number | null;
			title?: string | null;
			titleEnglish?: string | null;
			status?: number | null;
			statusLabel?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			score?: number | null;
			tags?: string | null;
			isRereading?: boolean | null;
			chaptersRead?: number | null;
			volumesRead?: number | null;
			totalChapters?: number | null;
			totalVolumes?: number | null;
			publishingStatus?: number | null;
			magazines?: Array<string> | null;
			totalMembers?: number | null;
			totalScores?: number | null;
			scoreValue?: number | null;
			scoreDiff?: number | null;
			popularity?: number | null;
			genres?: Array<Producer> | null;
			demographics?: Array<Producer> | null;
			url?: string | null;
			imageUrl?: string | null;
			mediaType?: string | null;
			startDate?: string | null;
			finishDate?: string | null;
			publishedFrom?: string | null;
			publishedTo?: string | null;
			days?: number | null;
			retail?: string | null;
			notes?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.listUserReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		reviews?: Array<{
			reviewer?: string | null;
			postedAt?: string | null;
			tags?: Array<string> | null;
			rating?: number | null;
			reactions?: Reaction | null;
			helpfulCount?: number | null;
			title?: Title2 | null;
			text?: string | null;
			permalink?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		kind?: 'anime' | 'manga' | 'character' | 'person' | (string & {}) | null;
		results?: Array<{
			id?: number | null;
			kind?: string | null;
			title?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			snippet?: string | null;
			type?: string | null;
			episodes?: number | null;
			score?: number | null;
			works?: Array<{
				kind?: string | null;
				id?: number | null;
				title?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
		page?: Page | null;
	}>;
	'myAnimeList.suggest': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		kind?:
			| 'anime'
			| 'manga'
			| 'character'
			| 'person'
			| 'user'
			| 'company'
			| 'club'
			| 'news'
			| 'featured'
			| 'forum'
			| 'all'
			| (string & {})
			| null;
		categories?: Array<{
			type?: string | null;
			items?: Array<{
				id?: number | null;
				kind?: string | null;
				name?: string | null;
				url?: string | null;
				imageUrl?: string | null;
				thumbnailUrl?: string | null;
				payload?: Record<string, unknown> | null;
			}> | null;
		}> | null;
	}>;
};
