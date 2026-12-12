// Generated from Opoint's OpenAPI spec (https://api.opoint.com/schema/,
// fetched 2026-12-12); opoint-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type OpointJsonValue =
	| null
	| boolean
	| number
	| string
	| OpointJsonValue[]
	| { [key: string]: OpointJsonValue | undefined };

export const OPOINT_OPERATION_IDS = [
	'account.getUsage',
	'safeFeeds.get',
	'safeFeeds.getStats',
	'safeFeeds.list',
	'safeFeeds.listCheckpoints',
	'safeFeeds.listLogs',
	'safeFeeds.pull',
	'storedSearches.create',
	'storedSearches.createMany',
	'storedSearches.delete',
	'storedSearches.get',
	'storedSearches.list',
	'storedSearches.pull',
	'storedSearches.replace',
	'storedSearches.update',
] as const;

export type OpointOperationId = (typeof OPOINT_OPERATION_IDS)[number];

export type OpointAccessGroupInput = {
	access_groups: Array<OpointAccessInfoInput>;
	sites: Array<OpointAccessInfoInput>;
	sources: Array<OpointAccessInfoInput>;
};

export type OpointAccessInfoInput = {
	name: string;
	enabled: boolean;
	value: number;
};

export type OpointStoredSearchDetailInput = {
	/** The search string, in the same syntax as the search API. */
	search: string;
	/** Limits the stored search to some of your access groups, i.e. the content it can match. Without it, all of your access groups are used. */
	access_group?: OpointAccessGroupInput;
	/** Seconds back to search when get_old_articles is set. */
	max_age?: number;
	/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
	get_old_articles?: boolean;
	/** Whether to also return generated syndicate articles. */
	use_syndicates?: boolean;
};

export type OpointAccessGroup = {
	access_groups?: Array<OpointAccessInfo> | null;
	sites?: Array<OpointAccessInfo> | null;
	sources?: Array<OpointAccessInfo> | null;
};

export type OpointAccessInfo = {
	name?: string | null;
	enabled?: boolean | null;
	value?: number | null;
};

export type OpointAlmostIdentical = {
	id_site?: number | null;
	id_article?: number | null;
	/** Similarity score. Higher is more similar. */
	sim?: number | null;
};

export type OpointArticleReadership = {
	/** Estimated number of readers of the article so far. */
	value?: number | null;
	/** Predicted additional readers in the next hour. */
	DeltaPValue?: number | null;
	/** Predicted number of people that will eventually read the article. */
	ExpectedPValue?: number | null;
	/** Standard deviation of ExpectedPValue. */
	StdExpectedPValue?: number | null;
	/** Estimated fraction of the site's readers having read the article so far. */
	P?: number | null;
	/** Predicted fraction of the site's readers that will read the article in the next hour. */
	DeltaP?: number | null;
	/** Predicted fraction of the site's readers that will eventually read the article. */
	ExpectedP?: number | null;
	/** Standard deviation of ExpectedP. */
	StdExpectedP?: number | null;
};

export type OpointBody = {
	text?: string | null;
	/** Whether search matches are highlighted in this field. */
	matches?: boolean | null;
	readmore?: boolean | null;
	/** Whether the field was truncated. */
	truncated?: boolean | null;
};

export type OpointCustomerUsageResponse = {
	delivery?: string | null;
	totals?: OpointUsageDataPoint | null;
	deliveries?: Array<OpointUsageDelivery> | null;
	/** Monthly search token caps (customers/self/usage/ only) */
	caps?: Array<OpointTokenCap> | null;
	/** Machine translation quotas; a user's own quota is used before the customer's */
	translation_quotas?: Array<OpointTranslationQuota> | null;
};

export type OpointDebug = {
	/** Number of lines. */
	count?: number | null;
	lines?: Array<OpointDebugLine> | null;
};

export type OpointDebugLine = {
	/** 1 if the line had an error, 0 otherwise. */
	state?: number | null;
	/** What the query was interpreted as, if the line had errors corrected. */
	query?: string | null;
};

