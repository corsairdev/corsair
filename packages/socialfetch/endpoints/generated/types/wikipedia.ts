// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type CategoryInfo = {
	size?: number | null;
	pages?: number | null;
	files?: number | null;
	subcats?: number | null;
	hidden?: boolean | null;
};
export type Coordinate = {
	lat?: number | null;
	lon?: number | null;
	primary?: boolean | null;
	type?: string | null;
	dim?: number | null;
	globe?: string | null;
	country?: string | null;
	region?: string | null;
	name?: string | null;
};
export type FirstRevision = {
	id?: number | null;
	parentId?: number | null;
	minor?: boolean | null;
	bot?: boolean | null;
	anon?: boolean | null;
	temp?: boolean | null;
	user?: string | null;
	userId?: number | null;
	timestamp?: string | null;
	size?: number | null;
	sha1?: string | null;
	contentModel?: string | null;
	comment?: string | null;
	tags?: Array<string> | null;
	flags?: Record<string, boolean> | null;
};
export type OnThisDay = {
	text?: string | null;
	year?: number | null;
	pages?: Array<Tfa> | null;
};
export type Page = {
	id?: number | null;
	lang?: string | null;
	title?: string | null;
	displayTitle?: string | null;
	namespace?: number | null;
	contentModel?: string | null;
	pageLanguage?: string | null;
	lastRevisionId?: number | null;
	touchedAt?: string | null;
	lengthBytes?: number | null;
	url?: string | null;
	description?: string | null;
	descriptionSource?: 'local' | 'central' | (string & {}) | null | null;
	pageImage?: string | null;
	image?: Thumbnail | null;
	thumbnail?: Thumbnail | null;
	languageCount?: number | null;
	watchers?: number | null;
	visitingWatchers?: number | null;
	talkId?: number | null;
	subjectId?: number | null;
	shared?: boolean | null;
	redirectedFrom?: string | null;
	protection?: Array<{
		type?: string | null;
		level?: string | null;
		expiresAt?: string | null;
	}> | null;
	categoryInfo?: CategoryInfo | null;
	terms?: {
		label?: Array<string> | null;
		alias?: Array<string> | null;
		description?: Array<string> | null;
	} | null;
	coordinates?: Array<Coordinate> | null;
	wikidataId?: string | null;
	defaultSort?: string | null;
	isDisambiguation?: boolean | null;
	variantTitles?: Record<string, string> | null;
	extract?: string | null;
	searchIndex?: {
		incomingLinks?: number | null;
		popularityScore?: number | null;
		createdAt?: string | null;
		textBytes?: number | null;
		weightedTags?: Array<string> | null;
		topics?: Array<{
			topic?: string | null;
			score?: number | null;
		}> | null;
		countries?: Array<{
			country?: string | null;
			score?: number | null;
		}> | null;
		projects?: Array<{
			project?: string | null;
			score?: number | null;
		}> | null;
		otherTags?: Array<string> | null;
		categories?: Array<string> | null;
		redirects?: Array<string> | null;
		headings?: Array<string> | null;
		templates?: Array<string> | null;
		outgoingLinks?: Array<string> | null;
		externalLinks?: Array<string> | null;
		openingText?: string | null;
		coordinates?: Array<Coordinate> | null;
	} | null;
	assessments?: Array<{
		project?: string | null;
		class?: string | null;
		importance?: string | null;
	}> | null;
	viewsLast60Days?: Array<{
		date?: string | null;
		views?: number | null;
	}> | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Template = {
	ns?: number | null;
	title?: string | null;
	exists?: boolean | null;
	url?: string | null;
	prefix?: string | null;
	sortKeyPrefix?: string | null;
	timestamp?: string | null;
	hidden?: boolean | null;
};
export type Tfa = {
	type?: string | null;
	title?: string | null;
	displayTitle?: string | null;
	namespace?: {
		id?: number | null;
		text?: string | null;
	} | null;
	wikibaseItem?: string | null;
	titles?: Title | null;
	pageId?: number | null;
	thumbnail?: Thumbnail | null;
	originalImage?: Thumbnail | null;
	lang?: string | null;
	dir?: 'ltr' | 'rtl' | (string & {}) | null | null;
	revision?: string | null;
	tid?: string | null;
	timestamp?: string | null;
	description?: string | null;
	descriptionSource?: 'local' | 'central' | (string & {}) | null | null;
	contentUrls?: Record<string, Record<string, string>> | null;
	extract?: string | null;
	extractHtml?: string | null;
	normalizedTitle?: string | null;
};
export type Thumbnail = {
	source?: string | null;
	width?: number | null;
	height?: number | null;
};
export type Title = {
	canonical?: string | null;
	normalized?: string | null;
	display?: string | null;
};
export type WikipediaInputs = {
	'wikipedia.getFeed': {
		lang?: string;
		date?: string;
	};
	'wikipedia.getPage': {
		title: string;
		lang?: string;
		include?: Array<'links' | 'assessments' | 'pageviews'> | string;
	};
	'wikipedia.getPageContent': {
		title: string;
		lang?: string;
		format?: 'text' | 'html' | 'wikitext';
		section?: number;
	};
	'wikipedia.getPageHistoryStats': {
		title: string;
		lang?: string;
	};
	'wikipedia.getPagePageviews': {
		title: string;
		lang?: string;
		from?: string;
		to?: string;
		granularity?: 'daily' | 'monthly';
		access?: 'all-access' | 'desktop' | 'mobile-app' | 'mobile-web';
		agent?: 'user' | 'spider' | 'automated' | 'all-agents';
	};
	'wikipedia.getPages': {
		titles: Array<string> | string;
		lang?: string;
	};
	'wikipedia.getSitePageviews': {
		lang?: string;
		metric?: 'views' | 'unique_devices';
		from?: string;
		to?: string;
		granularity?: 'daily' | 'monthly';
	};
	'wikipedia.getUser': {
		name: string;
		lang?: string;
	};
	'wikipedia.getWikidataEntity': {
		id: string | number;
		site?: string;
		languages?: Array<string> | string;
		props?: Array<string> | string;
	};
	'wikipedia.listCategoryMembers': {
		title: string;
		lang?: string;
		type?: 'page' | 'subcat' | 'file';
		sort?: 'sortkey' | 'timestamp';
		limit?: number;
		cursor?: string;
	};
	'wikipedia.listLogs': {
		lang?: string;
		type?:
			| 'delete'
			| 'move'
			| 'block'
			| 'protect'
			| 'newusers'
			| 'upload'
			| 'patrol'
			| 'review'
			| 'rights'
			| 'create'
			| 'merge'
			| 'thanks'
			| 'abusefilter';
		title?: string;
		since?: string;
		limit?: number;
		cursor?: string;
	};
	'wikipedia.listNearbyPages': {
		lang?: string;
		lat?: number;
		lon?: number;
		title?: string;
		radius?: number;
		limit?: number;
	};
	'wikipedia.listOnThisDay': {
		lang?: string;
		month: number;
		day: number;
		type?: 'selected' | 'births' | 'deaths' | 'events' | 'holidays' | 'all';
	};
	'wikipedia.listPageBacklinks': {
		title: string;
		lang?: string;
		namespace?: number;
		type?: 'links' | 'transclusions';
		limit?: number;
		cursor?: string;
	};
	'wikipedia.listPageLanguages': {
		title: string;
		lang?: string;
	};
	'wikipedia.listPageLinks': {
		title: string;
		lang?: string;
		type?: 'internal' | 'external' | 'templates' | 'categories' | 'interwiki';
		limit?: number;
		cursor?: string;
	};
	'wikipedia.listPageMedia': {
		title: string;
		lang?: string;
		limit?: number;
		cursor?: string;
	};
	'wikipedia.listPageRevisions': {
		title: string;
		lang?: string;
		limit?: number;
		cursor?: string;
		from?: string;
		to?: string;
		dir?: 'older' | 'newer';
	};
	'wikipedia.listPageviewsTop': {
		lang?: string;
		mode?: 'articles' | 'countries';
		date?: string;
		access?: 'all-access' | 'desktop' | 'mobile-app' | 'mobile-web';
		country?: string;
	};
	'wikipedia.listRandomPages': {
		lang?: string;
		namespace?: number;
		limit?: number;
	};
	'wikipedia.listRecentChanges': {
		lang?: string;
		type?: 'edit' | 'new' | 'log' | 'categorize' | 'external';
		namespace?: number;
		since?: string;
		title?: string;
		limit?: number;
		cursor?: string;
	};
	'wikipedia.listUserContributions': {
		name: string;
		lang?: string;
		namespace?: number;
		from?: string;
		to?: string;
		limit?: number;
		cursor?: string;
	};
	'wikipedia.runWikidataQuery': {
		sparql: string;
		format?: 'json';
	};
	'wikipedia.search': {
		query: string;
		lang?: string;
		limit?: number;
		offset?: number;
		sort?: string;
		namespace?: number;
		cursor?: string;
	};
	'wikipedia.searchWikidata': {
		query: string;
		lang?: string;
		type?: string;
		limit?: number;
		cursor?: string;
	};
	'wikipedia.suggestTitles': {
		query: string;
		lang?: string;
		limit?: number;
		cursor?: string;
	};
};
export type WikipediaOutputs = {
	'wikipedia.getFeed': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		date?: string | null;
		tfa?: Tfa | null;
		mostRead?: {
			date?: string | null;
			articles?: Array<{
				type?: string | null;
				title?: string | null;
				displayTitle?: string | null;
				namespace?: {
					id?: number | null;
					text?: string | null;
				} | null;
				wikibaseItem?: string | null;
				titles?: Title | null;
				pageId?: number | null;
				thumbnail?: Thumbnail | null;
				originalImage?: Thumbnail | null;
				lang?: string | null;
				dir?: 'ltr' | 'rtl' | (string & {}) | null | null;
				revision?: string | null;
				tid?: string | null;
				timestamp?: string | null;
				description?: string | null;
				descriptionSource?: 'local' | 'central' | (string & {}) | null | null;
				contentUrls?: Record<string, Record<string, string>> | null;
				extract?: string | null;
				extractHtml?: string | null;
				normalizedTitle?: string | null;
				views?: number | null;
				rank?: number | null;
				viewHistory?: Array<{
					date?: string | null;
					views?: number | null;
				}> | null;
			}> | null;
		} | null;
		image?: {
			title?: string | null;
			thumbnail?: Thumbnail | null;
			image?: Thumbnail | null;
			filePage?: string | null;
			artist?: {
				html?: string | null;
				text?: string | null;
			} | null;
			credit?: {
				html?: string | null;
				text?: string | null;
			} | null;
			license?: {
				type?: string | null;
				code?: string | null;
				url?: string | null;
			} | null;
			description?: {
				html?: string | null;
				text?: string | null;
			} | null;
			wbEntityId?: string | null;
			structured?: Record<string, unknown> | null;
		} | null;
		onThisDay?: Array<OnThisDay> | null;
		news?: Array<OnThisDay> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.getPage': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		page?: Page | null;
	}>;
	'wikipedia.getPageContent': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		format?: 'text' | 'html' | 'wikitext' | (string & {}) | null;
		section?: number | null;
		pageId?: number | null;
		revisionId?: number | null;
		displayTitle?: string | null;
		content?: {
			text?: string | null;
			html?: string | null;
			wikitext?: string | null;
		} | null;
		license?: {
			name?: string | null;
			url?: string | null;
		} | null;
		latest?: {
			id?: number | null;
			timestamp?: string | null;
		} | null;
		redirectTarget?: string | null;
		redirectedFrom?: string | null;
		sections?: Array<{
			tocLevel?: number | null;
			level?: string | null;
			line?: string | null;
			number?: string | null;
			index?: string | null;
			fromTitle?: string | null;
			byteOffset?: number | null;
			anchor?: string | null;
			linkAnchor?: string | null;
		}> | null;
		categories?: Array<{
			category?: string | null;
			sortKey?: string | null;
			hidden?: boolean | null;
		}> | null;
		languageLinks?: Array<{
			lang?: string | null;
			url?: string | null;
			languageName?: string | null;
			autonym?: string | null;
			title?: string | null;
		}> | null;
		templates?: Array<Template> | null;
		images?: Array<string> | null;
		externalLinks?: Array<string> | null;
		interwikiLinks?: Array<Template> | null;
		links?: Array<Template> | null;
		properties?: Record<string, string> | null;
		parseWarnings?: Array<string> | null;
		redirects?: Array<Record<string, unknown>> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.getPageHistoryStats': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		pageId?: number | null;
		edits?: number | null;
		editsCapped?: boolean | null;
		editors?: number | null;
		editorsCapped?: boolean | null;
		firstRevision?: FirstRevision | null;
		complete?: boolean | null;
	}>;
	'wikipedia.getPagePageviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		project?: string | null;
		granularity?: 'daily' | 'monthly' | (string & {}) | null;
		access?: string | null;
		agent?: string | null;
		from?: string | null;
		to?: string | null;
		rows?: Array<{
			date?: string | null;
			views?: number | null;
		}> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.getPages': SocialfetchResult<{
		lang?: string | null;
		pages?: Array<{
			requestedTitle?: string | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			page?: Page | null;
		}> | null;
	}>;
	'wikipedia.getSitePageviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		metric?: 'views' | 'unique_devices' | (string & {}) | null;
		granularity?: 'daily' | 'monthly' | (string & {}) | null;
		from?: string | null;
		to?: string | null;
		rows?: Array<{
			date?: string | null;
			project?: string | null;
			accessSite?: string | null;
			views?: number | null;
			devices?: number | null;
			offset?: number | null;
			underestimate?: number | null;
		}> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		user?: {
			userId?: number | null;
			name?: string | null;
			editCount?: number | null;
			registration?: string | null;
			groups?: Array<string> | null;
			groupMemberships?: Array<{
				group?: string | null;
				expiry?: string | null;
			}> | null;
			gender?: string | null;
			centralIds?: Record<string, number> | null;
			blockId?: number | null;
			blockReason?: string | null;
			blockExpiry?: string | null;
			blockedBy?: string | null;
			blockedById?: number | null;
			blockPartial?: boolean | null;
		} | null;
	}>;
	'wikipedia.getWikidataEntity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		entity?: {
			id?: string | null;
			type?: string | null;
			datatype?: string | null;
			pageId?: number | null;
			ns?: number | null;
			lastRevisionId?: number | null;
			modified?: string | null;
			labels?: Record<
				string,
				{
					language?: string | null;
					value?: string | null;
				}
			> | null;
			descriptions?: Record<
				string,
				{
					language?: string | null;
					value?: string | null;
				}
			> | null;
			aliases?: Record<
				string,
				Array<{
					language?: string | null;
					value?: string | null;
				}>
			> | null;
			claims?: Record<string, Array<unknown>> | null;
			sitelinks?: Record<
				string,
				{
					site?: string | null;
					title?: string | null;
					badges?: Array<string> | null;
					url?: string | null;
				} & Record<string, unknown>
			> | null;
			lemmas?: Record<
				string,
				{
					language?: string | null;
					value?: string | null;
				}
			> | null;
			lexicalCategory?: string | null;
			language?: string | null;
			forms?: Array<Record<string, unknown>> | null;
			senses?: Array<Record<string, unknown>> | null;
		} | null;
		site?: string | null;
		title?: string | null;
	}>;
	'wikipedia.listCategoryMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		category?: CategoryInfo | null;
		complete?: boolean | null;
		members?: Array<{
			pageId?: number | null;
			ns?: number | null;
			title?: string | null;
			sortKeyPrefix?: string | null;
			type?: string | null;
			timestamp?: string | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listLogs': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		events?: Array<{
			logId?: number | null;
			ns?: number | null;
			title?: string | null;
			pageId?: number | null;
			logPage?: number | null;
			revId?: number | null;
			params?: Record<string, unknown> | null;
			type?: string | null;
			action?: string | null;
			user?: string | null;
			userId?: number | null;
			temp?: boolean | null;
			timestamp?: string | null;
			comment?: string | null;
			tags?: Array<string> | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listNearbyPages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		lat?: number | null;
		lon?: number | null;
		title?: string | null;
		radius?: number | null;
		results?: Array<{
			pageId?: number | null;
			ns?: number | null;
			title?: string | null;
			lat?: number | null;
			lon?: number | null;
			dist?: number | null;
			primary?: boolean | null;
			type?: string | null;
			name?: string | null;
			dim?: number | null;
			country?: string | null;
			region?: string | null;
			globe?: string | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listOnThisDay': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		month?: number | null;
		day?: number | null;
		type?:
			| 'selected'
			| 'births'
			| 'deaths'
			| 'events'
			| 'holidays'
			| 'all'
			| (string & {})
			| null;
		selected?: Array<OnThisDay> | null;
		births?: Array<OnThisDay> | null;
		deaths?: Array<OnThisDay> | null;
		events?: Array<OnThisDay> | null;
		holidays?: Array<OnThisDay> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listPageBacklinks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		type?: 'links' | 'transclusions' | (string & {}) | null;
		namespace?: number | null;
		backlinks?: Array<{
			pageId?: number | null;
			ns?: number | null;
			title?: string | null;
			redirect?: boolean | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listPageLanguages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		languages?: Array<{
			code?: string | null;
			name?: string | null;
			key?: string | null;
			title?: string | null;
		}> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listPageLinks': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		type?:
			| 'internal'
			| 'external'
			| 'templates'
			| 'categories'
			| 'interwiki'
			| (string & {})
			| null;
		links?: Array<Template> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listPageMedia': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		revision?: string | null;
		items?: Array<{
			title?: string | null;
			leadImage?: boolean | null;
			sectionId?: number | null;
			type?: string | null;
			showInGallery?: boolean | null;
			audioType?: string | null;
			galleryId?: string | null;
			srcset?: Array<{
				src?: string | null;
				scale?: string | null;
			}> | null;
			caption?: {
				html?: string | null;
				text?: string | null;
			} | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listPageRevisions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		title?: string | null;
		pageId?: number | null;
		revisions?: Array<FirstRevision> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listPageviewsTop': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		mode?: 'articles' | 'countries' | (string & {}) | null;
		access?: string | null;
		date?: string | null;
		country?: string | null;
		articles?: Array<{
			article?: string | null;
			project?: string | null;
			views?: number | null;
			viewsCeil?: number | null;
			rank?: number | null;
		}> | null;
		countries?: Array<{
			country?: string | null;
			views?: string | null;
			viewsCeil?: number | null;
			rank?: number | null;
		}> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listRandomPages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		namespace?: number | null;
		pages?: Array<{
			id?: number | null;
			ns?: number | null;
			title?: string | null;
		}> | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listRecentChanges': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		changes?: Array<{
			type?: string | null;
			ns?: number | null;
			title?: string | null;
			pageId?: number | null;
			revId?: number | null;
			oldRevId?: number | null;
			rcid?: number | null;
			user?: string | null;
			userId?: number | null;
			bot?: boolean | null;
			new?: boolean | null;
			minor?: boolean | null;
			temp?: boolean | null;
			oldLength?: number | null;
			newLength?: number | null;
			timestamp?: string | null;
			comment?: string | null;
			redirect?: boolean | null;
			tags?: Array<string> | null;
			sha1?: string | null;
			logId?: number | null;
			logType?: string | null;
			logAction?: string | null;
			logParams?: Record<string, unknown> | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.listUserContributions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		name?: string | null;
		contributions?: Array<{
			userId?: number | null;
			user?: string | null;
			temp?: boolean | null;
			pageId?: number | null;
			revId?: number | null;
			parentId?: number | null;
			ns?: number | null;
			title?: string | null;
			timestamp?: string | null;
			new?: boolean | null;
			minor?: boolean | null;
			top?: boolean | null;
			comment?: string | null;
			size?: number | null;
			sizeDiff?: number | null;
			tags?: Array<string> | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.runWikidataQuery': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		head?:
			| ({
					vars?: Array<string> | null;
			  } & Record<string, unknown>)
			| null;
		boolean?: boolean | null;
		bindings?: Array<
			Record<
				string,
				{
					type?: string | null;
					value?: string | null;
					datatype?: string | null;
					lang?: string | null;
				} & Record<string, unknown>
			>
		> | null;
		rowCount?: number | null;
		empty?: boolean | null;
	}>;
	'wikipedia.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		query?: string | null;
		totalHits?: number | null;
		suggestion?: string | null;
		rewrittenQuery?: string | null;
		offset?: number | null;
		results?: Array<{
			pageId?: number | null;
			ns?: number | null;
			title?: string | null;
			size?: number | null;
			wordCount?: number | null;
			timestamp?: string | null;
			snippet?: string | null;
			matches?: Array<{
				start?: number | null;
				end?: number | null;
				text?: string | null;
			}> | null;
			titleSnippet?: string | null;
			sectionTitle?: string | null;
			redirectTitle?: string | null;
			categorySnippet?: string | null;
		}> | null;
		page?: Page2 | null;
		limitReached?: boolean | null;
		empty?: boolean | null;
	}>;
	'wikipedia.searchWikidata': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		query?: string | null;
		type?: string | null;
		results?: Array<{
			id?: string | null;
			title?: string | null;
			pageId?: number | null;
			conceptUri?: string | null;
			repository?: string | null;
			url?: string | null;
			display?: {
				label?: {
					language?: string | null;
					value?: string | null;
				} | null;
				description?: {
					language?: string | null;
					value?: string | null;
				} | null;
			} | null;
			label?: string | null;
			description?: string | null;
			match?: {
				type?: string | null;
				language?: string | null;
				text?: string | null;
			} | null;
			aliases?: Array<string> | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
	'wikipedia.suggestTitles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		lang?: string | null;
		query?: string | null;
		suggestions?: Array<{
			ns?: number | null;
			title?: string | null;
			pageId?: number | null;
		}> | null;
		page?: Page2 | null;
		empty?: boolean | null;
	}>;
};