/** A single article/document in the search response. */
export type OpointDocument = {
	/** Id of the site the article was published on. */
	id_site?: number | null;
	/** Site-specific article id, unique within each site. */
	id_article?: number | null;
	/** Index of the document in the result list (one-based). */
	position?: number | null;
	/** Unix timestamp of when the article was published: usually when Opoint first found it. Use this as the article time. */
	unix_timestamp?: number | null;
	/** Unix timestamp of the publish time the publisher claims for the article. Missing when no publish time is known. */
	publish_time?: number | null;
	/** Whether publish_time is trusted. Only present together with publish_time. */
	publish_time_trusted?: boolean | null;
	/** Internal: the article time stored in reverse, 2147483647 minus unix_timestamp, so that newest sorts first. Use unix_timestamp instead. */
	stimestamp?: number | null;
	/** Internal timestamp, only returned to Opoint's own portal. Ignore it. */
	stimestamp_index?: number | null;
	/** The articles header. Does not contain HTML. */
	header?: OpointHeader | null;
	/** The articles lede. Does not contain HTML. If the article has no lede, the start of the body text is moved here. To stop that, set the do_not_move_to_summary parameter, or ask Solutions to turn it off for your user. */
	summary?: OpointSummary | null;
	/** The articles body text. Typically contains HTML. */
	body?: OpointBody | null;
	/** The articles authors. */
	author?: string | null;
	word_count?: number | null;
	short_header?: OpointShortField | null;
	short_summary?: OpointShortField | null;
	short_body?: OpointShortField | null;
	/** The articles header manually translated. */
	translated_header?: OpointDocumentTranslatedHeader | null;
	/** A manually written summary of the article. */
	manual_summary?: OpointDocumentTranslatedHeader | null;
	/** Whether text is an extract or not. */
	extract?: boolean | null;
	/** List of search matches */
	matches?: Array<OpointDocumentMatchesItem> | null;
	/** Text surrounding search matches. */
	quotes?: OpointQuotes | null;
	/** Table of the terms that matched in the article, when main.matches is set. */
	matches_table?: OpointMatchTable | null;
	/** Information about the source the article was first observed on. */
	first_source?: OpointFirstSource | null;
	/** Information about sources the article was observed on. */
	sources?: OpointSources | null;
	/** Information about the articles subjects, such as language, country and the medium it was published in. Articles are assigned subjects based on the site and source it was found. */
	topics?: Array<OpointDocumentTopicsItem> | null;
	/** Topics and entities found in the article. */
	topics_and_entities?: OpointTopicsAndEntities | null;
	/** IPTC Media Topics from our own model, best first, parents included, as asked for in params.iptc_topics, when the licence includes topics. Searchable with iptc: (iptc:20000390, iptc:main/20000390). Not topics_and_entities.topics, which are Textrazor's. */
	iptc_topics?: Array<OpointOurIptcTopic> | null;
	/** The article's genre from our own model, best first, as asked for in params.iptc_topics, when the licence includes topics. Searchable with iptc:genre/<name> (iptc:genre/opinion). */
	genres?: Array<OpointGenre> | null;
	language?: OpointLanguage | null;
	countryname?: string | null;
	countrycode?: string | null;
	/** unix_timestamp as ISO 8601, in Norwegian time (Europe/Oslo). */
	local_time?: OpointLocalTime | null;
	/** unix_timestamp as RFC 822, in Norwegian time (Europe/Oslo). */
	local_rcf822_time?: OpointRfc822Time | null;
	/** The site's time zone. */
	timezone?: string | null;
	/** URL where the article was found. */
	orig_url?: string | null;
	/** Domain name of the site where the article was found. */
	url_common?: string | null;
	/** Link to tool displaying the crawled article. */
	url?: string | null;
	/** The articles images. */
	articleimages?: OpointDocumentArticleimages | null;
	/** All the images' captions concatenated. */
	caption?: OpointTextField | null;
	screenshots?: Array<OpointScreenshot> | null;
	/** The articles multimedia content. */
	articlemedia?: Array<OpointDocumentArticlemediaItem> | null;
	/** Length of timemap, if present, in seconds. */
	playlength?: number | null;
	/** Data about print content. */
	pdf_file?: OpointPdfFile | null;
	/** Description of the origin of the article */
	mediatype?: OpointMediaType | null;
	/** Readership estimates for the site and the article, with the readership parameter. Only present if there is data for the article. */
	similarweb?: OpointSimilarweb | null;
	site_rank?: OpointSiteRank | null;
	/** Collection of identical and almost identical documents. */
	identical_documents?: OpointDocumentIdenticalDocuments | null;
	/** Similarity information about the almost identical documents. The documents themselves are added to the @doc/identical_documents field. */
	almost_identical?: OpointAlmostIdentical | null;
	/** OGAE group id. */
	equalgroup?: number | null;
	/** Which version of the article this is: 1 if it has never been updated. With the include_previous_versions parameter. */
	version_number?: number | null;
	/** The latest update of the article, if it has been updated. With the include_previous_versions parameter. */
	last_update?: OpointLastUpdate | null;
	/** All earlier versions of the article. With include_previous_versions set to 2. */
	previous_versions?: OpointPreviousVersions | null;
	/** Reference to categorization group. */
	sort_group_ref?: number | null;
	/** List of states that the articles is in per each profile */
	list_states?: Array<OpointListState> | null;
	/** For Opoint's portal: the tags the article has. Ignore it. */
	tags?: Array<OpointTag> | null;
	linkobs?: OpointLinkobs | null;
	/** Internal debugging data. Ignore it. */
	internal_search_reply?: OpointInternalSearchReply | null;
	/** Internal: whether the article is hidden in Opoint's portal. */
	hidden?: boolean | null;
	/** For Opoint's portal: the ids of the tags the article has. Ignore it. */
	exist_in_basket?: string | null;
	compare?: number | null;
	/** Internal: no_deep_link when the source doesn't allow linking directly to its articles, otherwise empty. */
	distribute_conditions?: string | null;
	circulation?: number | null;
	adprice?: number | null;
	reach?: number | null;
	/** /** If the document is a tracking match, details about the upload it matched and additional data regarding the relationship between the upload and the document. */
	tracking?: OpointTracking | null;
	icon?: string | null;
	active?: boolean | null;
	monitor_start?: string | null;
	monitor_end?: string | null;
	/** Id of the stored search the article matched, if requested through the StoredSearch feed. */
	stored_search_id?: number | null;
	profile_id?: number | null;
	profile_name?: string | null;
};

export type OpointDocumentArticleimages = {
	/** Number of images, that is the length of articleimage. */
	count?: number | null;
	/** Data about each image. An image can have a caption but no url. */
	articleimage?: Array<OpointDocumentArticleimagesArticleimageItem> | null;
};

export type OpointDocumentArticleimagesArticleimageItem = {
	/** URL of the image. */
	url?: string | null;
	caption?: OpointTextField | null;
};

export type OpointDocumentArticlemediaItem = {
	url?: string | null;
	localurl?: string | null;
	thumbnail?: string | null;
	text?: string | null;
};

export type OpointDocumentIdenticalDocuments = {
	/** Number of identical documents, that is the length of document. */
	cnt?: number | null;
	/** The identical documents, with the fields set by the identical parameter. */
	document?: Array<Record<string, OpointJsonValue>> | null;
};

export type OpointDocumentMatchesItem = {
	type?: string | null;
	/** Text that was matched. If wildcards are used this contains the actual word or phrase matched. */
	text?: string | null;
	color?: number | null;
	/** Offset of match in video or radio clip, in seconds. */
	play_offset?: number | null;
};

export type OpointDocumentSource = {
	/** Id of the source. */
	id?: number | null;
	/** Name of the source. */
	name?: string | null;
	/** Name of the site. */
	sitename?: string | null;
	/** URL of the source. */
	url?: string | null;
	/** URL of the site. */
	siteurl?: string | null;
	linktype_max?: number | null;
	linktype_now?: number | null;
};

export type OpointDocumentTopicsItem = {
	/** Subject id. */
	id?: number | null;
	/** Subject name. */
	text?: string | null;
	linktype_max?: number | null;
	linktype_now?: number | null;
	/** Meta category, an integer representing the type of the subject. */
	metacat?: number | null;
	/** Meta category abstraction level, ordered from 0 and up. */
	metacat_level?: number | null;
};

export type OpointDocumentTranslatedHeader = {
	text?: string | null;
	/** Whether search matches are highlighted in this field. */
	matches?: boolean | null;
	language?: string | null;
};

/** Entities found in the article: locations, organizations and persons. */
export type OpointEntities = {
	/** Locations. */
	location?: Array<OpointEntity> | null;
	/** Organizations. */
	organization?: Array<OpointEntity> | null;
	/** Persons. */
	person?: Array<OpointEntity> | null;
};

export type OpointEntity = {
	/** Name of the entity. */
	entity?: string | null;
	/** Id in the Wikidata knowledge graph. */
	wikidata_id?: string | null;
	/** Name in the Crunchbase platform. */
	crunchbase?: string | null;
	/** Refinitiv (Thomson Reuters) Open PermID, which identifies organizations, instruments, funds, issuers and people. */
	permid?: string | null;
	/** Legal Entity Identifier: a 20-character international identifier of legal entities that engage in financial transactions. */
	lei?: string | null;
	/** Financial Instrument Global Identifier (formerly Bloomberg Global Identifier), an open standard identifier of financial instruments. */
	figi?: string | null;
	/** Confidence score for the entity recognition. */
	confidence_score?: number | null;
	/** How relevant the entity is to the article. */
	relevance_score?: number | null;
	sentiment?: string | null;
};

export type OpointFirstSource = {
	/** Id of the source. */
	id?: number | null;
	/** Name of the source. */
	name?: string | null;
	/** Name of the site. */
	sitename?: string | null;
	/** URL of the source. */
	url?: string | null;
	/** URL of the site. */
	siteurl?: string | null;
};

export type OpointGenre = {
	/** The kind of article, from IPTC's genres (Current, Opinion, Analysis, Review, Press_Release, ...) and our own (MarketResearchReport, AutomatedFinance, AutomatedSports). */
	genre?: string | null;
	/** 0..1 */
	score?: number | null;
};

export type OpointHeader = {
	text?: string | null;
	/** Whether search matches are highlighted in this field. */
	matches?: boolean | null;
	/** Edit distance between compare_header parameter and the header text. */
	compare?: number | null;
};

export type OpointInternalSearchReply = {
	id_site?: number | null;
	id_article?: number | null;
	text?: string | null;
};

export type OpointIptcTopic = {
	/** IPTC Media Topic name, hierarchically structured with > separators. */
	label?: string | null;
	/** IPTC Media Code. */
	mediatopic_id?: string | null;
	/** Confidence score for the topic. */
	score?: number | null;
};

export type OpointLanguage = {
	encoding?: string | null;
	text?: string | null;
};

export type OpointLastUpdate = {
	/** Unix timestamp of when the latest update was made. */
	unix_timestamp?: number | null;
	/** Words added by the latest update. */
	tokens_added?: number | null;
	/** Words removed by the latest update. */
	tokens_removed?: number | null;
	/** Words the latest update kept from the version before. */
	tokens_common?: number | null;
};

export type OpointLinkobSource = {
	id?: number | null;
	depth?: number | null;
	name?: string | null;
	obs?: OpointObservation | null;
};

export type OpointLinkobs = {
	cnt?: number | null;
	source?: OpointLinkobSource | null;
};

export type OpointListState = {
	id_list?: number | null;
	state?: number | null;
	state_name?: string | null;
};

export type OpointLocalTime = {
	/** ISO 8601 formatted time. */
	text?: string | null;
	GMT?: number | null;
};

export type OpointMatchItem = {
	rowspan?: number | null;
	colspan?: number | null;
	type?: string | null;
	color?: number | null;
	active?: boolean | null;
	length?: number | null;
	removed?: number | null;
	text?: string | null;
};

export type OpointMatchTable = {
	/** Number of rows. */
	rows?: number | null;
	/** Number of columns. */
	columns?: number | null;
	/** The rows, each a list of the terms in it. */
	row?: Array<Array<OpointMatchItem>> | null;
};

export type OpointMaybeSearchResponse =
	| OpointSearchResponse
	| OpointSearchError;

export type OpointMediaType = {
	/** Whether timemap is present. */
	timemap?: boolean | null;
	/** Length of timemap in seconds. */
	duration?: number | null;
	clip?: boolean | null;
	hastext?: boolean | null;
	haslogo?: boolean | null;
	/** Whether article was fetched from behind a paywall. */
	paywall?: boolean | null;
	fulltext?: boolean | null;
	text?: string | null;
};

/** * `textrazor` - textrazor * `sentiment` - sentiment * `readership` - readership */
export type OpointMissingFieldsEnum = string;

/** Single link observation. */
export type OpointObservation = {
	level?: string | null;
	images?: Record<string, OpointJsonValue> | null;
};

export type OpointOurIptcTopic = {
	/** IPTC Media Topic code, eight digits (20000390). */
	mediatopic_id?: string | null;
	/** The topic's English name (IPTC's). */
	label?: string | null;
	/** The parent topic's code; absent at the top level. */
	parent?: string | null;
	/** Depth in the IPTC tree, 1 at the top. */
	level?: number | null;
	/** 0..1: how much the article is about it. A parent scores its best child's score or its own. */
	score?: number | null;
	/** A main topic of the article (score 0.7 or more), not a side topic. */
	main?: boolean | null;
};

export type OpointPdfFile = {
	all?: string | null;
	args?: string | null;
	pdf_parts?: Array<OpointPdfPart> | null;
};

export type OpointPdfPart = {
	pages?: number | null;
	args?: string | null;
	text?: string | null;
};

export type OpointPreviousVersions = {
	/** Number of previous versions. */
	cnt?: number | null;
	/** The previous versions, newest first, with the same fields as the article itself. */
	version?: Array<Record<string, OpointJsonValue>> | null;
};

export type OpointQuote = {
	matches?: boolean | null;
	text?: string | null;
};

export type OpointQuotes = {
	quote?: OpointQuote | null;
};

export type OpointRfc822Time = {
	/** RFC 822 formatted time. */
	text?: string | null;
};

export type OpointSafefeed = {
	id?: number | null;
	list?: number | null;
	name?: string | null;
	user?: number | null;
	playback?: number | null;
	client_name?: string | null;
	extra_searchd_options?: string | null;
	filters?: string | null;
	transform_file?: string | null;
	postprocess_file?: string | null;
	sleep?: number | null;
	id_log?: number | null;
	expected_rate?: number | null;
	rate_limit?: string | null;
	active?: boolean | null;
};

export type OpointSafefeedLastId = {
	name?: string | null;
	lastid?: number | null;
};

export type OpointSafefeedLogResponse = {
	count?: number | null;
	results?: Array<OpointSafefeedRequestLog> | null;
};

export type OpointSafefeedRequestLog = {
	id?: number | null;
	request_time?: number | null;
	response_time?: number | null;
	searchd_time?: number | null;
	ip?: string | null;
	articles_requested?: number | null;
	articles_returned?: number | null;
	doc_format?: string | null;
	dry_run?: boolean | null;
};

export type OpointSafefeedStats = {
	requests?: number | null;
	articles_requested?: number | null;
	articles_returned?: number | null;
	last_pulled?: number | null;
	last_available?: number | null;
};

export type OpointScreenshot = {
	id_type?: number | null;
	width?: number | null;
	height?: number | null;
	/** URL of the screenshot. */
	text?: string | null;
};

/** Error response from searchd. */
export type OpointSearchError = {
	response_code?: number | null;
	host?: string | null;
	compiledate?: string | null;
	/** Why the search failed, for instance a search term that couldn't be parsed. */
	errors?: string | null;
};

export type OpointSearchMatch = {
	type?: string | null;
	color?: number | null;
	text?: string | null;
};

/** Successful search response from searchd. */
export type OpointSearchResponse = {
	/** Number of documents in the result. */
	documents?: number | null;
	/** 200 for a successful search. */
	response_code?: number | null;
	/** Unix timestamp of when the response was generated. */
	generated_timestamp?: number | null;
	/** Whether the result was served from the cache. */
	cache?: boolean | null;
	/** Error message, when part of the search failed but a result was still returned. */
	error?: string | null;
	/** True when the user's licence doesn't allow free searching. */
	nofreesearch?: boolean | null;
	/** Data that was asked for but couldn't be added to the result, with the textrazor parameter. */
	missing_fields?: Array<OpointMissingFieldsEnum> | null;
	/** Articles matching the search. */
	document?: Array<OpointDocument> | null;
	/** Corrections to the search term. Whenever there are minor mistakes in the search term, e.g. a missing closing quote, the parser attempts to correct them, and reports it here. */
	debug?: OpointDebug | null;
	/** Unix timestamp of the newest matching document in the response. */
	first_timestamp?: number | null;
	/** Unix timestamp of the oldest matching document in the response. */
	last_timestamp?: number | null;
	/** Pagination cursor. Pass to the context parameter to fetch the next page. Empty string means no more results. */
	context?: string | null;
	/** Unix timestamp a new search can start from to get newer content. Can be passed as the oldest parameter. */
	search_start?: number | null;
	/** Estimate of total matching documents in the range. */
	range_count?: number | null;
	/** Unix timestamp of the start of the range used for range_count. */
	range_start?: number | null;
	/** 0 means the end of the range is now. */
	range_end?: number | null;
	/** Id of the preset time range used, if any. */
	range_id?: string | null;
	/** With count_subqueries: the number of articles in the range matching each subquery, by subquery id. */
	subquery_counts?: Record<string, number> | null;
	/** Not the number of matching documents; see range_count for that. */
	count?: number | null;
	/** -1 if the result wasn't served from the cache. */
	cacheage?: number | null;
	/** Time the search took, in milliseconds. */
	cputime?: number | null;
	/** Server having processed the request. */
	host?: string | null;
	/** Build date of the search server. */
	compiledate?: string | null;
	/** Release name of the search server. Currently always NOT ACTIVE. */
	branch?: string | null;
	/** Always true. */
	notimeout?: boolean | null;
	/** Mapping of wikidata ids to wikidata names. */
	wikinames?: Record<string, OpointJsonValue> | null;
	/** Mapping of wikidata ids to wikidata descriptions. */
	wikidescriptions?: Record<string, OpointJsonValue> | null;
	/** Mapping of wikidata ids to wikidata website urls. */
	wikiwebsites?: Record<string, OpointJsonValue> | null;
	/** With params.entities: facts about the entities our NER found and the entity linker linked, by their id_entity (the "e" in each entity's ids): label, desc, kind, country, wiki (Wikidata id), listings (home listings: ticker, code, mic) and lei. */
	entityinfo?: Record<string, OpointJsonValue> | null;
	/** The terms of the search that matched, when main.matches is set. */
	search_matches?: Array<OpointSearchMatch> | null;
	/** Table of the matching terms, when main.matches is set. */
	matches_table?: OpointMatchTable | null;
	/** With watch_id: the watched profiles that have new articles. */
	watch_changes?: Array<OpointWatchChange> | null;
	/** Id of watch process. */
	watch_id?: number | null;
	/** The groups the documents are sorted into with the categories parameter. Each document refers to its group in sort_group_ref. */
	sort_groups?: OpointSortGroup | null;
	/** Currency code for monetary values in the response. */
	currency?: string | null;
	/** Time spent searching the index, in milliseconds. */
	netsprintindextimer?: number | null;
	/** Site searches only: the number of sites found. */
	num_found?: number | null;
	/** SafeFeed only: true when the response has fewer articles than num_art asked for, i.e. there are no more waiting right now. When false, request the next batch right away. */
	queue_empty?: boolean | null;
	/** SafeFeed only: the expected rate of new articles in the feed, if one is configured. */
	expected_rate?: number | null;
	/** StoredSearch feed only: the number of seconds the request covered. */
	covered?: number | null;
	/** StoredSearch feed only: Unix timestamp to pass as from in the next request. Set when interval is used, not with to. */
	next_from?: number | null;
};

/** Top-level search result wrapper. The searchresult field contains either a successful SearchResponse or a SearchError. */
export type OpointSearchResult = {
	/** The search result. Contains either a successful response with documents, or an error. */
	searchresult?: OpointMaybeSearchResponse | null;
};

/** * `Positive` - Positive * `Negative` - Negative * `Neutral` - Neutral */
export type OpointSentimentEnum = string;

export type OpointShortField = {
	text?: string | null;
	/** Whether search matches are highlighted in this field. */
	matches?: boolean | null;
	length?: number | null;
	removed?: number | null;
};

/** Site traffic estimates. Apart from domain and the readership fields, each field is only returned with a licence for it. */
export type OpointSimilarweb = {
	/** The site's domain. */
	domain?: string | null;
	/** Site level readership estimates. */
	readership?: OpointSiteReadership | null;
	/** Article level readership estimates. */
	article_readership?: OpointArticleReadership | null;
};

export type OpointSiteRank = {
	rank_global?: number | null;
	rank_country?: number | null;
};

export type OpointSiteReadership = {
	P?: number | null;
	value?: number | null;
};

export type OpointSortGroup = {
	/** Group id. 0 for articles not matching any group. */
	group?: number | null;
	weight?: number | null;
	/** Number of articles in group. */
	count?: number | null;
	/** Name of the group. */
	name?: string | null;
};

export type OpointSources = {
	source?: OpointDocumentSource | null;
};

export type OpointStoredSearch = {
	/** The stored search's id, given as stored_search_id in the feed. */
	id?: number | null;
	/** The search string, in the same syntax as the search API. */
	search?: string | null;
	/** Unix timestamp of the last new article found for the search. */
	last_new_article?: number | null;
	/** Seconds back to search when get_old_articles is set. */
	max_age?: number | null;
	/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
	get_old_articles?: boolean | null;
	/** Whether to also return generated syndicate articles. */
	use_syndicates?: boolean | null;
};

export type OpointStoredSearchDetail = {
	/** The stored search's id, given as stored_search_id in the feed. */
	id?: number | null;
	/** The search string, in the same syntax as the search API. */
	search?: string | null;
	/** Unix timestamp of the last new article found for the search. */
	last_new_article?: number | null;
	/** Limits the stored search to some of your access groups, i.e. the content it can match. Without it, all of your access groups are used. */
	access_group?: OpointAccessGroup | null;
	/** Seconds back to search when get_old_articles is set. */
	max_age?: number | null;
	/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
	get_old_articles?: boolean | null;
	/** Whether to also return generated syndicate articles. */
	use_syndicates?: boolean | null;
};

export type OpointStoredSearchPatch = {
	/** The stored search's id, given as stored_search_id in the feed. */
	id?: number | null;
	/** The search string, in the same syntax as the search API. */
	search?: string | null;
	/** Unix timestamp of the last new article found for the search. */
	last_new_article?: number | null;
	/** Limits the stored search to some of your access groups, i.e. the content it can match. Without it, all of your access groups are used. */
	access_group?: OpointAccessGroup | null;
	/** Seconds back to search when get_old_articles is set. */
	max_age?: number | null;
	/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
	get_old_articles?: boolean | null;
	/** Whether to also return generated syndicate articles. */
	use_syndicates?: boolean | null;
};

export type OpointSummary = {
	text?: string | null;
	/** Whether search matches are highlighted in this field. */
	matches?: boolean | null;
	/** Edit distance between compare_text parameter and the combined summary and body text. */
	compare?: number | null;
	/** Whether the field was truncated. */
	truncated?: boolean | null;
};

export type OpointTag = {
	id?: number | null;
	is_owner?: number | null;
	sent?: number | null;
	set?: number | null;
	equal_sent?: number | null;
	weight?: number | null;
};

export type OpointTextField = {
	text?: string | null;
	/** Whether search matches are highlighted in this field. */
	matches?: boolean | null;
};

export type OpointTokenCap = {
	/** User the cap is set on */
	id_user?: number | null;
	/** Username of id_user */
	username?: string | null;
	/** Users whose usage counts towards the cap */
	users?: Array<number> | null;
	/** Search tokens allowed per calendar month */
	cap?: number | null;
	/** Search tokens used this month */
	tokens?: number | null;
	/** Unix timestamp (UTC) of the start of this month (inclusive) */
	from_ts?: number | null;
	/** Unix timestamp (UTC) of the start of next month (exclusive) */
	to_ts?: number | null;
};

export type OpointTopicsAndEntities = {
	/** IPTC Media Topics found in the article. */
	topics?: Array<OpointIptcTopic> | null;
	/** Entities found in the article: locations, organizations and persons. */
	entities?: OpointEntities | null;
	/** Overall sentiment of the article. * `Positive` - Positive * `Negative` - Negative * `Neutral` - Neutral */
	sentiment?: OpointSentimentEnum | null;
	/** Aggregated sentiment score from -1.0 to 1.0. */
	sentiment_score?: number | null;
};

/** If the document is a tracking match, details about the upload it matched and additional data regarding the relationship between the upload and the document. */
export type OpointTracking = {
	/** Partner specific id of the upload the document matched. */
	partner_article_id?: string | null;
	/** A percentage estimate of how much of the matching article that stems from the uploaded article. */
	percent_of_match?: number | null;
	/** A percentage estimate of how much of the uploaded article that were referenced in the matching article. */
	percent_used?: number | null;
	/** Tracking score, a measure of how likely it is that the document is linked to the uploaded article. */
	score?: number | null;
};

export type OpointTranslationQuota = {
	/** A quota shared by the customer, or one set on a user * `customer` - customer * `user` - user */
	type?: OpointTranslationQuotaTypeEnum | null;
	/** id_customer or id_user */
	id?: number | null;
	/** The user's username; null for the customer quota */
	username?: string | null;
	/** Characters allowed */
	quota?: number | null;
	/** Characters translated so far */
	used?: number | null;
	/** Characters left, never below 0 */
	left?: number | null;
};

/** * `customer` - customer * `user` - user */
export type OpointTranslationQuotaTypeEnum = string;

export type OpointUsageDataPoint = {
	/** Unix timestamp (UTC) of interval start (inclusive) */
	from_ts?: number | null;
	/** Unix timestamp (UTC) of interval end (exclusive) */
	to_ts?: number | null;
	requests?: number | null;
	articles?: number | null;
	tokens?: number | null;
	/** Articles per request */
	ratio?: number | null;
	/** Safefeed only: missing articles in expected sequence */
	gaps?: number | null;
	/** Safefeed only: duplicate articles delivered */
	overlaps?: number | null;
	/** Per-metric anomaly scores; only present when the anomalies param is used */
	anomaly_scores?: Record<string, number> | null;
};

export type OpointUsageDelivery = {
	type?: string | null;
	id?: number | null;
	/** The user, or for a safefeed its owner (customers/self/usage/ only) */
	username?: string | null;
	data?: Array<OpointUsageDataPoint> | null;
};

export type OpointWatchChange = {
	/** Id of the watched profile. */
	id?: number | null;
	/** Number of new articles for it. */
	cnt?: number | null;
};

export type OpointOperationInputs = {
	'account.getUsage': {
		/** Default: search */
		delivery?: 'safefeed' | 'search' | 'storedsearch';
		/** Start date (YYYY-MM-DD, inclusive), default 14 days ago */
		from?: string;
		/** If true, omit per-entity breakdown and return totals only */
		only_totals?: boolean;
		/** End date (YYYY-MM-DD, exclusive), default tomorrow */
		to?: string;
	};
	'safeFeeds.get': {
		id: number;
	};
	'safeFeeds.getStats': {
		end_time: number;
		id: number;
		start_time: number;
	};
	'safeFeeds.list': Record<string, never>;
	'safeFeeds.listCheckpoints': {
		id: number;
	};
	'safeFeeds.listLogs': {
		end_time: number;
		id: number;
		limit?: number;
		offset?: number;
		start_time: number;
	};
	'safeFeeds.pull': {
		doc_format?: 'json';
		format?: 'json';
		id: number;
		lastid: string;
		num_art?: number;
	};
	'storedSearches.create': {
		/** The search string, in the same syntax as the search API. */
		search: string;
		/** Limits the stored search to some of your access groups, i.e. the content it can match. Without it, all of your access groups are used. */
		access_group?: OpointAccessGroupInput;
		/** Seconds back to search when get_old_articles is set. */
		max_age?: number;
		/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
		get_old_articles?: boolean;
		/** Whether to also return generated syndicate articles. */
		use_syndicates?: boolean;
	};
	'storedSearches.createMany': {
		searches: Array<OpointStoredSearchDetailInput>;
	};
	'storedSearches.delete': {
		/** The stored search's id. */
		id: number;
	};
	'storedSearches.get': {
		/** The stored search's id. */
		id: number;
	};
	'storedSearches.list': {
		/** Maximum number of items to return */
		limit?: number;
		/** Number of items to skip */
		offset?: number;
	};
	'storedSearches.pull': {
		/** Include equal group IDs */
		equalgroup?: boolean;
		/** Response format */
		format?: 'json';
		/** Start of the time window (Unix timestamp) */
		from: number;
		/** Comma-separated list of stored search IDs to include. If omitted, all active stored searches are used. */
		id?: string;
		/** Retain the original source instead of the parent source. If omitted, uses the requesting user's IGNORE_USE_ID_SITE setting. */
		ignore_use_id_site?: boolean;
		/** Time interval in seconds (30-1800). Set to 0 when using explicit 'to'. */
		interval?: number;
		/** Include highlighted match data */
		matches?: boolean;
		/** Maximum number of articles to return */
		num_art?: number;
		/** Include readership data */
		readership?: boolean;
		/** TextRazor enrichment level */
		textrazor?: number;
		/** End of the time window (Unix timestamp). If omitted, calculated from 'from' + interval. */
		to?: number;
		/** Include topic/subject data */
		topics?: boolean;
	};
	'storedSearches.replace': {
		/** The stored search's id. */
		id: number;
		/** The search string, in the same syntax as the search API. */
		search: string;
		/** Limits the stored search to some of your access groups, i.e. the content it can match. Without it, all of your access groups are used. */
		access_group?: OpointAccessGroupInput;
		/** Seconds back to search when get_old_articles is set. */
		max_age?: number;
		/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
		get_old_articles?: boolean;
		/** Whether to also return generated syndicate articles. */
		use_syndicates?: boolean;
	};
	'storedSearches.update': {
		/** The stored search's id. */
		id: number;
		/** The search string, in the same syntax as the search API. */
		search?: string;
		/** Limits the stored search to some of your access groups, i.e. the content it can match. Without it, all of your access groups are used. */
		access_group?: OpointAccessGroupInput;
		/** Seconds back to search when get_old_articles is set. */
		max_age?: number;
		/** Also retrieve articles from the past, up to 25 000, going max_age seconds back. */
		get_old_articles?: boolean;
		/** Whether to also return generated syndicate articles. */
		use_syndicates?: boolean;
	};
};

export type OpointOperationOutputs = {
	'account.getUsage': OpointCustomerUsageResponse;
	'safeFeeds.get': OpointSafefeed;
	'safeFeeds.getStats': OpointSafefeedStats;
	'safeFeeds.list': Array<OpointSafefeed>;
	'safeFeeds.listCheckpoints': Array<OpointSafefeedLastId>;
	'safeFeeds.listLogs': OpointSafefeedLogResponse;
	'safeFeeds.pull': OpointSearchResult;
	'storedSearches.create': OpointStoredSearchDetail;
	'storedSearches.createMany': Array<OpointStoredSearchDetail>;
	'storedSearches.delete': {
		/** Opoint accepted the call; it answered with no body. */
		success: true;
	};
	'storedSearches.get': OpointStoredSearchDetail;
	'storedSearches.list': Array<OpointStoredSearch>;
	'storedSearches.pull': OpointSearchResult;
	'storedSearches.replace': OpointStoredSearchDetail;
	'storedSearches.update': OpointStoredSearchPatch;
};
