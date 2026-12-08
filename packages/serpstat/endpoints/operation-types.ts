// Generated from Serpstat's API reference (https://api-docs.serpstat.com/specs.md,
// fetched 2026-12-08); serpstat-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SerpstatJsonValue =
	| null
	| boolean
	| number
	| string
	| SerpstatJsonValue[]
	| { [key: string]: SerpstatJsonValue | undefined };

export const SERPSTAT_OPERATION_IDS = [
	'aiOverviews.getSummary',
	'aiOverviews.listBrandOpportunities',
	'backlinks.getChangesHistory',
	'backlinks.getIntersectionSummary',
	'backlinks.getRankDistribution',
	'backlinks.getSummary',
	'backlinks.getTldDistribution',
	'backlinks.getTopAnchors',
	'backlinks.listAnchors',
	'backlinks.listIntersection',
	'backlinks.listLost',
	'backlinks.listLostOutlinks',
	'backlinks.listNew',
	'backlinks.listOutDomains',
	'backlinks.listOutThreatLinks',
	'backlinks.listOutThreats',
	'backlinks.listOutlinks',
	'backlinks.listRedirectedDomains',
	'backlinks.listReferringDomains',
	'backlinks.listThreatLinks',
	'backlinks.listThreats',
	'backlinks.listTopPages',
	'categories.list',
	'categories.listTopDomains',
	'classification.addTask',
	'classification.getTask',
	'classification.listTasks',
	'credits.getAuditStats',
	'credits.getStats',
	'domains.exportPositions',
	'domains.getHistory',
	'domains.getInfo',
	'domains.getRatings',
	'domains.getRegionsCount',
	'domains.getRegionsTraffic',
	'domains.listAdKeywords',
	'domains.listAdsCompetitors',
	'domains.listCommonKeywords',
	'domains.listCompetitors',
	'domains.listKeywords',
	'domains.listKeywordsByLanguage',
	'domains.listTopUrls',
	'domains.listUniqueKeywords',
	'domains.listUrls',
	'keywords.exportPhrase',
	'keywords.exportSuggestions',
	'keywords.getFullTop',
	'keywords.getInfo',
	'keywords.getTop',
	'keywords.getTrends',
	'keywords.list',
	'keywords.listAdKeywords',
	'keywords.listAdsCompetitors',
	'keywords.listCompetitors',
	'keywords.listRelated',
	'keywords.listSuggestions',
	'keywords.listTopUrls',
	'serp.getRealtime',
	'urls.getTrafficSummary',
	'urls.listCompetitors',
	'urls.listKeywords',
	'urls.listMissingKeywords',
	'volumeChecker.addTask',
	'volumeChecker.getTaskResult',
	'volumeChecker.getTaskStatus',
] as const;

export type SerpstatOperationId = (typeof SERPSTAT_OPERATION_IDS)[number];

/** Optional combinations of filters applied to your request. In most cases one filter is enough. Filter combinations have `AND` logic. */
export type SerpstatBasicFiltersInput = {
	/** filter results match exact given traffic value */
	traff?: number;
	/** filters results that exceed given traffic value */
	traff_from?: number;
	/** filter results that bellow given traffic value */
	traff_to?: number;
	/** filter results that exceed given visibility value */
	visible_from?: number;
	/** filter results that bellow given visibility value */
	visible_to?: number;
};

/** Optional combinations of filters applied to your request. In most cases one filter is enough. Filter combinations have `AND` logic. */
export type SerpstatBasicFiltersWDateInput = {
	/** filter results match exact given traffic value */
	traff?: number;
	/** filters results that exceed given traffic value */
	traff_from?: number;
	/** filter results that bellow given traffic value */
	traff_to?: number;
	/** filter results that exceed given visibility value */
	visible_from?: number;
	/** filter results that bellow given visibility value */
	visible_to?: number;
	/** filter result above given date */
	date_from?: string;
	/** filter results bellow given date */
	date_to?: string;
};

/** The domain name of the analyzed site */
export type SerpstatDomainQueryInput = string;

/** Include keywords that contain one or several of the specified search intents. This filter allows you to target keywords based on user search behavior and intent classification. **Available values:** - `informational` - The user is looking for information or answers to a question. Example: *how… */
export type SerpstatIntentsContainInput = Array<
	'informational' | 'navigational' | 'commercial' | 'transactional'
>;

/** Exclude keywords that contain any of the specified search intents. This filter helps you remove unwanted intent categories from your keyword results. **Available values:** - `informational` - The user is looking for information or answers to a question. Example: *how does bitcoin work*,… */
export type SerpstatIntentsNotContainInput = Array<
	'informational' | 'navigational' | 'commercial' | 'transactional'
>;

/** Keywords must contain ALL specified terms (exact word matching). Only keywords that include every term from the array will be returned. You can specify 1 to 100 search terms. ### Match Type This filter uses **exact match** - finds phrases where the specified terms appear in their exact form (but… */
export type SerpstatKeywordContainInput = Array<string>;

/** Keywords must contain ALL specified terms (broad matching including morphological forms). More flexible matching compared to exact matching. You can specify 1 to 100 search terms. ### Match Type This filter uses **broad match** - finds phrases accounting for any word form. For example, searching… */
export type SerpstatKeywordContainBroadMatchInput = Array<string>;

/** Keywords must contain AT LEAST ONE of the specified terms (exact word matching). Keywords that include any term from the array will be returned. You can specify 1 to 100 search terms. ### Match Type This filter uses **exact match** - finds phrases containing at least one of the specified terms… */
export type SerpstatKeywordContainOneOfInput = Array<string>;

/** Keywords must contain AT LEAST ONE of the specified terms (broad matching including morphological forms). You can specify 1 to 100 search terms. ### Match Type This filter uses **broad match** - finds phrases containing any of the specified words or their word forms. For example, searching for… */
export type SerpstatKeywordContainOneOfBroadMatchInput = Array<string>;

/** Keywords must NOT contain ANY of the specified terms (exact word matching). Keywords containing any term from the array will be excluded. You can specify 1 to 100 exclusion terms. ### Match Type This filter uses **exact match** - excludes phrases where the specified terms appear in their exact… */
export type SerpstatKeywordNotContainInput = Array<string>;

/** Keywords must NOT contain ANY of the specified terms (broad matching including morphological forms). Excludes keywords with broad matches. You can specify 1 to 100 exclusion terms. ### Match Type This filter uses **broad match** - excludes phrases accounting for any word form. For example,… */
export type SerpstatKeywordNotContainBroadMatchInput = Array<string>;

/** Keywords must NOT contain ANY of the specified terms (exact word matching). Keywords containing any term from the array will be excluded. You can specify 1 to 100 exclusion terms. ### Match Type This filter uses **exact match** - excludes phrases containing at least one of the specified terms in… */
export type SerpstatKeywordNotContainOneOfInput = Array<string>;

/** Keywords must NOT contain ANY of the specified terms (broad matching including morphological forms). You can specify 1 to 100 exclusion terms. ### Match Type This filter uses **broad match** - excludes phrases containing any of the specified words or their word forms. For example, excluding… */
export type SerpstatKeywordNotContainOneOfBroadMatchInput = Array<string>;

/** Region or city identifier. Refer to the full list of region ids: google-regions.csv (CSV, ~5.8 MB), also as a [Google Sheet](https://docs.google.com/spreadsheets/d/1g9dm3n55eE6ozR3qT7m4cDyGey6oO-PsjtHGMrWVeIs/edit?gid=75443986#gid=75443986) Country IDs can also be fetched with… */
export type SerpstatRegionIdInput = number;

/** Example `"se":"g_us"`. Reffer to full list of [search engines](https://api-docs.serpstat.com/docs/serpstat-public-api/ba97ni814ao9p-search-engine-short-names) */
export type SerpstatSeInput =
	| 'g_af'
	| 'g_al'
	| 'g_dz'
	| 'g_as'
	| 'g_ad'
	| 'g_ao'
	| 'g_ai'
	| 'g_ag'
	| 'g_ar'
	| 'g_am'
	| 'g_aw'
	| 'g_au'
	| 'g_at'
	| 'g_az'
	| 'g_bh'
	| 'g_bd'
	| 'g_bb'
	| 'g_by'
	| 'g_be'
	| 'g_bz'
	| 'g_bj'
	| 'g_bm'
	| 'g_bt'
	| 'g_bo'
	| 'g_ba'
	| 'g_bw'
	| 'g_br'
	| 'g_io'
	| 'g_vg'
	| 'g_bn'
	| 'g_bg'
	| 'g_bf'
	| 'g_bi'
	| 'g_kh'
	| 'g_cm'
	| 'g_ca'
	| 'g_cv'
	| 'g_ky'
	| 'g_cf'
	| 'g_td'
	| 'g_cl'
	| 'g_cn'
	| 'g_cx'
	| 'g_\u0441\u0441'
	| 'g_co'
	| 'g_km'
	| 'g_ck'
	| 'g_cr'
	| 'g_ci'
	| 'g_hr'
	| 'g_cw'
	| 'g_cy'
	| 'g_cz'
	| 'g_cd'
	| 'g_dk'
	| 'g_dj'
	| 'g_dm'
	| 'g_do'
	| 'g_ec'
	| 'g_eg'
	| 'g_sv'
	| 'g_gq'
	| 'g_er'
	| 'g_ee'
	| 'g_et'
	| 'g_fk'
	| 'g_fo'
	| 'g_fm'
	| 'g_fj'
	| 'g_fi'
	| 'g_fr'
	| 'g_gf'
	| 'g_pf'
	| 'g_ga'
	| 'g_ge'
	| 'g_de'
	| 'g_gh'
	| 'g_gi'
	| 'g_gr'
	| 'g_gl'
	| 'g_gd'
	| 'g_gp'
	| 'g_gu'
	| 'g_gt'
	| 'g_gn'
	| 'g_gw'
	| 'g_gy'
	| 'g_ht'
	| 'g_hn'
	| 'g_hk'
	| 'g_hu'
	| 'g_is'
	| 'g_in'
	| 'g_id'
	| 'g_iq'
	| 'g_ie'
	| 'g_im'
	| 'g_il'
	| 'g_it'
	| 'g_jm'
	| 'g_jp'
	| 'g_jo'
	| 'g_kz'
	| 'g_ke'
	| 'g_ki'
	| 'g_kw'
	| 'g_kg'
	| 'g_la'
	| 'g_lv'
	| 'g_lb'
	| 'g_ls'
	| 'g_lr'
	| 'g_ly'
	| 'g_li'
	| 'g_lt'
	| 'g_lu'
	| 'g_mo'
	| 'g_mk'
	| 'g_mg'
	| 'g_mw'
	| 'g_my'
	| 'g_mv'
	| 'g_ml'
	| 'g_mt'
	| 'g_mh'
	| 'g_mq'
	| 'g_mr'
	| 'g_mu'
	| 'g_yt'
	| 'g_mx'
	| 'g_md'
	| 'g_mc'
	| 'g_mn'
	| 'g_me'
	| 'g_ms'
	| 'g_ma'
	| 'g_mz'
	| 'g_mm'
	| 'g_na'
	| 'g_nr'
	| 'g_np'
	| 'g_nl'
	| 'g_nc'
	| 'g_nz'
	| 'g_ni'
	| 'g_ne'
	| 'g_ng'
	| 'g_nu'
	| 'g_nf'
	| 'g_mp'
	| 'g_no'
	| 'g_om'
	| 'g_pk'
	| 'g_pw'
	| 'g_ps'
	| 'g_pa'
	| 'g_pg'
	| 'g_py'
	| 'g_pe'
	| 'g_ph'
	| 'g_pn'
	| 'g_pl'
	| 'g_pt'
	| 'g_pr'
	| 'g_qa'
	| 'g_cg'
	| 'g_re'
	| 'g_ro'
	| 'g_ru'
	| 'g_rw'
	| 'g_sh'
	| 'g_kn'
	| 'g_lc'
	| 'g_pm'
	| 'g_vc'
	| 'g_ws'
	| 'g_sm'
	| 'g_st'
	| 'g_sa'
	| 'g_sn'
	| 'g_rs'
	| 'g_sc'
	| 'g_sl'
	| 'g_sg'
	| 'g_sx'
	| 'g_sk'
	| 'g_si'
	| 'g_sb'
	| 'g_so'
	| 'g_za'
	| 'g_kr'
	| 'g_es'
	| 'g_lk'
	| 'g_sr'
	| 'g_sz'
	| 'g_se'
	| 'g_ch'
	| 'g_tw'
	| 'g_tj'
	| 'g_tz'
	| 'g_th'
	| 'g_bs'
	| 'g_gm'
	| 'g_tl'
	| 'g_tg'
	| 'g_tk'
	| 'g_to'
	| 'g_tt'
	| 'g_tn'
	| 'g_tr'
	| 'g_tm'
	| 'g_tc'
	| 'g_tv'
	| 'g_vi'
	| 'g_ug'
	| 'g_ua'
	| 'g_ae'
	| 'g_uk'
	| 'g_us'
	| 'g_uy'
	| 'g_uz'
	| 'g_vu'
	| 'g_va'
	| 'g_ve'
	| 'g_vn'
	| 'g_wf'
	| 'g_ye'
	| 'g_zm'
	| 'g_zw'
	| 'bing_us';

/** Search engine identifier * **1** — Google */
export type SerpstatSeIdInput = 1;

/** Search modes for analysis * **domain** - only domain (`site.com`) * **domain_with_subdomains** - domain with subdomains (`subdomain.site.com`) * **url** - the specific URL (`site.com/path/`) * **part_url** - URL starts with (`site.com/path/*`) */
export type SerpstatSearchTypeInput =
	| 'domain'
	| 'domain_with_subdomains'
	| 'url'
	| 'part_url';

/** Search modes for analysis (domain-level only; `url` and `part_url` are not supported by this method) * **domain** - only domain (`site.com`) * **domain_with_subdomains** - domain with subdomains (`subdomain.site.com`) */
export type SerpstatSearchTypeDomainInput = 'domain' | 'domain_with_subdomains';

/** Search modes for analysis * **domain** - only domain (`site.com`) * **domain_with_subdomains** - domain with subdomains (`subdomain.site.com`) * **url** - the specific URL (`site.com/path/`) * **part_url** - URL starts with (`site.com/path/*`) */
export type SerpstatSearchTypeUrlInput =
	| 'domain'
	| 'domain_with_subdomains'
	| 'url'
	| 'part_url';

/** Query id to get parsing results with `SerpstatTaskProcedure.getTaskResult` */
export type SerpstatTaskIdInput = string;

/** Device type identifier * **1** — Desktop * **2** — Mobile */
export type SerpstatTypeDeviceIdInput = number;

/** Filter keywords that contain ANY of the specified SERP special elements. Keywords ranking in search results that include at least one of the specified SERP features will be returned. You can specify 1 to 50 special elements. ### What are Special Elements? Special elements are different types of… */
export type SerpstatTypesContainInput = Array<string>;

/** Filter keywords that do NOT contain ANY of the specified SERP special elements. Keywords ranking in search results that include any of the specified SERP features will be excluded. You can specify 1 to 50 special elements. ### What are Special Elements? Special elements are different types of… */
export type SerpstatTypesNotContainInput = Array<string>;

/** Include subdomains data in the response. If `true` (default) - returns data for both main domain and subdomains as currently works, if `false` - returns data only for the main domain */
export type SerpstatWithSubdomainsInput = boolean;

export type SerpstatOperationInputs = {
	'aiOverviews.getSummary': {
		/** Search engine database. Allowed values: `g_us`, `g_ua` */
		search_engine: 'g_us' | 'g_ua';
		/** Brand name to search for in AIO texts. Must be a non-empty string, max 100 characters. */
		brand: string;
		/** List of domains to analyze. Min 1, max 100. Provide domain without protocol (e.g. `serpstat.com`, not `https://serpstat.com`). */
		domains: Array<string>;
	};
	'aiOverviews.listBrandOpportunities': {
		/** Search engine database. Allowed values: `g_us`, `g_ua` */
		search_engine: 'g_us' | 'g_ua';
		/** Brand name to search for in AIO texts. Must be a non-empty string, max 100 characters. */
		brand: string;
		/** List of domains to analyze. Min 1, max 100. Provide domain without protocol (e.g. `serpstat.com`, not `https://serpstat.com`). */
		domains: Array<string>;
		/** Page number */
		page?: number;
		/** Number of results per page */
		page_size?: number;
		/** Sort field. Allowed value: `keyword` */
		sort?: 'keyword';
		/** Sort direction */
		order?: 'asc' | 'desc';
		/** Filter by presence type in AIO. Omit or pass `null` to get all types. */
		type?:
			| 'brand_with_domain'
			| 'brand_without_domain'
			| 'domain_without_brand'
			| null;
		/** Filter by snapshot date from, format `YYYY-MM-DD`. If not set — no date filter applied. */
		date_from?: string | null;
		/** Filter by snapshot date to, format `YYYY-MM-DD`. If not set — the latest snapshot is used. */
		date_to?: string | null;
		/** Optional filters. Note: `type`, `date_from` and `date_to` are top-level params, not part of `filters`. */
		filters?: {
			/** Filter by specific keywords. Pass a list of keywords to get data only for them. */
			keywords?: Array<string> | null;
		};
	};
	'backlinks.getChangesHistory': {
		query: SerpstatDomainQueryInput;
		searchType?: SerpstatSearchTypeInput;
	};
	'backlinks.getIntersectionSummary': {
		query: SerpstatDomainQueryInput;
		/** Domains to find common donors with Example: `["klubok.com", "issaplus.com"]` */
		intersect: Array<string>;
	};
	'backlinks.getRankDistribution': {
		query: SerpstatDomainQueryInput;
		searchType?: SerpstatSearchTypeDomainInput;
	};
	'backlinks.getSummary': {
		query: SerpstatDomainQueryInput;
		searchType?: SerpstatSearchTypeDomainInput;
	};
	'backlinks.getTldDistribution': {
		query: SerpstatDomainQueryInput;
		/** Language in which the `country_name` field value is returned in the response */
		lang?: 'en' | 'ru' | 'uk' | 'de' | 'se';
		searchType?: SerpstatSearchTypeDomainInput;
	};
	'backlinks.getTopAnchors': {
		query: SerpstatDomainQueryInput;
		searchType?: SerpstatSearchTypeDomainInput;
	};
	'backlinks.listAnchors': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeUrlInput;
		/** Anchor text */
		anchor?: string;
		/** Number of words in anchor */
		count?: string;
		/** Sorting by field * total - the total number of anchors * refDomains - number of referring domains * nofollow - anchor attributes * anchor - the anchor of the incoming link * lastupdate - date of the first detection */
		sort?: 'total' | 'refDomains' | 'nofollow' | 'anchor' | 'lastupdate';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **total** - the total number of anchors * **refDomains** - number of referring domains * **nofollow** - anchor attributes * **anchor** - the anchor of the incoming link * **lastupdate** - link detection date. Value format: `DD.MM.YYYY` (01.01.2001) */
						field?:
							| 'total'
							| 'refDomains'
							| 'nofollow'
							| 'anchor'
							| 'lastupdate';
						/** Comparison type * **gt** - greater than (number value) * **lt** - less than (number value) * **gte** - greater than or equal (number value) * **lte** - less than or equal (number value) * **eq** - exact match (number or text value) * **neq** - does not meet the requirement (number or text value)… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Additional quick filters * **no_subdomains** - without links from subdomains of the analyzed domain */
						additional_filters?: 'no_subdomains';
				  }
			>
		>;
	};
	'backlinks.listIntersection': {
		query: SerpstatDomainQueryInput;
		/** Domains for comparison Example: `["klubok.com", "issaplus.com"]` */
		intersect: Array<string>;
		/** Sorting by field * **domain_rank** - SDR, an indicator of domain authority * **links_count1** - number of links for domain # 1 * **links_count2** - number of links for domain # 2 * **links_count3** - number of links for domain # 3 */
		sort?: 'domain_rank' | 'links_count1' | 'links_count2' | 'links_count3';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority * **links_count1** - number of links for domain # 1 * **links_count2** - number of links for domain # 2 * **links_count3** - number of links for domain # 3 */
				field?:
					| 'domain_rank'
					| 'links_count1'
					| 'links_count2'
					| 'links_count3';
				/** Comparisoin type * **gt** - greater than (number value) * **lt** - less than (number value) * **gte** - greater than or equal (number value) * **lte** - less than or equal (number value) * **eq** - exact match (number or text value) * **neq** - does not meet the requirement (number or text… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
	};
	'backlinks.listLost': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeUrlInput;
		/** Sorting by field * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes * **links_external** - a number of outgoing links from the referring page * **link_type** - the type of incoming link * **url_to** - a landing page * **check** -… */
		sort?:
			| 'url_from'
			| ' anchor'
			| 'link_nofollow'
			| 'links_external'
			| 'link_type'
			| 'url_to'
			| 'check';
		/** Sorting order */
		order?: 'asc' | 'desc';
		linkPerDomain?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes. Possible values: follow, nofollow, ugc, sponsored * **links_external** - the number of external links from the referring page * **link_type** - the type of the… */
						field?:
							| 'url_from'
							| 'anchor'
							| 'link_nofollow'
							| 'links_external'
							| 'link_type'
							| 'url_to'
							| 'check';
						/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Quick filters * **no_subdomains** - without links from subdomains of the analyzed domain * **last_week** - data for the last week * **only_main_page** - only backlinks from main pages */
						additional_filters?:
							| 'no_subdomains'
							| 'only_main_page'
							| 'last_week';
				  }
			>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listLostOutlinks': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeUrlInput;
		/** Sorting by field * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes * **links_external** - a number of outgoing links from the referring page * **link_type** - the type of incoming link * **url_to** - a landing page *… */
		sort?:
			| 'url_from'
			| 'anchor'
			| 'link_nofollow'
			| 'links_external'
			| 'link_type'
			| 'url_to'
			| 'lastupdate';
		/** Sorting order */
		order?: 'asc' | 'desc';
		linkPerDomain?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes. Possible values: follow, nofollow, ugc, sponsored * **links_external** - the number of external links from the referring page * **link_type** - the type of the… */
				field?:
					| 'url_from'
					| 'anchor'
					| 'link_nofollow'
					| 'links_external'
					| 'link_type'
					| 'url_to'
					| 'check';
				/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listNew': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeUrlInput;
		/** Sorting by field * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes * **links_external** - a number of outgoing links from the referring page * **link_type** - the type of incoming link * **url_to** - a landing page * **check** -… */
		sort?:
			| 'url_from'
			| 'anchor'
			| 'link_nofollow'
			| 'links_external'
			| 'link_type'
			| 'url_to'
			| 'check'
			| 'add'
			| 'domain_rank';
		/** Sorting order */
		order?: 'asc' | 'desc';
		linkPerDomain?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes. Possible values: follow, nofollow, ugc, sponsored * **links_external** - the number of external links from the referring page * **link_type** - the type of the… */
						field?:
							| 'url_from'
							| 'anchor'
							| 'link_nofollow'
							| 'links_external'
							| 'link_type'
							| 'url_to'
							| 'check'
							| 'add';
						/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Quick filters * **no_subdomains** - without links from subdomains of the analyzed domain * **last_week** - data for the last week * **only_main_page** - only backlinks from main pages */
						additional_filters?:
							| 'no_subdomains'
							| 'only_main_page'
							| 'last_week';
				  }
			>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listOutDomains': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeUrlInput;
		/** Sorting by field * **domain_links** - the number of links linking to the domain * **domain_to** - the domain to which the link from the analyzed * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority <!-- theme: warning --> > **Note**: The `domain_rank` parameter always… */
		sort?: 'domain_links' | 'domain_to' | 'domain_rank';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **domain_links** - the number of links to the domain * **domain_from** - domain * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority */
						field?: 'domain_links' | 'domain_from' | 'domain_rank';
						/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Quick filters * **only_subdomains** - shows only subdomains * **only_hosts** - shows only hosts * **last_week** - data for the last week */
						additional_filters?: 'only_subdomains' | 'only_hosts' | 'last_week';
				  }
			>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listOutThreatLinks': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeInput;
		/** Sorting by field * **url_from** - the URL of the malicious link * **url_to** - target URL * **platform_type** - the platform for which the site is a threat * **threat_type** - a type of vulnerability * **lastupdate** - link detection date */
		sort?:
			| 'lastupdate'
			| 'url_from'
			| 'url_to'
			| 'platform_type'
			| 'threat_type';
		/** Sorting order */
		order?: 'asc' | 'desc';
		linkPerDomain?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **lastupdate** - date of the first detection * **url_from** - the URL of the malicious link * **url_to** - target URL * **platform_type** - the platform for which the site is a threat, possible values: * 1 - windows * 2 - linux * 3 - android * 4 - OS X * 5 - IOS * 6 - any OS *… */
				field?:
					| 'lastupdate'
					| 'url_from'
					| 'url_to'
					| 'platform_type'
					| 'threat_type';
				/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listOutThreats': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeInput;
		/** Sorting by field * **domain_link** - number of links to the domain * **links_count** - the number of links from the domain * **platform_type** - the platform for which the site is a threat * **threat_type** - a type of vulnerability, possible values * **lastupdate** - link detection date */
		sort?:
			| 'lastupdate'
			| 'domain_link'
			| 'links_count'
			| 'platform_type'
			| 'threat_type';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **lastupdate** - date of the first detection * **domain_link** - number of links to the domain * **links_count** - the number of links from the domain * **platform_type** - the platform for which the site is a threat, possible values: * 1 - windows * 2 - linux * 3 - android *… */
				field?:
					| 'lastupdate'
					| 'domain_link'
					| 'links_count'
					| 'platform_type'
					| 'threat_type';
				/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
		linkPerDomain?: number;
	};
	'backlinks.listOutlinks': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeUrlInput;
		/** Sorting by field * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes * **links_external** - a number of outgoing links from the referring page * **link_type** - the type of incoming link * **url_to** - a landing page * **check** -… */
		sort?:
			| 'url_from'
			| 'anchor'
			| 'link_nofollow'
			| 'links_external'
			| 'link_type'
			| 'url_to'
			| 'check';
		/** Sorting order */
		order?: 'asc' | 'desc';
		linkPerDomain?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **url_from** - the referring page * **anchor** - the anchor of the backlink * **link_nofollow** - link attributes. Possible values: `follow`, `nofollow`, `ugc`, `sponsored` * **links_external** - the number of external links from the referring page * **link_type** - the type… */
				field?:
					| 'url_from'
					| 'anchor'
					| 'link_nofollow'
					| 'links_external'
					| 'link_type'
					| 'url_to'
					| 'check';
				/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
		/** A page number */
		page?: number;
		/** A number of results */
		size?: number;
	};
	'backlinks.listRedirectedDomains': {
		query: SerpstatDomainQueryInput;
		/** Sorting by field * **domain** - the domain from which the redirect was performed * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority */
		sort?: 'domain' | 'domain_rank';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **domain** - the domain from which the redirect was performed * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority */
						field?: 'domain' | 'domain_rank';
						/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Quick filters ... */
						additional_filters?: string;
				  }
			>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listReferringDomains': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeInput;
		/** Sorting by field * **domain_links** - the number of links linking to the domain * **domain_from** - donor * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority * **check** - date of the first detection */
		sort?: 'domain_links' | 'domain_from' | 'domain_rank' | 'check';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **domain_links** - the number of links to the domain * **domain_from** - domain * **domain_rank** - SDR (Serpstat Domain Rank), an indicator of domain authority */
						field?: 'domain_links' | 'domain_from' | 'domain_rank';
						/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Quick filters * **no_subdomains** - without links from subdomains of the analyzed dom * **only_subdomains** - shows only subdomains * **only_hosts** - shows only hosts * **last_week** - data for the last week */
						additional_filters?:
							| 'no_subdomains'
							| 'only_subdomains'
							| 'only_hosts'
							| 'last_week';
				  }
			>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listThreatLinks': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeInput;
		/** Sorting by field * **url_from** - the URL of the malicious domain * **url_to** - target URL * **platform_type** - the platform for which the site is a threat * **threat_type** - a type of vulnerability * **lastupdate** - link detection date */
		sort?:
			| 'lastupdate'
			| 'url_from'
			| 'url_to'
			| 'platform_type'
			| 'threat_type';
		/** Sorting order */
		order?: 'asc' | 'desc';
		linkPerDomain?: number;
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **lastupdate** - date of the first detection * **url_from** - the URL of the malicious domain * **url_to** - target URL * **platform_type** - the platform for which the site is a threat, possible values: * 1 - windows * 2 - linux * 3 - android * 4 - OS X * 5 - IOS * 6 - any OS… */
				field?:
					| 'lastupdate'
					| 'url_from'
					| 'url_to'
					| 'platform_type'
					| 'threat_type';
				/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
	};
	'backlinks.listThreats': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeInput;
		/** Sorting by field * **domain_link** - number of links to the domain * **links_count** - the number of links from the domain * **platform_type** - the platform for which the site is a threat * **threat_type** - a type of vulnerability, possible values * **lastupdate** - link detection date */
		sort?:
			| 'lastupdate'
			| 'domain_link'
			| 'links_count'
			| 'platform_type'
			| 'threat_type';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<{
				/** Filter parameter * **lastupdate** - date of the first detection * **domain_link** - number of links to the domain * **links_count** - the number of links from the domain * **platform_type** - the platform for which the site is a threat, possible values: * 1 - windows * 2 - linux * 3 - android *… */
				field?:
					| 'lastupdate'
					| 'domain_link'
					| 'links_count'
					| 'platform_type'
					| 'threat_type';
				/** Comparisoin type * **gt** - greater than (exact number value) * **lt** - less than (exact number value) * **gte** - greater than or equal (exact number value) * **lte** - less than or equal (exact number value) * **eq** - exact match (number or text value) * **neq** - does not meet the… */
				compareType?:
					| 'gt'
					| 'lt'
					| 'gte'
					| 'lte'
					| 'eq'
					| 'neq'
					| 'between'
					| 'contains'
					| 'notContains'
					| 'startsWith'
					| 'endsWith';
				/** Value for filtering */
				value?: Array<number | string>;
			}>
		>;
		/** A page number (number value) */
		page?: number;
		/** A number of results (number value) */
		size?: number;
		linkPerDomain?: number;
	};
	'backlinks.listTopPages': {
		query: SerpstatDomainQueryInput;
		searchType: SerpstatSearchTypeInput;
		/** Sorting by field * **ips** - the number of the referring IP addresses * **count** - the number of results in the given answer * **domains** - number of domains * **url_to** - the landing page * **lastupdate** - link detection date */
		sort?: 'ips' | 'count' | 'domains' | 'url_to' | 'lastupdate';
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Data filtering using complex conditions. The first-level array represents "OR" conditions, and nested arrays represent "AND" conditions. */
		complexFilter?: Array<
			Array<
				| {
						/** Filter parameter * **ips** - the number of the referring IP addresses * **count** - the number of results in the given answer * **domains** - number of domains * **url_to** - the landing page * **lastupdate** - link detection date. Value format: `DD.MM.YYYY` (01.01.2001) */
						field?: 'lastupdate' | 'ips' | 'count' | 'domains' | 'url_to';
						/** Comparison type * **gt** - greater than (number value) * **lt** - less than (number value) * **gte** - greater than or equal (number value) * **lte** - less than or equal (number value) * **eq** - exact match (number or text value) * **neq** - does not meet the requirement (number or text value)… */
						compareType?:
							| 'gt'
							| 'lt'
							| 'gte'
							| 'lte'
							| 'eq'
							| 'neq'
							| 'between'
							| 'contains'
							| 'notContains'
							| 'startsWith'
							| 'endsWith';
						/** Value for filtering */
						value?: Array<number | string>;
				  }
				| {
						/** Additional quick filters * **no_subdomains** - without links from subdomains of the analyzed domain */
						additional_filters?: 'no_subdomains';
				  }
			>
		>;
		/** A page number */
		page?: number;
		/** A number of results */
		size?: number;
	};
	'categories.list': Record<string, never>;
	'categories.listTopDomains': {
		/** Category identifier in format .X.Y.Z. (must match regex pattern ^\.(\d+\.)*$) */
		category_id: string;
		se: SerpstatSeInput;
		/** Filtering options. All filters support three variants: exact value, min threshold, and max threshold. */
		filters?: {
			/** Exact visibility score */
			visibility?: number;
			/** Minimum visibility score */
			visibility_min?: number;
			/** Maximum visibility score */
			visibility_max?: number;
			/** Exact traffic value */
			traffic?: number;
			/** Minimum traffic */
			traffic_min?: number;
			/** Maximum traffic */
			traffic_max?: number;
			/** Exact number of keywords */
			keywords?: number;
			/** Minimum number of keywords */
			keywords_min?: number;
			/** Maximum number of keywords */
			keywords_max?: number;
			/** Exact number of referring domains */
			referring_domains?: number;
			/** Minimum number of referring domains */
			referring_domains_min?: number;
			/** Maximum number of referring domains */
			referring_domains_max?: number;
			/** Exact number of backlinks */
			backlinks?: number;
			/** Minimum number of backlinks */
			backlinks_min?: number;
			/** Maximum number of backlinks */
			backlinks_max?: number;
			/** Exact Serpstat Domain Rank (0-100) */
			sdr?: number;
			/** Minimum Serpstat Domain Rank */
			sdr_min?: number;
			/** Maximum Serpstat Domain Rank */
			sdr_max?: number;
		};
		/** Sort field name */
		sort?:
			| 'global_rank'
			| 'traffic'
			| 'visibility'
			| 'keywords'
			| 'referring_domains'
			| 'backlinks'
			| 'sdr';
		/** Sort order */
		order?: 'asc' | 'desc';
		/** Page number */
		page?: number;
		/** Number of results per page */
		size?: 20 | 50 | 100 | 200 | 500;
	};
	'classification.addTask': {
		/** An array of domain names */
		domains: Array<string>;
	};
	'classification.getTask': {
		/** Task identifier */
		task_id: string;
	};
	'classification.listTasks': {
		/** Page number in response */
		page: number;
		/** Number of results per page in response */
		size: number;
	};
	'credits.getAuditStats': Record<string, never>;
	'credits.getStats': Record<string, never>;
	'domains.exportPositions': {
		/** Domain name Example: `"nike.com"` */
		domain: string;
		se: SerpstatSeInput;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** Filters by spelling correction. If true, results will include corrected spelling; if false, only exact spelling is used. */
			right_spelling?: boolean;
			/** Filters results by position dynamics: - 'new' for newly appearing results, - 'rise' for results that have moved up, - 'down' for results that have moved down. */
			position_dynamic?: 'new' | 'rise' | 'down';
		};
		/** Order of sorting the results in the format: {field: order} Default: `{"cost": "asc"}` */
		sort?: {
			/** Sort by keyword difficulty. */
			difficulty?: 'asc' | 'desc';
			/** Sort by search position. */
			position?: 'asc' | 'desc';
			/** Sort by the number of queries in the selected region. */
			region_queries_count?: 'asc' | 'desc';
			/** Sort by the number of queries across multiple regions. */
			region_queries_count_wide?: 'asc' | 'desc';
			/** Sort by the number of queries in the country. */
			region_queries_count_country?: 'asc' | 'desc';
			/** Sort by the number of queries across multiple regions in the country. */
			region_queries_count_wide_country?: 'asc' | 'desc';
			/** Sort by traffic. */
			traff?: 'asc' | 'desc';
			/** Sort by cost. */
			cost?: 'asc' | 'desc';
			/** Sort by concurrency level. */
			concurrency?: 'asc' | 'desc';
			/** Sort by the number of found results. */
			found_results?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.getHistory': {
		/** domain name, example `"gogler.com"` */
		domain: string;
		se: SerpstatSeInput;
		/** History period: if `true` - get information on All time, `false` - get information on year to date */
		during_all_time?: boolean;
		filters?: SerpstatBasicFiltersWDateInput;
		/** Order of sorting the results in the format: {field: order} */
		sort?: {
			/** Total number of keywords. */
			keywords?: 'asc' | 'desc';
			/** Traffic generated by the keywords. */
			traff?: 'asc' | 'desc';
			/** Static visibility. */
			visible_static?: 'asc' | 'desc';
			/** Number of newly discovered keywords. */
			new_keywords?: 'asc' | 'desc';
			/** Number of keywords that dropped out. */
			out_keywords?: 'asc' | 'desc';
			/** Number of keywords that increased in rank. */
			rised_keywords?: 'asc' | 'desc';
			/** Number of keywords that decreased in rank. */
			down_keywords?: 'asc' | 'desc';
			/** Number of keywords used in paid ads. */
			ad_keywords?: 'asc' | 'desc';
			/** Number of ads. */
			ads?: 'asc' | 'desc';
			/** Date of the data entry. */
			date?: 'asc' | 'desc';
			/** Number of keywords with AI Overview presence. */
			aio_keywords?: 'asc' | 'desc';
			/** Domain presence in AI Overview. */
			aio_citations?: 'asc' | 'desc';
		};
		/** Number of results per page in response */
		size?: number;
		withSubdomains?: SerpstatWithSubdomainsInput;
	};
	'domains.getInfo': {
		/** List of domains you want get data for. If you would get data for one domain - provide array with one member, eg. `["serpstat.com"]` */
		domains: Array<string>;
		se: SerpstatSeInput;
		filters?: SerpstatBasicFiltersInput;
	};
	'domains.getRatings': {
		/** List of domain names to retrieve data for. Maximum 200 domains. */
		domains: Array<string>;
		se: SerpstatSeInput;
		/** Filtering options. All filters support three variants: exact value, min threshold, and max threshold. */
		filters?: {
			/** Exact visibility score */
			visibility?: number;
			/** Minimum visibility score */
			visibility_min?: number;
			/** Maximum visibility score */
			visibility_max?: number;
			/** Exact traffic value */
			traffic?: number;
			/** Minimum traffic */
			traffic_min?: number;
			/** Maximum traffic */
			traffic_max?: number;
			/** Exact number of keywords */
			keywords?: number;
			/** Minimum number of keywords */
			keywords_min?: number;
			/** Maximum number of keywords */
			keywords_max?: number;
			/** Exact number of referring domains */
			referring_domains?: number;
			/** Minimum number of referring domains */
			referring_domains_min?: number;
			/** Maximum number of referring domains */
			referring_domains_max?: number;
			/** Exact number of backlinks */
			backlinks?: number;
			/** Minimum number of backlinks */
			backlinks_min?: number;
			/** Maximum number of backlinks */
			backlinks_max?: number;
			/** Exact Serpstat Domain Rank (0-100) */
			sdr?: number;
			/** Minimum Serpstat Domain Rank */
			sdr_min?: number;
			/** Maximum Serpstat Domain Rank */
			sdr_max?: number;
		};
		/** Sort field name */
		sort?:
			| 'global_rank'
			| 'traffic'
			| 'visibility'
			| 'keywords'
			| 'referring_domains'
			| 'backlinks'
			| 'sdr';
		/** Sort order */
		order?: 'asc' | 'desc';
		/** Page number */
		page?: number;
		/** Number of results per page */
		size?: 20 | 50 | 100 | 200 | 500;
	};
	'domains.getRegionsCount': {
		/** Domain name */
		domain: string;
		/** Field for sorting */
		sort?: 'keywords_count' | 'db_name' | 'country_name_en' | 'google_domain';
		/** Sort order (asc — ascending, desc — descending) */
		order?: 'asc' | 'desc';
	};
	'domains.getRegionsTraffic': {
		/** Domain name */
		domain: string;
		/** Sort by data Default: `["traff"]` */
		sort?: 'traff' | 'region' | 'country_name_en' | 'google_domain';
		/** Sort order Default: `"desc"` */
		order?: 'asc' | 'desc';
	};
	'domains.listAdKeywords': {
		/** Domain name Example: `"nike.com"` */
		domain: string;
		se: SerpstatSeInput;
		/** Link to refine your search */
		url?: string;
		/** Array of keywords to search for */
		keywords?: Array<string>;
		/** List of keywords to exclude from the search */
		minusKeywords?: Array<string>;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** The exact position of the keyword in search results, e.g., 1. */
			position?: number;
			/** The minimum position of the keyword in search results. */
			position_from?: number;
			/** The maximum position of the keyword in search results. */
			position_to?: number;
			/** The exact number of queries, e.g., 5. */
			queries?: number;
			/** The minimum number of queries. */
			queries_from?: number;
			/** The maximum number of queries. */
			queries_to?: number;
			/** The volume of the keyword by the selected region, e.g., 1000. */
			region_queries_count?: number;
			/** The minimum volume of the keyword by the selected region. */
			region_queries_count_from?: number;
			/** The maximum volume of the keyword by the selected region. */
			region_queries_count_to?: number;
			/** The broad volume of the keyword across multiple regions, e.g., 1000. */
			region_queries_count_wide?: number;
			/** The minimum broad volume of the keyword. */
			region_queries_count_wide_from?: number;
			/** The maximum broad volume of the keyword. */
			region_queries_count_wide_to?: number;
			/** Cost value, e.g., 10. */
			cost?: number;
			/** The minimum cost value. */
			cost_from?: number;
			/** The maximum cost value. */
			cost_to?: number;
			/** The concurrency value, e.g., 7. */
			concurrency?: number;
			/** The minimum concurrency value. */
			concurrency_from?: number;
			/** The maximum concurrency value. */
			concurrency_to?: number;
			/** The difficulty level of the keyword, e.g., 3. */
			difficulty?: number;
			/** The minimum difficulty level of the keyword. */
			difficulty_from?: number;
			/** The maximum difficulty level of the keyword. */
			difficulty_to?: number;
			/** Excludes results from a specific URL, e.g., https://www.apple.com/airpods-2nd-generation/. */
			minus_url?: string;
			/** Filters results by a specific URL, e.g., https://www.apple.com/airpods/. */
			pm_url?: string;
			/** Filters by spelling correction. If true, results will include corrected spelling; if false, only exact spelling is used. */
			right_spelling?: boolean;
			/** Filters misspelled queries. If true, only misspelled keywords are included; if false, only correctly spelled keywords are shown. */
			misspelled?: boolean;
		};
		/** Order of sorting the results in the format: {field: order} Default: `{"cost": "asc"}` */
		sort?: {
			/** Sort by the number of words in the keyword. */
			keyword_length?: 'asc' | 'desc';
			/** Sort by search position. */
			position?: 'asc' | 'desc';
			/** Sort by result type. */
			type?: 'asc' | 'desc';
			/** Sort by cost. */
			cost?: 'asc' | 'desc';
			/** Sort by concurrency level. */
			concurrency?: 'asc' | 'desc';
			/** Sort by the number of found results. */
			found_results?: 'asc' | 'desc';
			/** Sort by the number of queries in the selected region. */
			region_queries_count?: 'asc' | 'desc';
			/** Sort by the number of queries across multiple regions. */
			region_queries_count_wide?: 'asc' | 'desc';
			/** Sort by content types. */
			types?: 'asc' | 'desc';
			/** Sort by keyword difficulty. */
			difficulty?: 'asc' | 'desc';
			/** Sort by geographic names. */
			geo_names?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listAdsCompetitors': {
		/** Domain name */
		domain: string;
		se: SerpstatSeInput;
		/** Order of sorting the results in the format: {field: order} Default: `{"relevance":"desc"}` */
		sort?: {
			/** Sort by the number of ads. */
			ads?: 'asc' | 'desc';
			/** Sort by the number of keywords. */
			keywords?: 'asc' | 'desc';
			/** Sort by the number of intersected keywords. */
			intersected?: 'asc' | 'desc';
			/** Sort by the number of missing keywords. */
			missing_keywords?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listCommonKeywords': {
		se: SerpstatSeInput;
		/** Array of domain names, minimum 2, maximum 3 */
		domains: Array<string>;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** Exact cost per click (in USD, exact match). */
			cost?: number;
			/** Minimum cost per click (in USD, exact match). */
			cost_from?: number;
			/** Maximum cost per click (in USD, exact match). */
			cost_to?: number;
			/** Exact competition level (1-100). */
			concurrency?: number;
			/** Minimum competition level (1-100). */
			concurrency_from?: number;
			/** Maximum competition level (1-100). */
			concurrency_to?: number;
			/** Exact keyword difficulty. */
			difficulty?: number;
			/** Minimum keyword difficulty. */
			difficulty_from?: number;
			/** Maximum keyword difficulty. */
			difficulty_to?: number;
			/** Exact search volume for the selected region. */
			region_queries_count?: number;
			/** Minimum search volume for the selected region. */
			region_queries_count_from?: number;
			/** Exact search volume in broad match. */
			region_queries_count_wide?: number;
			/** Maximum search volume for the selected region. */
			region_queries_count_to?: number;
			/** Minimum search volume in broad match. */
			region_queries_count_wide_from?: number;
			/** Maximum search volume in broad match. */
			region_queries_count_wide_to?: number;
			/** Exact number of words in a keyword. */
			keyword_length?: number;
			/** Minimum number of words in a keyword. */
			keyword_length_from?: number;
			/** Maximum number of words in a keyword. */
			keyword_length_to?: number;
			/** Exact traffic volume for the keyword. */
			traff?: number;
			/** Minimum traffic volume for the keyword. */
			traff_from?: number;
			/** Maximum traffic volume for the keyword. */
			traff_to?: number;
			/** Exact position in SERP for the keyword. */
			position?: number;
			/** Minimum osition in SERP for the keyword. */
			position_from?: number;
			/** Maximum position in SERP for the keyword. */
			position_to?: number;
			/** List of included keywords. */
			keywords?: Array<string>;
			/** List of excluded keywords. */
			minus_keywords?: Array<string>;
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listCompetitors': {
		/** Domain name */
		domain: string;
		se: SerpstatSeInput;
		/** Order of sorting the results in the format: {field: order} Default: `{"relevance":"desc"}` > **ATTENTION**: Only 1 sort field per request. This sorting will sort only data on current page. */
		sort?: {
			/** Sort by missing keywords (asc — ascending, desc — descending). */
			missing?: 'asc' | 'desc';
			/** Sort by keyword relevance. */
			relevance?: 'asc' | 'desc';
			/** Sort by site visibility. */
			visibility?: 'asc' | 'desc';
			/** Sort by all keywords. */
			all?: 'asc' | 'desc';
			/** Sort by common keywords. */
			common?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listKeywords': {
		/** Domain name */
		domain: string;
		se: SerpstatSeInput;
		withSubdomains?: SerpstatWithSubdomainsInput;
		/** Keyword intent. This parameter works for `g_ua` and `g_us` database only */
		withIntents?: boolean;
		/** Link to refine your search */
		url?: string;
		/** Array of keywords to search for */
		keywords?: Array<string>;
		/** List of keywords to exclude from the search */
		minusKeywords?: Array<string>;
		filters?: {
			/** Cost per click (in US $; exact match) */
			cost?: number;
			/** Cost per click (in US $; exact match) from */
			cost_from?: number;
			/** Cost per click (in US $; exact match) to */
			cost_to?: number;
			/** Keyword position (any whole number in the range of 1-100) */
			position?: number;
			/** Keyword position from (any whole number in the range of 1-100) */
			position_from?: number;
			/** Keyword position to (any whole number in the range of 1-100) */
			position_to?: number;
			/** Competition (how hard it is to promote a keyword to the top, from 1-100) */
			concurrency?: number;
			/** Competition (from, how hard it is to promote a keyword to the top, from 1-100) */
			concurrency_from?: number;
			/** Competition (to, how hard it is to promote a keyword to the top, from 1-100) */
			concurrency_to?: number;
			/** Number of words in the keyword */
			keyword_length?: number;
			/** The difficulty of the keyword */
			difficulty?: number;
			/** The difficulty of the keyword from */
			difficulty_from?: number;
			/** The difficulty of the keyword to */
			difficulty_to?: number;
			/** Traffic by the keyword */
			traff?: number;
			/** Volume of the keyword by the selected region */
			region_queries_count?: number;
			/** Volume of the keyword by the selected region from */
			region_queries_count_from?: number;
			/** Volume of the keyword by the selected region to */
			region_queries_count_to?: number;
			/** Volume of the keyword in broad match */
			region_queries_count_wide?: number;
			/** Volume of the keyword in broad match from */
			region_queries_count_wide_from?: number;
			/** Volume of the keyword in broad match to */
			region_queries_count_wide_to?: number;
			/** Exact website pages ranking for the keywords */
			url_contains?: string;
			/** Display or not display misspelled keywords */
			right_spelling?: boolean;
			keyword_contain?: SerpstatKeywordContainInput;
			keyword_not_contain?: SerpstatKeywordNotContainInput;
			keyword_contain_one_of?: SerpstatKeywordContainOneOfInput;
			keyword_not_contain_one_of?: SerpstatKeywordNotContainOneOfInput;
			keyword_contain_broad_match?: SerpstatKeywordContainBroadMatchInput;
			keyword_not_contain_broad_match?: SerpstatKeywordNotContainBroadMatchInput;
			keyword_contain_one_of_broad_match?: SerpstatKeywordContainOneOfBroadMatchInput;
			keyword_not_contain_one_of_broad_match?: SerpstatKeywordNotContainOneOfBroadMatchInput;
			intents_contain?: SerpstatIntentsContainInput;
			intents_not_contain?: SerpstatIntentsNotContainInput;
			types_contain?: SerpstatTypesContainInput;
			types_not_contain?: SerpstatTypesNotContainInput;
		};
		/** Order of sorting the results in the format: {field: order} Default: `{"position": "asc", "region_queries_count": "desc"}` */
		sort?: {
			/** Sort by keyword search volume, where 'asc' means ascending and 'desc' means descending. */
			region_queries_count?: 'asc' | 'desc';
			/** Sort by the keyword cost per click (CPC), with 'asc' for ascending and 'desc' for descending. */
			cost?: 'asc' | 'desc';
			/** Sort by the length of the keyword (number of words), with 'asc' for ascending and 'desc' for descending. */
			keyword_length?: 'asc' | 'desc';
			/** Sort by concurrency, indicating the availability or competition for the keyword, with 'asc' for ascending and 'desc' for descending. */
			concurrency?: 'asc' | 'desc';
			/** Sort by the toponyms (geographic locations) related to the keyword, with 'asc' for ascending and 'desc' for descending. */
			geo_names?: 'asc' | 'desc';
			/** Sort by the traffic associated with the keyword, with 'asc' for ascending and 'desc' for descending. */
			traff?: 'asc' | 'desc';
			/** Sort by the keyword volume in broad match, where 'asc' means ascending and 'desc' means descending. */
			region_queries_count_wide?: 'asc' | 'desc';
			/** Sort by keyword dynamic, indicating how often the keyword changes, with 'asc' for ascending and 'desc' for descending. */
			dynamic?: 'asc' | 'desc';
			/** Sort by the position of the keyword, with 'asc' for ascending and 'desc' for descending. */
			position?: 'asc' | 'desc';
			/** Sort by the number of results found for the keyword, with 'asc' for ascending and 'desc' for descending. */
			found_results?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listKeywordsByLanguage': {
		/** Domain name */
		domain: string;
		/** Search engine database. Allowed values for this method: `g_ua`, `g_us`, `g_ca`, `g_fr`, `g_uk`, `g_de`, `g_es`, `g_dk`, `g_se`, `g_ch` */
		se:
			| 'g_ua'
			| 'g_us'
			| 'g_ca'
			| 'g_fr'
			| 'g_uk'
			| 'g_de'
			| 'g_es'
			| 'g_dk'
			| 'g_se'
			| 'g_ch'
			| 'g_pt'
			| 'g_be'
			| 'g_br';
		withSubdomains?: SerpstatWithSubdomainsInput;
		/** Link to refine your search */
		url?: string;
		/** Array of keywords to search for */
		keywords?: Array<string>;
		/** List of keywords to exclude from the search */
		minusKeywords?: Array<string>;
		filters?: {
			/** Filter results by keyword language. Accepts an array of ISO 639-1 language codes (e.g. `["uk", "en", "fr", "de"]`). Returns only keywords detected in the specified languages. */
			languages?: Array<string>;
			/** Cost per click (in US $; exact match) */
			cost?: number;
			/** Cost per click (in US $; exact match) from */
			cost_from?: number;
			/** Cost per click (in US $; exact match) to */
			cost_to?: number;
			/** Keyword position (any whole number in the range of 1-100) */
			position?: number;
			/** Keyword position from (any whole number in the range of 1-100) */
			position_from?: number;
			/** Keyword position to (any whole number in the range of 1-100) */
			position_to?: number;
			/** Competition (how hard it is to promote a keyword to the top, from 1-100) */
			concurrency?: number;
			/** Competition (from, how hard it is to promote a keyword to the top, from 1-100) */
			concurrency_from?: number;
			/** Competition (to, how hard it is to promote a keyword to the top, from 1-100) */
			concurrency_to?: number;
			/** Number of words in the keyword */
			keyword_length?: number;
			/** The difficulty of the keyword */
			difficulty?: number;
			/** The difficulty of the keyword from */
			difficulty_from?: number;
			/** The difficulty of the keyword to */
			difficulty_to?: number;
			/** Traffic by the keyword */
			traff?: number;
			/** Volume of the keyword by the selected region */
			region_queries_count?: number;
			/** Volume of the keyword by the selected region from */
			region_queries_count_from?: number;
			/** Volume of the keyword by the selected region to */
			region_queries_count_to?: number;
			/** Volume of the keyword in broad match */
			region_queries_count_wide?: number;
			/** Volume of the keyword in broad match from */
			region_queries_count_wide_from?: number;
			/** Volume of the keyword in broad match to */
			region_queries_count_wide_to?: number;
			/** Exact website pages ranking for the keywords */
			url_contains?: string;
			/** Display or not display misspelled keywords */
			right_spelling?: boolean;
			keyword_contain?: SerpstatKeywordContainInput;
			keyword_not_contain?: SerpstatKeywordNotContainInput;
			keyword_contain_one_of?: SerpstatKeywordContainOneOfInput;
			keyword_not_contain_one_of?: SerpstatKeywordNotContainOneOfInput;
			keyword_contain_broad_match?: SerpstatKeywordContainBroadMatchInput;
			keyword_not_contain_broad_match?: SerpstatKeywordNotContainBroadMatchInput;
			keyword_contain_one_of_broad_match?: SerpstatKeywordContainOneOfBroadMatchInput;
			keyword_not_contain_one_of_broad_match?: SerpstatKeywordNotContainOneOfBroadMatchInput;
			types_contain?: SerpstatTypesContainInput;
			types_not_contain?: SerpstatTypesNotContainInput;
		};
		/** Order of sorting the results in the format: {field: order} Default: `{"position": "asc", "region_queries_count": "desc"}` */
		sort?: {
			/** Sort by keyword search volume */
			region_queries_count?: 'asc' | 'desc';
			/** Sort by the keyword cost per click (CPC) */
			cost?: 'asc' | 'desc';
			/** Sort by the length of the keyword (number of words) */
			keyword_length?: 'asc' | 'desc';
			/** Sort by concurrency */
			concurrency?: 'asc' | 'desc';
			/** Sort by the traffic associated with the keyword */
			traff?: 'asc' | 'desc';
			/** Sort by keyword dynamic */
			dynamic?: 'asc' | 'desc';
			/** Sort by the position of the keyword */
			position?: 'asc' | 'desc';
			/** Sort by the number of results found for the keyword */
			found_results?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listTopUrls': {
		/** Domain name */
		domain: string;
		se: SerpstatSeInput;
		/** Filters for search. Fields are combined using the **AND** logic. */
		filters?: {
			/** Exact traffic value filter. */
			traffic?: number;
			/** Minimum traffic value filter. */
			traffic_from?: number;
			/** Maximum traffic value filter. */
			traffic_to?: number;
			/** Exact number of organic keywords filter. */
			keywords?: number;
			/** Minimum number of keywords filter. */
			keywords_from?: number;
			/** Maximum number of keywords filter. */
			keywords_to?: number;
			/** Filters results by URLs that start with the given prefix. */
			url_prefix?: string;
			/** Filters results by URLs that contain the given substring. */
			url_contain?: string;
			/** Filters results by URLs that do not contain the given substring. */
			url_not_contain?: string;
			/** Filters results to show only exact matching URLs. */
			url?: string;
			/** Excludes results that match the given URL. */
			minus_url?: string;
			/** Filters results by URLs that partially match the given pattern. */
			pm_url?: string;
		};
		/** Order of sorting the results in the format: {field: order} Default: `{"traffic":"desc"}` > **ATTENTION**: Only 1 sort field per request. This sorting will sort only data on current page. */
		sort?: {
			/** Sort by estimated organic traffic (asc — ascending, desc — descending). */
			traffic?: 'asc' | 'desc';
			/** Sort by the number of organic keywords. */
			keywords?: 'asc' | 'desc';
		};
		/** Page number */
		page?: number;
		/** Number of results per page */
		size?: number;
	};
	'domains.listUniqueKeywords': {
		se: SerpstatSeInput;
		/** Array of domains (min 1, max 2) Example: ` ["nike.com", "adidas.com"]` */
		domains: Array<string>;
		/** Domain with keywords which must not intersect domains parameters. */
		minusDomain: string;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** List of included keywords. */
			keywords?: Array<string>;
			/** List of excluded keywords. */
			minus_keywords?: Array<string>;
			/** Exact number of keyword searches per month. */
			queries?: number;
			/** Minimum number of keyword searches per month. */
			queries_from?: number;
			/** Maximum number of keyword searches per month. */
			queries_to?: number;
			/** Exact cost per click (in USD, exact match). */
			cost?: number;
			/** Minimum cost per click (in USD, exact match). */
			cost_from?: number;
			/** Maximum cost per click (in USD, exact match). */
			cost_to?: number;
			/** Exact competition level (1-100). */
			concurrency?: number;
			/** Minimum competition level (1-100). */
			concurrency_from?: number;
			/** Maximum competition level (1-100). */
			concurrency_to?: number;
			/** Exact keyword difficulty. */
			difficulty?: number;
			/** Minimum keyword difficulty. */
			difficulty_from?: number;
			/** Maximum keyword difficulty. */
			difficulty_to?: number;
			/** Exact search volume for the selected region. */
			region_queries_count?: number;
			/** Minimum search volume for the selected region. */
			region_queries_count_from?: number;
			/** Maximum search volume for the selected region. */
			region_queries_count_to?: number;
			/** Exact search volume in broad match. */
			region_queries_count_wide?: number;
			/** Minimum search volume in broad match. */
			region_queries_count_wide_from?: number;
			/** Maximum search volume in broad match. */
			region_queries_count_wide_to?: number;
			/** Exact number of words in a keyword. */
			keyword_length?: number;
			/** Minimum number of words in a keyword. */
			keyword_length_from?: number;
			/** Maximum number of words in a keyword. */
			keyword_length_to?: number;
			/** Exact traffic volume for the keyword. */
			traff?: number;
			/** Minimum traffic volume for the keyword. */
			traff_from?: number;
			/** Maximum traffic volume for the keyword. */
			traff_to?: number;
			/** Exact keyword position in the SERP. */
			position?: number;
			/** Minimum keyword position in the SERP. */
			position_from?: number;
			/** Maximum keyword position in the SERP. */
			position_to?: number;
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'domains.listUrls': {
		/** Domain name */
		domain: string;
		se: SerpstatSeInput;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** Filters results to URLs that start with the given prefix. */
			url_prefix?: string;
			/** Filters results to URLs that contain the specified substring. */
			url_contain?: string;
			/** Excludes results with URLs that contain the specified substring. */
			url_not_contain?: string;
		};
		/** Order of sorting the results in the format: {field: order} Default: `{"keywords":"desc"}` */
		sort?: {
			/** Sort by the number of keywords */
			keywords?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.exportPhrase': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** The difficulty level of the keyword, e.g., 3. */
			difficulty?: number;
			/** The minimum difficulty level of the keyword. */
			difficulty_from?: number;
			/** The maximum difficulty level of the keyword. */
			difficulty_to?: number;
			/** Cost per click (CPC) in US dollars (exact match), e.g., 30. */
			cpc?: number;
			/** The minimum cost per click. */
			cpc_from?: number;
			/** The maximum cost per click. */
			cpc_to?: number;
			/** The volume of the keyword by the selected region, e.g., 1000. */
			region_queries_count?: number;
			/** The minimum volume of the keyword by the selected region. */
			region_queries_count_from?: number;
			/** The maximum volume of the keyword by the selected region. */
			region_queries_count_to?: number;
			/** The number of words in the keyword, e.g., 3. */
			keyword_length?: number;
			/** The minimum number of words in the keyword. */
			keyword_length_from?: number;
			/** The maximum number of words in the keyword. */
			keyword_length_to?: number;
		};
		/** Order of sorting the results in the format: `field: order` - **field** — field to sort by (any field in response) - **order** — sort direction (`asc` — ascending, `desc` — descending) Example `{"region_queries_count": "desc"}` */
		sort?: Record<string, SerpstatJsonValue>;
		/** Page number in response */
		page?: number;
		/** Page number in response */
		size?: number;
	};
	'keywords.exportSuggestions': {
		se: SerpstatSeInput;
		/** Keyword to search for */
		keyword: string;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** The difficulty of the keyword, e.g., 2. */
			difficulty?: number;
			/** The minimum difficulty of the keyword. */
			difficulty_from?: number;
			/** The maximum difficulty of the keyword. */
			difficulty_to?: number;
			/** Cost per click (CPC) in US dollars (exact match), e.g., 0.17. */
			cpc?: number;
			/** The minimum cost per click. */
			cpc_from?: number;
			/** The maximum cost per click. */
			cpc_to?: number;
			/** The volume of the keyword by the selected region, e.g., 1000. */
			region_queries_count?: number;
			/** The minimum volume of the keyword by the selected region. */
			region_queries_count_from?: number;
			/** The maximum volume of the keyword by the selected region. */
			region_queries_count_to?: number;
			/** Filters results by keyword, e.g., 'apple 10'. */
			keyword?: string;
			/** The number of words in the keyword, e.g., 3. */
			keyword_length?: number;
			/** The minimum number of words in the keyword. */
			keyword_length_from?: number;
			/** The maximum number of words in the keyword. */
			keyword_length_to?: number;
			/** List of questions, see [question words](https://api-docs.serpstat.com/docs/serpstat-public-api/u6fdz4prsbezn-question-words). They are unique for certain search engine. */
			questions?: Array<string>;
		};
		/** With/without question keywords in report */
		withQuestions?: boolean;
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.getFullTop': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Order of sorting the results in the format: `field: order` - **field** — field to sort by (any field in *top* section of response) - **order** — sort direction (`asc` — ascending, `desc` — descending) Example `{"region_queries_count": "desc"}` */
		sort?: Record<string, SerpstatJsonValue>;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.getInfo': {
		/** Array with keywords to search for */
		keywords: Array<string>;
		se: SerpstatSeInput;
		/** Keyword intent This parameter works for g_ua and g_us database only */
		withIntents?: boolean;
		/** Order of sorting the results in the format: `field: order` - **field** — field to sort by (any numeric fields, except `suggestions_count` and `keywords_count` in *data* section of response) - **order** — sort direction (`asc` — ascending, `desc` — descending) Example `{"region_queries_count":… */
		sort?: Record<string, SerpstatJsonValue>;
		/** When set to true, includes keywords for which no data was found in the response within the `not_found` array. Default is false to maintain backward compatibility. */
		includeMissingKeys?: boolean;
		/** Filters for search. Fields are combined using the AND logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria. */
		filters?: {
			/** Exact cost value. */
			cost?: number;
			/** Maximum cost value. */
			cost_to?: number;
			/** Minimum cost value. */
			cost_from?: number;
			/** Exact concurrency value. */
			concurrency?: number;
			/** Maximum concurrency value. */
			concurrency_to?: number;
			/** Minimum concurrency value. */
			concurrency_from?: number;
			/** Exact number of found results. */
			found_results?: number;
			/** Maximum number of found results. */
			found_results_to?: number;
			/** Minimum number of found results. */
			found_results_from?: number;
			/** Exact count of region queries. */
			region_queries_count?: number;
			/** Maximum count of region queries. */
			region_queries_count_to?: number;
			/** Minimum count of region queries. */
			region_queries_count_from?: number;
			/** Exact count of wide region queries. */
			region_queries_count_wide?: number;
			/** Maximum count of wide region queries. */
			region_queries_count_wide_to?: number;
			/** Minimum count of wide region queries. */
			region_queries_count_wide_from?: number;
			intents_contain?: SerpstatIntentsContainInput;
			intents_not_contain?: SerpstatIntentsNotContainInput;
		};
	};
	'keywords.getTop': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria Default: `{"top_size": 100}` */
		filters?: {
			/** The number of results to retrieve from the top search results, e.g., 100. */
			top_size?: number;
			/** The exact position of the keyword in search results, e.g., 1. */
			position?: number;
			/** The minimum position of the keyword in search results. */
			position_from?: number;
			/** The maximum position of the keyword in search results. */
			position_to?: number;
			/** Filters by a specific URL, e.g., https://www.apple.com/iphone/. */
			url?: string;
			/** Filters by an exact match of the specified URL. Synonym of `url`. */
			exact_url?: string;
			/** Filters by domain name, e.g., www.apple.com. */
			domain?: string;
			/** Excludes results from the specified domain, e.g., www.blackberry.com. */
			minus_domain?: string;
			/** Filters by subdomain, e.g., developer.apple.com. */
			subdomain?: string;
		};
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.getTrends': {
		/** List of keywords to get trends for. Maximum 100 items. */
		keywords: Array<string>;
		se: SerpstatSeInput;
		/** Number of months of historical data to return. Maximum 48. */
		months?: number;
	};
	'keywords.list': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** List of keywords to exclude from the search */
		minusKeywords?: Array<string>;
		/** Keyword intent Intent parameter works for `g_au` and `g_us` database only */
		withIntents?: boolean;
		/** Order of sorting the results in the format: `field: order` - **field** — field to sort by (any numeric fields in *data* section of response) - **order** — sort direction (`asc` — ascending, `desc` — descending) Example `{"region_queries_count": "desc"}` */
		sort?: Record<string, SerpstatJsonValue>;
		/** Filters for search. Fields are combined using the AND logic. Numeric range fields (_from and _to) allow specifying minimum and maximum values. List fields (_contain and _not_contain) specify inclusion or exclusion criteria */
		filters?: {
			/** Price per click in US$ */
			cost?: number;
			/** Price per click to */
			cost_to?: number;
			/** Price per click from */
			cost_from?: number;
			/** Keyword volume by the selected region */
			region_queries_count?: number;
			/** Volume to */
			region_queries_count_to?: number;
			/** Volume from */
			region_queries_count_from?: number;
			/** Number of words in the keyword */
			keyword_length?: number;
			/** Number of words from */
			keyword_length_from?: number;
			/** Number of words to */
			keyword_length_to?: number;
			/** Difficulty of the keyword */
			difficulty?: number;
			/** Difficulty from */
			difficulty_from?: number;
			/** Difficulty to */
			difficulty_to?: number;
			/** Concurrency */
			concurrency?: number;
			/** Competition to */
			concurrency_to?: number;
			/** Competition from */
			concurrency_from?: number;
			/** True if contains all; false if does not contain all */
			right_spelling?: boolean;
			keyword_contain?: SerpstatKeywordContainInput;
			keyword_not_contain?: SerpstatKeywordNotContainInput;
			keyword_contain_one_of?: SerpstatKeywordContainOneOfInput;
			keyword_not_contain_one_of?: SerpstatKeywordNotContainOneOfInput;
			keyword_contain_broad_match?: SerpstatKeywordContainBroadMatchInput;
			keyword_not_contain_broad_match?: SerpstatKeywordNotContainBroadMatchInput;
			keyword_contain_one_of_broad_match?: SerpstatKeywordContainOneOfBroadMatchInput;
			keyword_not_contain_one_of_broad_match?: SerpstatKeywordNotContainOneOfBroadMatchInput;
			/** Specify keyword language. Language filtration works only for `g_ua` database */
			lang?:
				| 'uk'
				| 'ru'
				| 'en'
				| 'bg'
				| 'pl'
				| 'de'
				| 'es'
				| 'it'
				| 'fr'
				| 'ro'
				| 'be'
				| 'hu'
				| 'ka'
				| 'el'
				| 'other';
			intents_contain?: SerpstatIntentsContainInput;
			intents_not_contain?: SerpstatIntentsNotContainInput;
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.listAdKeywords': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Domain names list Example: `["apple.com","verizon.com"]` */
		domains: Array<string>;
		/** List of keywords to exclude from the search */
		minusKeywords?: Array<string>;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filter?: {
			/** Filters by spelling. If true, spelling check is enabled; if false, spelling check is disabled. */
			right_spelling?: boolean;
			/** Filters URL addresses by excluding the specified domain, e.g., www.domain.com. */
			minus_domain?: Array<string>;
			/** Filters by subdomain, e.g., blog.domain.com. */
			subdomain?: Array<string>;
			/** Filters by exact URL, e.g., https://www.apple.com/airpods/. */
			url?: string;
			/** TList of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<string>;
			/** The total length of the keyword. */
			keyword_length?: number;
			/** The minimum length of the keyword. */
			keyword_length_from?: number;
			/** The maximum length of the keyword. */
			keyword_length_to?: number;
			/** The number of queries for the region, e.g., 1000. */
			region_queries_count?: number;
			/** The minimum number of queries for the region. */
			region_queries_count_from?: number;
			/** The maximum number of queries for the region. */
			region_queries_count_to?: number;
			/** The number of queries for a wide region, e.g., 1000. */
			region_queries_count_wide?: number;
			/** The minimum number of queries for a wide region. */
			region_queries_count_wide_from?: number;
			/** The maximum number of queries for a wide region. */
			region_queries_count_wide_to?: number;
			/** The position of the item, e.g., 1. */
			position?: number;
			/** The minimum position of the item. */
			position_from?: number;
			/** The maximum position of the item. */
			position_to?: number;
			/** The cost, e.g., 10. */
			cost?: number;
			/** The minimum cost. */
			cost_from?: number;
			/** The maximum cost. */
			cost_to?: number;
			/** The number of concurrent requests, e.g., 7. */
			concurrency?: number;
			/** The minimum number of concurrent requests. */
			concurrency_from?: number;
			/** The maximum number of concurrent requests. */
			concurrency_to?: number;
			/** The difficulty level, e.g., 3. */
			difficulty?: number;
			/** The minimum difficulty level. */
			difficulty_from?: number;
			/** The maximum difficulty level. */
			difficulty_to?: number;
		};
		/** Order of sorting the results in the format: `field: order` - **field** — field to sort by (any field in *data* section of response) - **order** — sort direction (`asc` — ascending, `desc` — descending) Example `{"region_queries_count": "desc"}` */
		sort?: Record<string, SerpstatJsonValue>;
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.listAdsCompetitors': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Order of sorting the results in the format: `field: order` - **field** — field to sort by (any field in *domain detailed information* section of response) - **order** — sort direction (`asc` — ascending, `desc` — descending) Example `{"region_queries_count": "desc"}` */
		sort?: Record<string, SerpstatJsonValue>;
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.listCompetitors': {
		/** Keyword to search for */
		keyword: string;
		/** Search engine short name. Example: `"search_engine": "g_us"`. Refer to full list of [search engines](https://api-docs.serpstat.com/docs/serpstat-public-api/ba97ni814ao9p-search-engine-short-names) */
		search_engine: SerpstatSeInput;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. */
		filters?: {
			/** List of domains to filter, e.g., www.apple.com */
			domain?: Array<string>;
			/** List of domains to exclude from the results */
			minus_domain?: Array<string>;
			/** Minimum visibility value */
			visible_from?: number;
			/** Maximum visibility value */
			visible_to?: number;
			/** Minimum traffic value */
			traff_from?: number;
			/** Maximum traffic value */
			traff_to?: number;
			/** Minimum relevance value */
			relevance_from?: number;
			/** Maximum relevance value */
			relevance_to?: number;
			/** Minimum value for our relevance */
			our_relevance_from?: number;
			/** Maximum value for our relevance */
			our_relevance_to?: number;
		};
		/** Field to sort by */
		sort?: 'visible' | 'keywords' | 'traff' | 'relevance' | 'our_relevance';
		/** Sort direction */
		order?: 'asc' | 'desc';
		/** Page number */
		page?: number;
		/** Number of results per page */
		size?: number;
	};
	'keywords.listRelated': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Keyword intent This parameter works for `g_ua` and `g_us` database only */
		withIntents?: boolean;
		/** Filters for search. Fields are combined using the **AND** logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** Cost per click (in US $; exact match) */
			cost?: number;
			/** Cost per click (in US $; exact match) from */
			cost_from?: number;
			/** Cost per click (in US $; exact match) to */
			cost_to?: number;
			/** Competition (how hard it is to promote a keyword to the top from 1-100) */
			concurrency?: number;
			/** Competition from (how hard it is to promote a keyword to the top from 1-100) */
			concurrency_from?: number;
			/** Competition to (how hard it is to promote a keyword to the top from 1-100) */
			concurrency_to?: number;
			/** Number of words in the keyword */
			keyword_length?: number;
			/** Number of words in the keyword from */
			keyword_length_from?: number;
			/** Number of words in the keyword to */
			keyword_length_to?: number;
			/** The difficulty of the keyword */
			difficulty?: number;
			/** The difficulty of the keyword from */
			difficulty_from?: number;
			/** The difficulty of the keyword to */
			difficulty_to?: number;
			/** Volume of the keyword by the selected region */
			region_queries_count?: number;
			/** Volume of the keyword by the selected region from */
			region_queries_count_from?: number;
			/** Volume of the keyword by the selected region to */
			region_queries_count_to?: number;
			/** Display or not to display misspelled keywords (true or false) */
			right_spelling?: boolean;
			keyword_contain?: SerpstatKeywordContainInput;
			keyword_not_contain?: SerpstatKeywordNotContainInput;
			keyword_contain_one_of?: SerpstatKeywordContainOneOfInput;
			keyword_not_contain_one_of?: SerpstatKeywordNotContainOneOfInput;
			keyword_contain_broad_match?: SerpstatKeywordContainBroadMatchInput;
			keyword_not_contain_broad_match?: SerpstatKeywordNotContainBroadMatchInput;
			keyword_contain_one_of_broad_match?: SerpstatKeywordContainOneOfBroadMatchInput;
			keyword_not_contain_one_of_broad_match?: SerpstatKeywordNotContainOneOfBroadMatchInput;
			/** Connection strength */
			weight?: 'weight_from' | 'weight_to';
			/** Array of toponyms, if the toponym is present in the keyword */
			geo_names?: 'contain' | 'not_contain';
			/** The type of special elements in the output */
			types?: Array<string>;
			intents_contain?: SerpstatIntentsContainInput;
			intents_not_contain?: SerpstatIntentsNotContainInput;
		};
		/** field — field to sort by order — sort direction (asc — ascending, desc — descending) Example `{"region_queries_count": "desc"}` */
		sort?: Record<string, SerpstatJsonValue>;
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.listSuggestions': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Filter conditions */
		filters?: {
			/** List of keywords to exclude from the search */
			minus_keywords?: Array<string>;
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'keywords.listTopUrls': {
		/** Keyword to search for */
		keyword: string;
		se: SerpstatSeInput;
		/** Sorting by parameters(Any field in *urls* section of response) */
		sort?: string;
		/** Sorting order */
		order?: 'asc' | 'desc';
		/** Page number */
		page?: number;
		/** Number of results per page */
		page_size?: number;
	};
	'serp.getRealtime': {
		/** Keyword to search for */
		keyword: string;
		/** ISO country code (e.g. au, us, de). Determines search geolocation. */
		country: string;
		/** Search language ISO code (e.g. en, uk, de) */
		lang: string;
		/** Device type */
		device_type: 'desktop' | 'mobile';
		/** SERP type. ai_overview costs 2x the base rate. */
		serp_type: 'organic' | 'paid' | 'ai_overview';
		/** Number of SERP pages to collect (page 1 onwards). Multiplies the cost. Values <= 0 are normalized to 1. */
		pages: number;
		/** Search engine. Default: google */
		search_engine?: 'google';
	};
	'urls.getTrafficSummary': {
		se: SerpstatSeInput;
		/** The domain for which to retrieve traffic and keyword data */
		domain: string;
		/** Searched part of URL */
		urlContains: string;
		/** Output data value. Both options enable by default, choose one to spend less credits. */
		output_data?: 'traffic' | 'keywords';
	};
	'urls.listCompetitors': {
		se: SerpstatSeInput;
		/** URL for finding competing URLs */
		url: string;
		/** Order of sorting the results */
		sort?: {
			/** Number of keywords in the top 10 for which pages intersect */
			cnt?: 'asc' | 'desc';
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'urls.listKeywords': {
		se: SerpstatSeInput;
		/** Analyzed page URL */
		url: string;
		/** Keyword intent *This parameter works for `g_ua` and `g_us` database only* */
		withIntents?: boolean;
		/** Order of sorting the results */
		sort?: {
			/** Sort the results by domain name */
			domain?: 'asc' | 'desc';
			/** Sort the results by subdomain */
			subdomain?: 'asc' | 'desc';
			/** Sort the results by keyword length (number of words) */
			keyword_length?: 'asc' | 'desc';
			/** Sort the results by URL */
			url?: 'asc' | 'desc';
			/** Sort the results by position */
			position?: 'asc' | 'desc';
			/** Sort the results by number of search results found */
			found_results?: 'asc' | 'desc';
			/** Sort the results by cost per click (in USD) */
			cost?: 'asc' | 'desc';
			/** Sort the results by PPC competition level */
			concurrency?: 'asc' | 'desc';
			/** Sort the results by search volume in the selected region */
			region_queries_count?: 'asc' | 'desc';
			/** Sort the results by search volume in broad match */
			region_queries_count_wide?: 'asc' | 'desc';
			/** Sort the results by approximate traffic (estimated visits from organic search) */
			traff?: 'asc' | 'desc';
			/** Sort the results by keyword difficulty (competition level to rank in top-10) */
			difficulty?: 'asc' | 'desc';
			/** Sort the results by position dynamic (change in ranking) */
			dynamic?: 'asc' | 'desc';
		};
		/** Filters for search. Fields are combined using the "AND" logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** Cost per click (in US $; exact match) */
			cost?: number;
			/** Cost per click (in US $; exact match) from */
			cost_from?: number;
			/** Cost per click (in US $; exact match) to */
			cost_to?: number;
			/** URL's position in Google's top-100 results for this keyword */
			position?: number;
			/** Keyword position from */
			position_from?: number;
			/** Keyword position to */
			position_to?: number;
			/** PPC Competition. Max 100. Shows difficulty for this keyword. */
			concurrency?: number;
			/** PPC Competition from */
			concurrency_from?: number;
			/** PPC Competition to */
			concurrency_to?: number;
			/** Number of words in the keyword */
			keyword_length?: number;
			/** Keyword difficulty score from 0 to 100 */
			difficulty?: number;
			/** Keyword difficulty from */
			difficulty_from?: number;
			/** Keyword difficulty to */
			difficulty_to?: number;
			/** Approximate traffic by keyword */
			traff?: number;
			/** Volume of the keyword by the selected region */
			region_queries_count?: number;
			/** Volume of the keyword by the selected region from */
			region_queries_count_from?: number;
			/** Volume of the keyword by the selected region to */
			region_queries_count_to?: number;
			/** Volume of the keyword in broad match */
			region_queries_count_wide?: number;
			/** Volume of the keyword in broad match from */
			region_queries_count_wide_from?: number;
			/** Volume of the keyword in broad match to */
			region_queries_count_wide_to?: number;
			/** The exact website pages ranking for the keywords */
			url_contains?: string;
			/** Display or not to display misspelled keywords */
			right_spelling?: boolean;
			keyword_contain?: SerpstatKeywordContainInput;
			keyword_not_contain?: SerpstatKeywordNotContainInput;
			keyword_contain_one_of?: SerpstatKeywordContainOneOfInput;
			keyword_not_contain_one_of?: SerpstatKeywordNotContainOneOfInput;
			keyword_contain_broad_match?: SerpstatKeywordContainBroadMatchInput;
			keyword_not_contain_broad_match?: SerpstatKeywordNotContainBroadMatchInput;
			keyword_contain_one_of_broad_match?: SerpstatKeywordContainOneOfBroadMatchInput;
			keyword_not_contain_one_of_broad_match?: SerpstatKeywordNotContainOneOfBroadMatchInput;
			intents_contain?: SerpstatIntentsContainInput;
			intents_not_contain?: SerpstatIntentsNotContainInput;
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'urls.listMissingKeywords': {
		/** Analyzed URL */
		url: string;
		se: SerpstatSeInput;
		/** Order of sorting the results */
		sort?: {
			/** Sort results by the number of URLs in the top 20 results */
			weight?: 'asc' | 'desc';
		};
		/** Filters for search. Fields are combined using the "AND" logic. Numeric range fields (`_from` and `_to`) allow specifying minimum and maximum values. List fields (`_contain` and `_not_contain`) specify inclusion or exclusion criteria */
		filters?: {
			/** Keyword volume by the selected region (any number value) */
			region_queries_count?: number;
			/** Volume to (any number value) */
			region_queries_count_to?: number;
			/** Volume from (any number value) */
			region_queries_count_from?: number;
			/** Keyword volume in broad match (any numeric value) */
			region_queries_count_wide?: number;
			/** Volume to (any numeric value) */
			region_queries_count_wide_to?: number;
			/** Volume from (any numeric value) */
			region_queries_count_wide_from?: number;
			/** Price per click (in US $) */
			cost?: number;
			/** Price per click to */
			cost_to?: number;
			/** Price per click from */
			cost_from?: number;
			/** Any text value */
			keyword?: string;
			/** Excluding keywords */
			minus_keywords?: Array<string>;
			/** Concurrency (any number value) */
			concurrency?: number;
			/** Competition to (any number value) */
			concurrency_to?: number;
			/** Competition from (any number value) */
			concurrency_from?: number;
			/** Connection strength (any number value) */
			weight?: number;
			/** Connection strength to (any number value) */
			weight_to?: number;
			/** Connection strength from (any number value) */
			weight_from?: number;
			/** Filter by spelling: true - contains all, false - does not contain all */
			right_spelling?: boolean;
		};
		/** Page number in response */
		page?: number;
		/** Number of results per page in response */
		size?: number;
	};
	'volumeChecker.addTask': {
		/** Keywords to get metrics (max 50000) */
		keywords: Array<string>;
		regionId: SerpstatRegionIdInput;
		typeId?: SerpstatTypeDeviceIdInput;
		seId?: SerpstatSeIdInput;
	};
	'volumeChecker.getTaskResult': {
		taskId: SerpstatTaskIdInput;
		/** Page number */
		page?: number;
		/** Number of results per a page */
		pageSize?: number;
	};
	'volumeChecker.getTaskStatus': {
		taskId: SerpstatTaskIdInput;
	};
};

export type SerpstatOperationOutputs = {
	'aiOverviews.getSummary': {
		/** Number of keywords where the brand is mentioned in AIO with a link to the domain */
		brand_with_domain?: SerpstatJsonValue | null;
		/** Number of keywords where the brand is mentioned in AIO without a link to the domain */
		brand_without_domain?: SerpstatJsonValue | null;
		/** Number of keywords where the domain is present in AIO but the brand is not mentioned in the text */
		domain_without_brand?: SerpstatJsonValue | null;
		/** Sum of all three types (brand_with_domain + brand_without_domain + domain_without_brand) */
		total?: SerpstatJsonValue | null;
		/** Number of credits spent for this request */
		spent_limits?: SerpstatJsonValue | null;
		/** Remaining credits on the account */
		left_lines?: SerpstatJsonValue | null;
	};
	'aiOverviews.listBrandOpportunities': {
		/** Total number of matching keywords */
		total?: SerpstatJsonValue | null;
		/** Array of keyword AIO entries */
		data?: Array<{
			/** Keyword */
			keyword?: SerpstatJsonValue | null;
			/** Domains mentioned in this AIO block */
			domains?: Array<SerpstatJsonValue> | null;
			/** Subdomains mentioned in this AIO block */
			subdomains?: Array<SerpstatJsonValue> | null;
			/** Brand presence type in AIO */
			type?: SerpstatJsonValue | null;
			/** AIO block text, max 5000 characters */
			text?: SerpstatJsonValue | null;
			/** Date of the latest AIO snapshot for this keyword, format `YYYY-MM-DD` */
			checked_at?: SerpstatJsonValue | null;
		}> | null;
	};
	'backlinks.getChangesHistory': {
		data?: Array<{
			/** Update date in format `YYYY-MM-DD` */
			date?: SerpstatJsonValue | null;
			/** Number of lost backlinks */
			lost_links?: SerpstatJsonValue | null;
			/** Number of new backlinks */
			new_links?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Not used in this procedure */
			total?: SerpstatJsonValue | null;
			/** Not used in this procedure */
			sort?: SerpstatJsonValue | null;
			/** Not used in this proce */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.getIntersectionSummary': {
		data?: Array<{
			/** Number of referring domains */
			referring_domains_count?: SerpstatJsonValue | null;
			/** The analyzed domain */
			domains?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for the request */
			total?: SerpstatJsonValue | null;
			/** Not used in this procedure */
			sort?: SerpstatJsonValue | null;
			/** Not used in this procedure */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.getRankDistribution': {
		data?: Array<{
			/** Serpstat Domain Rank (SDR) range */
			sdr_range?: SerpstatJsonValue | null;
			/** Number of domains which range includes */
			domains?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Not used in this procedure */
			sort?: SerpstatJsonValue | null;
			/** Not used in this procedure */
			order?: SerpstatJsonValue | null;
			/** Left credits of API lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.getSummary': {
		data?: {
			/** Serpstat Domain Rank (SDR) — an indicator of domain authority */
			sersptat_domain_rank?: SerpstatJsonValue | null;
			/** Number of referring domains */
			referring_domains?: SerpstatJsonValue | null;
			/** Change in the number of links during the last 7 days */
			referring_domains_change?: SerpstatJsonValue | null;
			/** Number of referring redirecting domains */
			redirected_domains?: SerpstatJsonValue | null;
			/** Number of referring malicious domains */
			referring_malicious_domains?: SerpstatJsonValue | null;
			/** Change in the number of referrin malicious domains during the last 7 days */
			referring_malicious_domains_change?: SerpstatJsonValue | null;
			/** Number of referring IP-addresees */
			referring_ip_addresses?: SerpstatJsonValue | null;
			/** Change in the number of referring IP-addresees during the last 7 days */
			referring_ip_addresses_change?: SerpstatJsonValue | null;
			/** Number of referring subnets */
			referring_subnets?: SerpstatJsonValue | null;
			/** Change in the number of referring subnets during the last 7 days */
			referring_subnets_change?: SerpstatJsonValue | null;
			/** Number of backlinks */
			backlinks?: SerpstatJsonValue | null;
			/** Change in the number of backlinks during the last 7 days */
			backlinks_change?: SerpstatJsonValue | null;
			/** Number of backlinks from mainpages */
			backlinks_from_mainpages?: SerpstatJsonValue | null;
			/** Change in the number of backlinks from mainpages during the last 7 days */
			backlinks_from_mainpages_change?: SerpstatJsonValue | null;
			/** Number of nofollow backlinks */
			nofollow_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of nofollow backlinks during the last 7 days */
			nofollow_backlinks_change?: SerpstatJsonValue | null;
			/** Number of dofollow backlinks */
			dofollow_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of dofollow backlinks during the last 7 days */
			dofollow_backlinks_change?: SerpstatJsonValue | null;
			/** Number of text backlinks */
			text_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of text backlinks during the last 7 days */
			text_backlinks_change?: SerpstatJsonValue | null;
			/** Number of image backlinks */
			image_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of image backlinks during the last 7 days */
			image_backlinks_change?: SerpstatJsonValue | null;
			/** Number of referring redirects */
			redirect_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of referring redirects during the last 7 days */
			redirect_backlinks_change?: SerpstatJsonValue | null;
			/** Number of backlinks rel="canonical" */
			canonical_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of backlinks rel="canonical" during the last 7 days */
			canonical_backlinks_change?: SerpstatJsonValue | null;
			/** Number of backlinks from tag */
			alternate_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of backlinks from tag during the last 7 days */
			alternate_backlinks_change?: SerpstatJsonValue | null;
			/** Number of RSS backlinks */
			rss_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of RSS backlinks during the last 7 days */
			rss_backlinks_change?: SerpstatJsonValue | null;
			/** Number of <frame> backlinks */
			frame_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of <frame> backlinks during the last 7 days */
			frame_backlinks_change?: SerpstatJsonValue | null;
			/** Number of <form> backlinks */
			form_backlinks?: SerpstatJsonValue | null;
			/** Change in the number of <form> backlinks during the last 7 days */
			form_backlinks_change?: SerpstatJsonValue | null;
			/** Number of domains to which the analyzed domain links */
			external_domains?: SerpstatJsonValue | null;
			/** Change in the number of domains to which the analyzed domain links during the last 7 days */
			external_domains_change?: SerpstatJsonValue | null;
			/** Number of malicious domains to which the analyzed domain links */
			external_malicious_domains?: SerpstatJsonValue | null;
			/** Change in the number of malicious domains to which the analyzed domain links during the last 7 days */
			external_malicious_domains_change?: SerpstatJsonValue | null;
			/** Number of links from the analyzed domain */
			external_links?: SerpstatJsonValue | null;
			/** Change in the number of links from the analyzed domain during the last 7 days */
			external_links_change?: SerpstatJsonValue | null;
		} | null;
		summary_info?: {
			/** Left credits of API lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.getTldDistribution': {
		data?: Array<{
			tld?: SerpstatJsonValue | null;
			/** Country name */
			country_name?: SerpstatJsonValue | null;
			/** Country code */
			country_code?: SerpstatJsonValue | null;
			/** Percentage of the number of domains from the response object to the total number of domains */
			percentage?: SerpstatJsonValue | null;
			/** Number of referring domains */
			domains?: SerpstatJsonValue | null;
		}> | null;
	};
	'backlinks.getTopAnchors': {
		/** Data object contains info about anchors */
		data?: Array<{
			/** Anchor text of backlinks */
			anchor?: SerpstatJsonValue | null;
			/** Backlinks count with this anchor */
			backlinks_count?: SerpstatJsonValue | null;
			/** Unique domains with backlinks with this anchor */
			domains_count?: SerpstatJsonValue | null;
		}> | null;
		/** Contains an object with data about left credits and additional data */
		summary_info?: {
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
			/** Left api credits */
			left_lines?: SerpstatJsonValue | null;
			/** Total qty of reffering domains for requested domain or domain with all subdomains */
			referring_domains?: SerpstatJsonValue | null;
			/** Total qty of backlinks for requested domain or domain with all subdomains */
			backlinks?: SerpstatJsonValue | null;
			/** Total qty of unique backlinks anchors */
			unique_anchors?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listAnchors': {
		data?: Array<{
			/** The anchor text */
			anchor?: SerpstatJsonValue | null;
			/** The number of referring domains with this anchor */
			refDomains?: SerpstatJsonValue | null;
			/** The number of backlinks with this anchor */
			total?: SerpstatJsonValue | null;
			/** The number of nofollow backlinks with this anchor */
			noFollow?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for the reques */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listIntersection': {
		data?: Array<{
			/** Analyzed domain */
			Domain?: SerpstatJsonValue | null;
			/** Serpstat Domain Rank */
			SDR?: SerpstatJsonValue | null;
			/** Number of links to domain #1 */
			'Links count for domain #1 {domain_name}'?: SerpstatJsonValue | null;
			/** Number of links to domain #2 */
			'Links count for domain #2 {domain_name}'?: SerpstatJsonValue | null;
			/** Number of links to domain #3 */
			'Links count for domain #3 {domain_name}'?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for the request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listLost': {
		data?: Array<{
			/** Linking page */
			url_from?: SerpstatJsonValue | null;
			/** Target page */
			url_to?: SerpstatJsonValue | null;
			/** Link attributes. If several are listed, they're separated by commas. Options: `follow`, `nofollow`, `UGC`, `sponsored` */
			nofollow?: SerpstatJsonValue | null;
			/** Link type */
			link_type?: SerpstatJsonValue | null;
			/** Number of external links from the referring page */
			links_ext?: SerpstatJsonValue | null;
			/** Link anchor */
			link_text?: SerpstatJsonValue | null;
			/** Link detection date in format `YYYY-DD-MM` */
			first_seen?: SerpstatJsonValue | null;
			/** The last date of crawling in format `YYYY-DD-MM HH:MM:SS` */
			last_visited?: SerpstatJsonValue | null;
			/** The last date of the link marked as lost by Serpstat bot in format `YYYY-DD-MM HH:MM:SS` */
			date_del?: SerpstatJsonValue | null;
			/** SDR (Serpstat Domain Rank) */
			domain_rank?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listLostOutlinks': {
		data?: Array<{
			/** Linking page */
			url_from?: SerpstatJsonValue | null;
			/** Target page */
			url_to?: SerpstatJsonValue | null;
			/** Link attributes. If several are listed, they're separated by commas. Options: `follow`, `nofollow`, `UGC`, `sponsored` */
			nofollow?: SerpstatJsonValue | null;
			/** Link type */
			link_type?: SerpstatJsonValue | null;
			/** Number of external links from the referring page */
			links_ext?: SerpstatJsonValue | null;
			/** Link anchor */
			link_text?: SerpstatJsonValue | null;
			/** Link detection date in format `YYYY-DD-MM` */
			first_seen?: SerpstatJsonValue | null;
			/** The last date of crawling in format `YYYY-DD-MM HH:MM:SS` */
			last_visited?: SerpstatJsonValue | null;
			/** The last date of the link marked as lost by Serpstat bot in format `YYYY-DD-MM HH:MM:SS` */
			date_del?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listNew': {
		data?: Array<{
			/** Linking page */
			url_from?: SerpstatJsonValue | null;
			/** Target page */
			url_to?: SerpstatJsonValue | null;
			/** Link attributes. If several are listed, they're separated by commas. Options: `follow`, `nofollow`, `UGC`, `sponsored` */
			nofollow?: SerpstatJsonValue | null;
			/** Link type */
			link_type?: SerpstatJsonValue | null;
			/** Number of external links from the referring page */
			links_ext?: SerpstatJsonValue | null;
			/** Link anchor */
			link_text?: SerpstatJsonValue | null;
			/** Link detection date in format `YYYY-DD-MM` */
			first_seen?: SerpstatJsonValue | null;
			/** The last date of crawling in format `YYYY-DD-MM HH:MM:SS` */
			last_visited?: SerpstatJsonValue | null;
			/** SDR (Serpstat Domain Rank) */
			domain_rank?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listOutDomains': {
		data?: Array<{
			/** Domain to which the link from the analyzed */
			domains_to?: SerpstatJsonValue | null;
			/** Number of links linking to the domain */
			domain_links?: SerpstatJsonValue | null;
			/** SDR (Serpstat Domain Rank) - an indicator of domain authority. **Note**: This parameter always returns 0 and is retained for backward compatibility only. If you need this metric, please [contact support](https://serpstat.com/#chat_open). */
			domain_rank?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listOutThreatLinks': {
		data?: Array<{
			/** Malicious domain */
			domain?: SerpstatJsonValue | null;
			/** URL of the malicious link */
			link_from?: SerpstatJsonValue | null;
			/** Target page */
			link_to?: SerpstatJsonValue | null;
			/** Platform, for which a website is a threat */
			platform_type?: Array<SerpstatJsonValue> | null;
			/** Threat type */
			threat_type?: Array<SerpstatJsonValue> | null;
			/** Date of the last update */
			lastupdate?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this page */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted by order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listOutThreats': {
		data?: Array<{
			/** Malicious domain */
			domain?: SerpstatJsonValue | null;
			/** Linking page */
			domain_link?: SerpstatJsonValue | null;
			/** A number of referring links */
			links_count?: SerpstatJsonValue | null;
			/** Platform, for which a website is a threat */
			platform_type?: Array<SerpstatJsonValue> | null;
			/** Threat type */
			threat_type?: Array<SerpstatJsonValue> | null;
			/** Date of the last update */
			lastupdate?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this page */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listOutlinks': {
		data?: Array<{
			/** Linking page */
			url_from?: SerpstatJsonValue | null;
			/** Target page */
			url_to?: SerpstatJsonValue | null;
			/** Link attributes. If several are listed, they're separated by commas. Options: `follow`, `nofollow`, `UGC`, `sponsored` */
			nofollow?: SerpstatJsonValue | null;
			/** Link type (`href`, `image`, `redirect`, `frame`, `rss`, `alternate`, `form`, `canonical`) */
			link_type?: SerpstatJsonValue | null;
			/** Number of external links from the referring page */
			links_ext?: SerpstatJsonValue | null;
			/** Link anchor */
			link_text?: SerpstatJsonValue | null;
			/** Link detection date in format `YYYY-MM-DD` ("2022-09-16") */
			first_seen?: SerpstatJsonValue | null;
			/** Last date of crawling in format `YYYY-MM-DD HH:MM:SS` ("2025-02-04 21:37:16") */
			last_visited?: SerpstatJsonValue | null;
			/** The last date the link marked as lost by Serpstat bot */
			date_del?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this page */
			count?: SerpstatJsonValue | null;
			/** Number of results for the request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listRedirectedDomains': {
		data?: Array<{
			/** The domain from which the redirect was performed */
			Domain?: SerpstatJsonValue | null;
			/** Serpstat Domain Rank (SDR) */
			'Domain Rank'?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listReferringDomains': {
		data?: Array<{
			/** Referring domain */
			domain_from?: SerpstatJsonValue | null;
			/** Number of referring pages of domain */
			ref_pages?: SerpstatJsonValue | null;
			/** Serpstat Domain Rank (SDR) */
			domainRank?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listThreatLinks': {
		data?: Array<{
			/** Malicious domain */
			domain?: SerpstatJsonValue | null;
			/** Linking page */
			link_from?: SerpstatJsonValue | null;
			/** Target page */
			link_to?: SerpstatJsonValue | null;
			/** Platform, for which a website is a threat */
			platform_type?: Array<SerpstatJsonValue> | null;
			/** Threat type */
			threat_type?: Array<SerpstatJsonValue> | null;
			/** Date of the last update */
			lastupdate?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this page */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted by order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listThreats': {
		data?: Array<{
			/** Malicious domain */
			domain?: SerpstatJsonValue | null;
			/** Linking page */
			domain_link?: SerpstatJsonValue | null;
			/** A number of referring links */
			links_count?: SerpstatJsonValue | null;
			/** Platform, for which a website is a threat */
			platform_type?: Array<SerpstatJsonValue> | null;
			/** Threat type */
			threat_type?: Array<SerpstatJsonValue> | null;
			/** Date of the last update */
			lastupdate?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credit of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this answer */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'backlinks.listTopPages': {
		data?: Array<{
			/** URL of a page */
			url?: SerpstatJsonValue | null;
			/** A number of referring pages */
			ref_pages?: SerpstatJsonValue | null;
			/** A number of referring websites */
			ref_domains?: SerpstatJsonValue | null;
			/** Referring IP addresses */
			ips?: SerpstatJsonValue | null;
			/** Target page */
			urlTo?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Left credits of lines for your pricing plan */
			left_lines?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of results in this page */
			count?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** Sorted by field */
			sort?: SerpstatJsonValue | null;
			/** Sorted order */
			order?: SerpstatJsonValue | null;
		} | null;
	};
	'categories.list': {
		/** Array of market categories */
		data?: Array<{
			/** Category identifier in format .X.Y.Z. */
			category_id?: SerpstatJsonValue | null;
			/** Full hierarchical category path (e.g., '/Arts & Entertainment/TV & Video/Online Video'). Root categories may not have leading slash. */
			category_name?: SerpstatJsonValue | null;
		}> | null;
	};
	'categories.listTopDomains': {
		/** Current page number */
		page?: SerpstatJsonValue | null;
		/** Total number of results */
		total?: SerpstatJsonValue | null;
		/** Array of top domains in the category */
		data?: Array<{
			/** Domain name */
			domain?: SerpstatJsonValue | null;
			/** Category identifier */
			category_id?: SerpstatJsonValue | null;
			/** Full category path/name */
			category_name?: SerpstatJsonValue | null;
			/** Position within the category */
			category_rank?: SerpstatJsonValue | null;
			/** Position in global ranking */
			global_rank?: SerpstatJsonValue | null;
			/** Estimated search traffic */
			traffic?: SerpstatJsonValue | null;
			/** Domain visibility score */
			visibility?: SerpstatJsonValue | null;
			/** Number of ranking keywords */
			keywords?: SerpstatJsonValue | null;
			/** Number of referring domains */
			referring_domains?: SerpstatJsonValue | null;
			/** Number of backlinks */
			backlinks?: SerpstatJsonValue | null;
			/** Serpstat Domain Rank (0-100) */
			sdr?: SerpstatJsonValue | null;
			/** AI-generated organic traffic estimate for the domain. Based on keywords for which AI Overview was shown in SERP. */
			traffic_ai?: SerpstatJsonValue | null;
			/** Change in `traffic_ai` compared to the previous month. Positive values indicate growth, negative — decline. */
			traffic_ai_dynamics?: SerpstatJsonValue | null;
			/** Number of keywords for which Google AI Overview was shown in SERP. */
			aio_keywords?: SerpstatJsonValue | null;
			/** Change in `aio_keywords` compared to the previous month. */
			aio_keywords_dynamics?: SerpstatJsonValue | null;
			/** Number of keywords for which the domain was cited in Google AI Overview. */
			aio_citations?: SerpstatJsonValue | null;
			/** Change in `aio_citations` compared to the previous month. */
			aio_citations_dynamics?: SerpstatJsonValue | null;
			/** AI Overview citation rate: `aio_citations / aio_keywords * 100`, rounded to 2 decimal places. Reflects the share of AI Overview keywords for which the domain is cited. */
			aio_score?: SerpstatJsonValue | null;
			/** Change in `aio_score` compared to the previous month. */
			aio_score_dynamics?: SerpstatJsonValue | null;
		}> | null;
	};
	'classification.addTask': {
		/** Task identifier */
		task_id?: SerpstatJsonValue | null;
		/** Task status | **Code** | **Description** | |--|--| | 1 | Pending | | 2 | Complete | | 3 | Error | */
		status?: SerpstatJsonValue | null;
		/** Task creating date in format `YYYY-MM-DD HH:MM:SS` */
		created_at?: SerpstatJsonValue | null;
	};
	'classification.getTask': {
		/** Task identifier */
		task_id?: SerpstatJsonValue | null;
		data?: Array<{
			/** Domain name to analyze */
			domain?: SerpstatJsonValue | null;
			/** The name of the category assigned to the domain. - "Unknown": The domain's category could not be determined. - "Unreachable": The domain has been submitted for categorization, and the information is temporarily stored in the cache. */
			categories_names?: Array<SerpstatJsonValue> | null;
			/** A numeric value representing the system's confidence level in the correct classification of a domain into a specific category. Higher values indicate greater confidence in the domain's categorization. For **unknown** domains, categories_confidence will always equal `1.0`. */
			categories_confidence?: Array<SerpstatJsonValue> | null;
		}> | null;
		/** Task status | **Code** | **Description** | |--|--| | 1 | Pending | | 2 | Complete | | 3 | Error | */
		status?: SerpstatJsonValue | null;
		/** Task creating date in format `YYYY-MM-DD HH:MM:SS` */
		created_at?: SerpstatJsonValue | null;
	};
	'classification.listTasks': {
		data?: Array<{
			/** Task identifier */
			task_id?: SerpstatJsonValue | null;
			/** Task status | **Code** | **Description** | |--|--| | 1 | Pending | | 2 | Complete | | 3 | Error | */
			status?: SerpstatJsonValue | null;
			/** Task creating date in format `YYYY-MM-DD HH:MM:SS` */
			created_at?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Total number of pages with results */
			page_total?: SerpstatJsonValue | null;
			/** Number of results on the current page */
			count?: SerpstatJsonValue | null;
			/** Total number of results */
			total?: SerpstatJsonValue | null;
		} | null;
	};
	'credits.getAuditStats': {
		data?: {
			/** `true` - Your plan has access to one page audit feature `false` - access to one page audit denied */
			hasAuditOnePage?: SerpstatJsonValue | null;
			/** `true` - Your plan has access to one page audit with Javascript rendering feature `false` - access to one page audit with js rendering denied */
			hasAuditJsScanPage?: SerpstatJsonValue | null;
			/** `true` - your plan has limitation for max pages crawled during one audit scan `false` - no limitation for crawled pages per audit */
			hasAuditLimitPage?: SerpstatJsonValue | null;
			/** Max audit pages checked per audit, 0 - no limits. */
			maxAuditLimitPage?: SerpstatJsonValue | null;
			/** Total pages audit crawl limits of your subcription plan. */
			total?: SerpstatJsonValue | null;
			/** Used audit credits */
			used?: SerpstatJsonValue | null;
			/** Left audit credits */
			left?: SerpstatJsonValue | null;
		} | null;
	};
	'credits.getStats': {
		data?: {
			/** Max API credits available for your subcription plan per billing period. Billing period usually every 30 days. */
			max_lines?: SerpstatJsonValue | null;
			/** Used api credits during billing period. */
			used_lines?: SerpstatJsonValue | null;
			/** Left api credits till end of billing period. */
			left_lines?: SerpstatJsonValue | null;
			/** Information about your account in Serpstat */
			user_info?: {
				/** user_id - your account id. Can be used with team management api. */
				user_id?: SerpstatJsonValue | null;
				/** Your Google Analytics ID. */
				ga_client_Id?: SerpstatJsonValue | null;
				/** Your subscription plan id. */
				plan_id?: SerpstatJsonValue | null;
			} | null;
			plugin_limits?: {
				/** `true` - your account has access to Serpstat Browser Plugin, `false` - access to Browser Plugin denied */
				hasApiPlugin?: SerpstatJsonValue | null;
				/** Limitation for requests per secin for your account for Serpstat Browser Plugin */
				delayBetweenRequests?: SerpstatJsonValue | null;
				/** Total plugin credits for your account */
				total?: SerpstatJsonValue | null;
				/** Used plugin credits */
				used?: SerpstatJsonValue | null;
				/** Left plugin credits till end of billing period. */
				left?: SerpstatJsonValue | null;
			} | null;
		} | null;
		summary_info?: {
			/** Left API credits till end of billing period. */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.exportPositions': SerpstatJsonValue;
	'domains.getHistory': {
		/** Contains 2-4 week data points for given domain */
		data?: Array<{
			/** Domain name */
			domain?: SerpstatJsonValue | null;
			/** Number of keywords seen in SEPSs for given search engine */
			keywords?: SerpstatJsonValue | null;
			/** Estimated search traffic based on keyword positions and search volume */
			traff?: SerpstatJsonValue | null;
			/** Change in visibility since the last monitoring */
			visible_static?: SerpstatJsonValue | null;
			/** Number of new keywords since the last 2-4 weeks */
			new_keywords?: SerpstatJsonValue | null;
			/** Number of lost keywords since the last N-days monitoring */
			out_keywords?: SerpstatJsonValue | null;
			/** Number of keywords which positions of the domain have improved over the last N-days */
			rised_keywords?: SerpstatJsonValue | null;
			/** Number of keywords which positions of the domain have dropped over the last N-days */
			down_keywords?: SerpstatJsonValue | null;
			/** Number of keywords in PPC */
			ad_keywords?: SerpstatJsonValue | null;
			/** Number of ads in PPC */
			ads?: SerpstatJsonValue | null;
			/** Date when the metrics were recorded */
			date?: SerpstatJsonValue | null;
			/** Number of domain keywords with AI Overview presence */
			aio_keywords?: SerpstatJsonValue | null;
			/** Domain presence in AI Overview */
			aio_citations?: SerpstatJsonValue | null;
		}> | null;
		/** Credits and info object */
		summary_info?: {
			/** page number */
			page?: SerpstatJsonValue | null;
			/** Number of results for request */
			total?: SerpstatJsonValue | null;
			/** API credits remaining after this request */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.getInfo': {
		/** Contains separate response for every domain your requested */
		data?: Array<{
			/** Domain name */
			domain?: SerpstatJsonValue | null;
			/** Number of keywords found in the chosen search engine */
			keywords?: SerpstatJsonValue | null;
			/** Estimated search traffic based on keyword positions and search volume */
			traff?: SerpstatJsonValue | null;
			/** Number of new keywords for the domain since the last monitoring found in SERPs */
			new_keywords?: SerpstatJsonValue | null;
			/** Number of keywords lost by a domain since the last monitoring */
			out_keywords?: SerpstatJsonValue | null;
			/** Number of domain keywords for which positions have improved since the last monitoring */
			rised_keywords?: SerpstatJsonValue | null;
			/** Number of domain keywords for which positions have dropped since the last monitoring */
			down_keywords?: SerpstatJsonValue | null;
			/** Number of keywords in PPC */
			ad_keywords?: SerpstatJsonValue | null;
			/** Number of PPC Ads */
			ads?: SerpstatJsonValue | null;
			/** Previous verification date */
			prev_date?: SerpstatJsonValue | null;
			/** AI-estimated traffic calculated using Machine Learning. Our enhanced algorithm improves the accuracy of website traffic metrics */
			traffic_ai?: SerpstatJsonValue | null;
			/** Number of keywords where the domain has positions and an AI Overview block was present in SERP (across all domains, not necessarily this specific domain in the AI Overview) */
			aio_keywords?: SerpstatJsonValue | null;
			/** Number of positions where this domain was specifically mentioned (cited) in AI Overview blocks. Also known as AIO Mentions */
			aio_citations?: SerpstatJsonValue | null;
		}> | null;
		/** Left limits object */
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.getRatings': {
		/** Current page number */
		page?: SerpstatJsonValue | null;
		/** Total number of results */
		total?: SerpstatJsonValue | null;
		/** Array of domains with their market research metrics */
		data?: Array<{
			/** Domain name */
			domain?: SerpstatJsonValue | null;
			/** Category identifier */
			category_id?: SerpstatJsonValue | null;
			/** Full category path/name */
			category_name?: SerpstatJsonValue | null;
			/** Position within the category */
			category_rank?: SerpstatJsonValue | null;
			/** Position in global ranking */
			global_rank?: SerpstatJsonValue | null;
			/** Estimated search traffic */
			traffic?: SerpstatJsonValue | null;
			/** Domain visibility score */
			visibility?: SerpstatJsonValue | null;
			/** Number of ranking keywords */
			keywords?: SerpstatJsonValue | null;
			/** Number of referring domains */
			referring_domains?: SerpstatJsonValue | null;
			/** Number of backlinks */
			backlinks?: SerpstatJsonValue | null;
			/** Serpstat Domain Rank (0-100) */
			sdr?: SerpstatJsonValue | null;
			/** AI-generated organic traffic estimate for the domain. Based on keywords for which AI Overview was shown in SERP. */
			traffic_ai?: SerpstatJsonValue | null;
			/** Change in `traffic_ai` compared to the previous month. Positive values indicate growth, negative — decline. */
			traffic_ai_dynamics?: SerpstatJsonValue | null;
			/** Number of keywords for which Google AI Overview was shown in SERP. */
			aio_keywords?: SerpstatJsonValue | null;
			/** Change in `aio_keywords` compared to the previous month. */
			aio_keywords_dynamics?: SerpstatJsonValue | null;
			/** Number of keywords for which the domain was cited in Google AI Overview. */
			aio_citations?: SerpstatJsonValue | null;
			/** Change in `aio_citations` compared to the previous month. */
			aio_citations_dynamics?: SerpstatJsonValue | null;
			/** AI Overview citation rate: `aio_citations / aio_keywords * 100`, rounded to 2 decimal places. Reflects the share of AI Overview keywords for which the domain is cited. */
			aio_score?: SerpstatJsonValue | null;
			/** Change in `aio_score` compared to the previous month. */
			aio_score_dynamics?: SerpstatJsonValue | null;
		}> | null;
	};
	'domains.getRegionsCount': {
		data?: Array<{
			/** Name of the database's country in English */
			country_name_en?: SerpstatJsonValue | null;
			/** Name of the database */
			db_name?: SerpstatJsonValue | null;
			/** Analyzed domain name */
			domain?: SerpstatJsonValue | null;
			/** Number of keywords in the database */
			keywords_count?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Analyzed domain */
			analysed_domain?: SerpstatJsonValue | null;
			/** Sorting field */
			sort?: SerpstatJsonValue | null;
			/** Sorting order (asc - ascending, desc - descending) */
			order?: SerpstatJsonValue | null;
			/** Number of the database's in the search result */
			regions_db_count?: SerpstatJsonValue | null;
			/** Sum of the keywords in all databases */
			total_keywords?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.getRegionsTraffic': {
		data?: {
			/** Collection of region-specific data, see [search engines](https://api-docs.serpstat.com/docs/serpstat-public-api/ba97ni814ao9p-search-engine-short-names) */
			data?: Record<
				string,
				{
					/** Full country name in English */
					country_name_en?: SerpstatJsonValue | null;
					/** Region code */
					region?: SerpstatJsonValue | null;
					/** Traffic value for the region */
					traff?: SerpstatJsonValue | null;
					/** Google domain for the region */
					google_domain?: SerpstatJsonValue | null;
				}
			> | null;
		} | null;
		summary_info?: {
			/** Analyzed domain */
			analysed_domain?: SerpstatJsonValue | null;
			/** Sorting filed */
			sort?: SerpstatJsonValue | null;
			/** Number of the database's in the search result */
			regions_count?: SerpstatJsonValue | null;
			/** Order of sorting the results */
			order?: SerpstatJsonValue | null;
			/** Sum of the traffic in all database */
			total_traff?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listAdKeywords': {
		data?: Array<{
			/** Keyword the analyzed domain bids on in Google Ads */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** Analyzed domain */
			domain?: SerpstatJsonValue | null;
			/** Subdomain of the analyzed domain */
			subdomain?: SerpstatJsonValue | null;
			/** URL where the ad leads */
			url?: SerpstatJsonValue | null;
			/** Ad Title */
			title?: SerpstatJsonValue | null;
			/** Ad text */
			text?: SerpstatJsonValue | null;
			/** Ad position */
			position?: SerpstatJsonValue | null;
			/** Ad placement type in relation to SERP (1 - above; 2 - under; 3 - side) */
			type?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Competition in Google Ads (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Search volume in selected search engine database */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 0 to 100%) */
			difficulty?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found results */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listAdsCompetitors': {
		data?: Array<{
			/** Domain */
			domain?: SerpstatJsonValue | null;
			/** Number of paid keywords */
			keywords?: SerpstatJsonValue | null;
			/** Number of ads */
			ads?: SerpstatJsonValue | null;
			/** Number of keywords bringing users to an analyzed domain and its competitor via paid results */
			intersected?: SerpstatJsonValue | null;
			/** Number of keywords that competitor use in PPC and analyzed domain does not use */
			missing_keywords?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listCommonKeywords': {
		data?: Array<{
			/** The keyword by which the specified website is ranked */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) Reffer to [full list of value types](https://api-docs.serpstat.com/docs/serpstat-public-api/3vs2ueyhe5j08-snippets-types) */
			types?: Array<SerpstatJsonValue> | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Search volume in selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** Estimated search traffic based on keyword positions and search volume */
			traff?: SerpstatJsonValue | null;
			/** Domain which ranks for the keyword (the index corresponds to the serial number in the domains field of the request) */
			domain3?: SerpstatJsonValue | null;
			/** Subdomain which ranks for the keyword (the index corresponds to the serial number in the domains field of the request) */
			subdomain3?: SerpstatJsonValue | null;
			/** URL of a page which appears in SERP for the keyword (the index corresponds to the serial number in the domains field of the request) */
			url3?: SerpstatJsonValue | null;
			/** Positions of the compared domains for a given keyword (the index corresponds to the serial number in the domains field of the request) */
			position3?: SerpstatJsonValue | null;
			/** How the position of the domain by this keyword has changed (the index corresponds to the serial number in the domains field of the request) */
			dynamic3?: SerpstatJsonValue | null;
			/** Domain which ranks for the keyword (the index corresponds to the serial number in the domains field of the request) */
			domain1?: SerpstatJsonValue | null;
			/** Subdomain which ranks for the keyword (the index corresponds to the serial number in the domains field of the request) */
			subdomain1?: SerpstatJsonValue | null;
			/** URL of a page which appears in SERP for the keyword (the index corresponds to the serial number in the domains field of the request) */
			url1?: SerpstatJsonValue | null;
			/** Positions of the compared domains for a given keyword (the index corresponds to the serial number in the domains field of the request) */
			position1?: SerpstatJsonValue | null;
			/** How the position of the domain by this keyword has changed (the index corresponds to the serial number in the domains field of the request) */
			dynamic1?: SerpstatJsonValue | null;
			/** Domain which ranks for the keyword (the index corresponds to the serial number in the domains field of the request) */
			domain2?: SerpstatJsonValue | null;
			/** Subdomain which ranks for the keyword (the index corresponds to the serial number in the domains field of the request) */
			subdomain2?: SerpstatJsonValue | null;
			/** URL of a page which appears in SERP for the keyword (the index corresponds to the serial number in the domains field of the request) */
			url2?: SerpstatJsonValue | null;
			/** Positions of the compared domains for a given keyword (the index corresponds to the serial number in the domains field of the request) */
			position2?: SerpstatJsonValue | null;
			/** How the position of the domain by this keyword has changed (the index corresponds to the serial number in the domains field of the request) */
			dynamic2?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found common keywords */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listCompetitors': {
		data?: Array<{
			/** Analyzed domain/Competitor domain */
			domain?: SerpstatJsonValue | null;
			/** Direct link to the site's favicon */
			favicon?: SerpstatJsonValue | null;
			/** The total number of keywords of the site. */
			all?: {
				/** Current value of the keywords number. */
				currentValue?: SerpstatJsonValue | null;
				/** Dynamics of the keywords number in comparison with the previous data update. */
				dynamicValue?: SerpstatJsonValue | null;
			} | null;
			/** The number of common keywords in competing domains containing the analyzed */
			common?: {
				/** Current value of the keywords number. */
				currentValue?: SerpstatJsonValue | null;
				/** Dynamics of the keywords number in comparison with the previous data update. */
				dynamicValue?: SerpstatJsonValue | null;
			} | null;
			/** Visibility of a domain in top-20 search results. It's a relative indicator, which is calculated as a ratio of the amount and popularity of keywords a domain is shown for. */
			visibility?: {
				/** Current value of the keywords number. */
				currentValue?: SerpstatJsonValue | null;
				/** Dynamics of the keywords number in comparison with the previous data update. */
				dynamicValue?: SerpstatJsonValue | null;
			} | null;
			/** Number of keywords for which the competing domain is ranked and which are missing from the searched domain */
			missing?: SerpstatJsonValue | null;
			/** Relevance - calculates the percentage of similar keywords domains share (0-100%) */
			relevance?: SerpstatJsonValue | null;
			/** Percentage of the analyzed domain's keywords that intersect with the rival domain's keyword set. */
			our_relevance?: SerpstatJsonValue | null;
			/** Estimated organic search traffic of the domain. */
			traff?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Number of a current page */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listKeywords': {
		data?: Array<{
			/** Subdomain appeared in search results for a given keyword */
			subdomain?: SerpstatJsonValue | null;
			/** Analyzed domain */
			domain?: SerpstatJsonValue | null;
			/** Keyword which the domain ranks for */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** URL appeared in the search result for the query */
			url?: SerpstatJsonValue | null;
			/** Domain's position for a keyword */
			position?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Search volume in a selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume in selected search engine database in broad match */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** Approximate traffic by keyword depending on its volume and position */
			traff?: SerpstatJsonValue | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 0 to 100%) */
			difficulty?: SerpstatJsonValue | null;
			/** Position change for the keyword */
			dynamic?: SerpstatJsonValue | null;
			/** Intents of the analyzed keyword */
			intents?: Array<SerpstatJsonValue> | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of keywords which the domain ranks for in top of search results */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listKeywordsByLanguage': {
		data?: Array<{
			/** Subdomain appeared in search results for a given keyword */
			subdomain?: SerpstatJsonValue | null;
			/** Analyzed domain */
			domain?: SerpstatJsonValue | null;
			/** Keyword which the domain ranks for */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** URL appeared in the search result for the query */
			url?: SerpstatJsonValue | null;
			/** Domain's position for a keyword */
			position?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Search volume in a selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume in selected search engine database in broad match */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** Approximate traffic by keyword depending on its volume and position */
			traff?: SerpstatJsonValue | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 0 to 100%) */
			difficulty?: SerpstatJsonValue | null;
			/** Position change for the keyword */
			dynamic?: SerpstatJsonValue | null;
			/** Detected language of the keyword as an ISO 639-1 code (e.g. `"uk"`, `"en"`, `"fr"`, `"de"`, `"es"`, `"da"`, `"sv"`, `"de"`). Available for the following databases: `g_ua`, `g_us`, `g_ca`, `g_fr`, `g_uk`, `g_de`, `g_es`, `g_dk`, `g_se`, `g_ch`. Returns `null` if the language could not be… */
			language?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of keywords which the domain ranks for in top of search results */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listTopUrls': {
		data?: Array<{
			/** Domain's URL */
			url?: SerpstatJsonValue | null;
			/** Number of organic keywords */
			keywords?: SerpstatJsonValue | null;
			/** Estimated organic traffic */
			traffic?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Number of a current page */
			page?: SerpstatJsonValue | null;
			/** Total number of URLs found */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listUniqueKeywords': {
		data?: Array<{
			/** Analyzed domain */
			domain?: SerpstatJsonValue | null;
			/** Subdomain displayed in search result by the given keyword */
			subdomain?: SerpstatJsonValue | null;
			/** Keyword which the domain ranks for */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** URLs displayed in SERP by the given keyword */
			url?: SerpstatJsonValue | null;
			/** Domain's position for a keyword */
			position?: SerpstatJsonValue | null;
			/** Search result issue date in format `YYYY-MM-DD` */
			date?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** Number of results found for keyword */
			found_results?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Search volume in selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** Approximate traffic by keyword depending on its volume and position */
			traff?: SerpstatJsonValue | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 0 to 100%) */
			difficulty?: SerpstatJsonValue | null;
			/** Position change for the keyword */
			dynamic?: SerpstatJsonValue | null;
			/** Positions of the analyzed domains for a keyword. Example: `"adidas.com": 52, "nike.com": 1` */
			'{domain_name}'?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found keywords */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'domains.listUrls': {
		data?: Array<{
			/** Domain's URL */
			url?: SerpstatJsonValue | null;
			/** Number of keywords which the URL ranks for */
			keywords?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found URLs */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.exportPhrase': SerpstatJsonValue;
	'keywords.exportSuggestions': SerpstatJsonValue;
	'keywords.getFullTop': {
		top?: Array<{
			/** Position in top results */
			position?: SerpstatJsonValue | null;
			/** URL of the domain in top results */
			url?: SerpstatJsonValue | null;
			/** The number of organic keywords the URL ranks for in Google top-100 results */
			url_keywords_count?: SerpstatJsonValue | null;
			/** Domain of the URL */
			domain?: SerpstatJsonValue | null;
			/** Visibility of a domain in top-20 search results. It's a relative indicator, which is calculated as a ratio of the amount and popularity of keywords a domain is shown for */
			domain_visibility?: SerpstatJsonValue | null;
			/** The number of organic keywords the domain ranks for in Google top-100 results */
			domain_keywords_organic?: SerpstatJsonValue | null;
			/** The number of ppc keywords the domain ranks for in Google top-100 results */
			domain_keywords_ppc?: SerpstatJsonValue | null;
			/** The number of organic keywords the domain ranks for in Google top-10 results */
			domain_top_10_keywords_count?: SerpstatJsonValue | null;
			/** Serpstat Domain Rank (SDR) — an indicator of domain authority */
			domain_sdr?: SerpstatJsonValue | null;
			/** Number of domain's backlinks */
			domain_in_urls_count?: SerpstatJsonValue | null;
			/** Number of referring domains */
			domain_in_domains_count?: SerpstatJsonValue | null;
			/** Number of links from the analyzed domain */
			domain_out_urls_count?: SerpstatJsonValue | null;
			/** Number of domains to which the analyzed domain links */
			domain_out_domains_count?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Number of keywords in SEO */
			keywords?: SerpstatJsonValue | null;
			/** Keyword's search volume */
			frequency?: SerpstatJsonValue | null;
			/** Cost per click (USD), that is monthly updated */
			cost?: SerpstatJsonValue | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 1 to 100) */
			difficulty?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) */
			types?: Array<SerpstatJsonValue> | null;
			/** Sorting from the request */
			sorting?: Record<string, SerpstatJsonValue> | null;
			/** API credits remaining */
			left_limits?: SerpstatJsonValue | null;
			/** Number of results of the request */
			count_top_results?: SerpstatJsonValue | null;
			/** Analyzed keyword */
			keyword?: SerpstatJsonValue | null;
			/** Example `"se":"g_us"`. Reffer to full list of [search engines](https://api-docs.serpstat.com/docs/serpstat-public-api/ba97ni814ao9p-search-engine-short-names) */
			se?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.getInfo': {
		data?: Array<{
			/** Keyword */
			keyword?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Search volume in the selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) */
			types?: Array<SerpstatJsonValue> | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<Record<string, SerpstatJsonValue>> | null;
			/** Social domains listed top-10 by the keyword */
			social_domains?: Array<SerpstatJsonValue> | null;
			/** Recommended correction of a misspelled keyword */
			right_spelling?: SerpstatJsonValue | null;
			/** Language */
			lang?: SerpstatJsonValue | null;
			/** Competition level for a keyword to advance in organic search in the top-10 positions */
			difficulty?: SerpstatJsonValue | null;
			/** Number of search suggestions */
			suggestions_count?: SerpstatJsonValue | null;
			/** Number of keywords */
			keywords_count?: SerpstatJsonValue | null;
			/** Intents of the analyzed keyword This parameter is returned for g_ua and g_us database only */
			intents?: Array<SerpstatJsonValue> | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
		/** Array of keywords for which no data was found. Only included in the response when `includeMissingKeys` parameter is set to true. */
		not_found?: Array<SerpstatJsonValue> | null;
	};
	'keywords.getTop': {
		data?: {
			top?: Array<{
				/** Domain's position for a keyword */
				position?: SerpstatJsonValue | null;
				/** Page that ranks for the keyword */
				url?: SerpstatJsonValue | null;
				/** Domain which ranks for the keyword */
				domain?: SerpstatJsonValue | null;
				/** Subdomain which ranks for the keyword */
				subdomain?: SerpstatJsonValue | null;
				/** List of special elements shown in position */
				types?: Array<SerpstatJsonValue> | null;
			}> | null;
			/** Number of found Ads (if there are ads in the results) */
			ads?: Array<Record<string, SerpstatJsonValue>> | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** Number of results */
			results?: SerpstatJsonValue | null;
		} | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.getTrends': {
		/** Array of keyword trend objects. Keywords with no data are included with null values. */
		data?: Array<{
			/** The keyword */
			keyword?: SerpstatJsonValue | null;
			/** Search volume for the most recent available month. `null` if no data. */
			current_volume?: SerpstatJsonValue | null;
			/** Year-over-year change in search volume, in percent. Calculated as: (current month volume − same month last year) / same month last year × 100. `null` if no data. */
			yoy_change_pct?: SerpstatJsonValue | null;
			/** Trend direction based on `yoy_change_pct`: `growing` (> +10%), `declining` (< −10%), `stable` (−10% to +10%). `null` if no data. */
			trend?: SerpstatJsonValue | null;
			/** Month with the highest search volume in the requested period, in `YYYY-MM` format. `null` if no data. */
			peak_month?: SerpstatJsonValue | null;
			/** Month with the lowest search volume in the requested period, in `YYYY-MM` format. `null` if no data. */
			trough_month?: SerpstatJsonValue | null;
			/** Monthly search volume data for the requested period. Empty array if no data. */
			monthly?: Array<{
				/** Month in `YYYY-MM` format */
				month?: SerpstatJsonValue | null;
				/** Search volume for the month */
				volume?: SerpstatJsonValue | null;
			}> | null;
		}> | null;
		/** Number of credits spent for this request */
		spent_limits?: SerpstatJsonValue | null;
		/** Remaining credits on the account */
		left_limits?: SerpstatJsonValue | null;
	};
	'keywords.list': {
		data?: Array<{
			/** Keyword */
			keyword?: SerpstatJsonValue | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Search volume in the selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) */
			types?: Array<SerpstatJsonValue> | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<Record<string, SerpstatJsonValue>> | null;
			/** Social domains listed top-10 by the keyword */
			social_domains?: Array<SerpstatJsonValue> | null;
			/** Recommended correction of a misspelled keyword */
			right_spelling?: SerpstatJsonValue | null;
			/** Language of the keyword */
			lang?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** Competition level for a keyword to advance in organic search in the top-10 positions */
			difficulty?: SerpstatJsonValue | null;
			/** Intents of the analyzed keyword This parameter is returned for g_ua and g_us database only */
			intents?: Array<SerpstatJsonValue> | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found results */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.listAdKeywords': {
		data?: Array<{
			/** Keyword which domain's ad is displayed in SERP */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** Domain name */
			domain?: SerpstatJsonValue | null;
			/** Subdomain of the domain */
			subdomain?: SerpstatJsonValue | null;
			/** Ad title */
			title?: SerpstatJsonValue | null;
			/** URL where the ad leads */
			url?: SerpstatJsonValue | null;
			/** Ad text */
			text?: SerpstatJsonValue | null;
			/** Ad position */
			position?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) */
			type?: SerpstatJsonValue | null;
			/** Cost per click, USD */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Number of results found for the keyword */
			found_results?: SerpstatJsonValue | null;
			/** Search volume in selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) */
			types?: Array<SerpstatJsonValue> | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 0 to 100%) */
			difficulty?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of paid search results for the keyword */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.listAdsCompetitors': {
		/** main results */
		data?: Array<{
			/** Domain name */
			domain?: SerpstatJsonValue | null;
			/** Number of ads for a domain */
			ads?: SerpstatJsonValue | null;
			/** Number of keywords for a domain in PPC */
			all?: SerpstatJsonValue | null;
			/** Common keywords in PPC */
			common?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.listCompetitors': {
		/** Array of competitor domains */
		data?: Array<{
			/** Competitor domain name */
			domain?: SerpstatJsonValue | null;
			/** Domain visibility index (up to 4 decimal places) */
			visible?: SerpstatJsonValue | null;
			/** Total number of keywords the domain ranks for */
			keywords?: SerpstatJsonValue | null;
			/** Estimated monthly organic traffic */
			traff?: SerpstatJsonValue | null;
			/** Change in visibility compared to previous period */
			visible_dynamic?: SerpstatJsonValue | null;
			/** Change in keywords count compared to previous period */
			keywords_dynamic?: SerpstatJsonValue | null;
			/** Change in traffic compared to previous period */
			traff_dynamic?: SerpstatJsonValue | null;
			/** Change in ads count compared to previous period */
			ads_dynamic?: SerpstatJsonValue | null;
			/** Number of new keywords gained */
			new_keywords?: SerpstatJsonValue | null;
			/** Number of keywords lost */
			out_keywords?: SerpstatJsonValue | null;
			/** Number of keywords that improved in ranking */
			rised_keywords?: SerpstatJsonValue | null;
			/** Number of keywords that dropped in ranking */
			down_keywords?: SerpstatJsonValue | null;
			/** Number of keywords used in paid ads */
			ad_keywords?: SerpstatJsonValue | null;
			/** Number of paid ads */
			ads?: SerpstatJsonValue | null;
			/** Number of keywords in common with the searched keyword */
			intersected?: SerpstatJsonValue | null;
			/** Competitor relevance score (up to 4 decimal places) */
			relevance?: SerpstatJsonValue | null;
			/** Our relevance score for this competitor (up to 4 decimal places) */
			our_relevance?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Current page number */
			page?: SerpstatJsonValue | null;
			/** Total number of pages */
			pages_count?: SerpstatJsonValue | null;
			/** Total number of competitors found */
			total_competitors?: SerpstatJsonValue | null;
			/** Remaining API credits */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.listRelated': {
		data?: Array<{
			/** Related keyword */
			keyword?: SerpstatJsonValue | null;
			/** Search volume in selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Cost per click (USD), that is monthly updated */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<Record<string, SerpstatJsonValue>> | null;
			/** List of special elements shown in SERP (for example, video, carousel or map) */
			types?: Array<SerpstatJsonValue> | null;
			/** Recommended correction of a misspelled keyword */
			right_spelling?: SerpstatJsonValue | null;
			/** The number of URLs in the top 20 results, which are ranked by the search keyword and the keyword from the report */
			weight?: SerpstatJsonValue | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 1 to 100) */
			difficulty?: SerpstatJsonValue | null;
			/** Intents of the analyzed keyword */
			intents?: Array<SerpstatJsonValue> | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Total number of related keywords found */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.listSuggestions': {
		data?: Array<{
			/** Search suggestion */
			keyword?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<Record<string, SerpstatJsonValue>> | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found search suggestions */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'keywords.listTopUrls': {
		urls?: Array<{
			/** URL of the searched keyword */
			url?: SerpstatJsonValue | null;
			/** General number of keywords in Google top-100 of the mentioned URL */
			keywords?: SerpstatJsonValue | null;
			/** Estimated search traffic based on keyword positions and search volume */
			traff?: SerpstatJsonValue | null;
			/** Number of shares in Facebook */
			fbShares?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
			/** Analyzed keyword */
			keyword?: SerpstatJsonValue | null;
			/** Example `"se":"g_us"`. Reffer to full list of [search engines](https://api-docs.serpstat.com/docs/serpstat-public-api/ba97ni814ao9p-search-engine-short-names) */
			se?: SerpstatJsonValue | null;
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Size number */
			page_size?: SerpstatJsonValue | null;
			/** Sorting field from the request */
			sort?: SerpstatJsonValue | null;
			/** Used sorting order */
			order?: SerpstatJsonValue | null;
			/** Number of found results */
			total_urls?: SerpstatJsonValue | null;
		} | null;
	};
	'serp.getRealtime': {
		/** SERP data. Fields are present only when non-empty. */
		data?: {
			/** Organic search results */
			top?: Array<Record<string, SerpstatJsonValue>> | null;
			/** Paid search results grouped by position */
			ads?: Record<string, SerpstatJsonValue> | null;
			/** AI Overview content (when serp_type=ai_overview) */
			aio_top?: Array<Record<string, SerpstatJsonValue>> | null;
			/** Total results count reported by the search engine */
			results?: SerpstatJsonValue | null;
		} | null;
		/** API limits spent for this request */
		spent_limits?: SerpstatJsonValue | null;
		/** Remaining API limits on the account */
		left_limits?: SerpstatJsonValue | null;
	};
	'urls.getTrafficSummary': {
		/** The number of URLs matching the given mask */
		urls?: SerpstatJsonValue | null;
		/** Organic traffic found by URL mask */
		traffic?: SerpstatJsonValue | null;
		/** Number of keywords found by URL mask */
		keywords?: SerpstatJsonValue | null;
		summary_info?: {
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'urls.listCompetitors': {
		data?: Array<{
			/** Competitor domain */
			domain?: SerpstatJsonValue | null;
			/** Competitor page URL */
			url?: SerpstatJsonValue | null;
			/** Number of keywords in the top 10 for which pages intersect */
			cnt?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of keywords in top-100 */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'urls.listKeywords': {
		data?: Array<{
			/** Domain by which the information was received */
			domain?: SerpstatJsonValue | null;
			/** Subdomain which ranks for the keyword */
			subdomain?: SerpstatJsonValue | null;
			/** Keyword which the URL ranks for */
			keyword?: SerpstatJsonValue | null;
			/** Number of words divided by space in a keyword */
			keyword_length?: SerpstatJsonValue | null;
			/** URL appeared in the search result for the query */
			url?: SerpstatJsonValue | null;
			/** URL's position for a keyword */
			position?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** Number of results found for keyword */
			found_results?: SerpstatJsonValue | null;
			/** Cost per click, $ (the indicator is updated every month) */
			cost?: SerpstatJsonValue | null;
			/** Keyword competition in the PPC (0-100) */
			concurrency?: SerpstatJsonValue | null;
			/** Search volume in selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** Approximate traffic by keyword depending on its volume and position */
			traff?: SerpstatJsonValue | null;
			/** The assessment of the level of competition for a keyword to advance in organic search in the top-10 (from 0 to 100%) */
			difficulty?: SerpstatJsonValue | null;
			/** How the position of this keyword has changed (New position — null, Position did not change — 0, Position dropped — negative value (e.g. -20), Position increased — positive value (e.g. 20)) */
			dynamic?: SerpstatJsonValue | null;
			/** Intents of the analyzed keyword */
			intents?: Array<SerpstatJsonValue> | null;
			/** The domain position of which is better than the one you are looking for was found by the keyword. */
			first_position?: SerpstatJsonValue | null;
			/** The url position of which is better than the one you are looking for was found by the keyword. */
			first_url?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** Number of found keywords ranking the given domain in top */
			total?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'urls.listMissingKeywords': {
		data?: Array<{
			/** List of toponyms in the array (if toponyms are present in the keywords) */
			geo_names?: Array<SerpstatJsonValue> | null;
			/** Search volume in selected region */
			region_queries_count?: SerpstatJsonValue | null;
			/** List of special elements shown in SERP (for example, `video`, `carousel` or `map`) */
			types?: Array<SerpstatJsonValue> | null;
			/** Cost per click, $ */
			cost?: SerpstatJsonValue | null;
			/** Search volume (broad match) */
			region_queries_count_wide?: SerpstatJsonValue | null;
			/** Keyword that competitors are ranking for in top-10 search results, while the analyzed page is not ranking for these search queries even in Google`s top-100 results. */
			keyword?: SerpstatJsonValue | null;
			/** Keyword competition in PPC (0-100%) */
			concurrency?: SerpstatJsonValue | null;
			/** Connection strength shows the number of competitors who are ranking for the given keyword */
			weight?: SerpstatJsonValue | null;
		}> | null;
		summary_info?: {
			/** Page number */
			page?: SerpstatJsonValue | null;
			/** API credits remaining */
			left_lines?: SerpstatJsonValue | null;
		} | null;
	};
	'volumeChecker.addTask': {
		/** Query id to get parsing results with `SerpstatTaskProcedure.getTaskResult` */
		taskId?: SerpstatJsonValue | null;
		/** Total number of keywords set for parsing excluding blocked */
		accepted?: SerpstatJsonValue | null;
		/** The number of duplicated keywords that have been cleared, the credits for them will not be charged. */
		duplicates_cleaned?: SerpstatJsonValue | null;
		/** Array with blocked keywords. Credits are not charged. */
		blocked?: Array<Record<string, SerpstatJsonValue>> | null;
	};
	'volumeChecker.getTaskResult': {
		/** Total number of keywords for a task excluding blocked and duplicates */
		total?: SerpstatJsonValue | null;
		/** Ordinal number of results page */
		page?: SerpstatJsonValue | null;
		/** Number of results found on a page */
		pageSize?: SerpstatJsonValue | null;
		taskMeta?: {
			/** Device type identifier * **1** — Desktop * **2** — Mobile */
			typeId?: SerpstatJsonValue | null;
			/** Search engine identifier * **1** — Google */
			seId?: SerpstatJsonValue | null;
			/** Region or city identifier. Refer to the full list of region ids: google-regions.csv (CSV, ~5.8 MB), also as a [Google Sheet](https://docs.google.com/spreadsheets/d/1g9dm3n55eE6ozR3qT7m4cDyGey6oO-PsjtHGMrWVeIs/edit?gid=75443986#gid=75443986) Country IDs can also be fetched with… */
			regionId?: SerpstatJsonValue | null;
			/** Match type */
			match?: SerpstatJsonValue | null;
		} | null;
		keywords?: Array<{
			/** Keyword with obtained volume parameters, CPC and filters */
			keyword?: SerpstatJsonValue | null;
			/** Keyword sent for position check by user. Exclude special elements for position check (*, +, -, @, ~, !, &, |, (, ), :, ,, ., ;) */
			'keyword.raw'?: SerpstatJsonValue | null;
			/** Position check statuses are following: * **2** - position check completed successfully. Data is in keyword data. * **4** - error getting data from Google. Possible reasons for the error: 1. A prohibited data region was selected: Cuba, Iran, Sudan, Syria, North Korea, South Sudan, Europe (eu),… */
			status?: SerpstatJsonValue | null;
			/** Average CPC in Google Ads for the last year in USD */
			cost?: SerpstatJsonValue | null;
			/** Search volume for the selected region and match type */
			searchVolume?: SerpstatJsonValue | null;
			/** Keyword competition in Google Ads for Google (1-100%), the keyword percentage slots for Ad in the selected region */
			competition?: SerpstatJsonValue | null;
			/** Keyword search volume history for the last 12 months */
			searchVolumeHistory?: Array<{
				/** the first day of a month in the format `YYYY-MM-DDTHH:MM:SS` */
				date?: SerpstatJsonValue | null;
				/** Monthly search volume */
				value?: SerpstatJsonValue | null;
			}> | null;
		}> | null;
	};
	'volumeChecker.getTaskStatus': {
		/** Total number of keywords in a task flagged for position checking */
		totalKeywords?: SerpstatJsonValue | null;
		/** Array with statuses */
		keywordsStatusCount?: Array<{
			/** The possible statuses for position checks are as follows: * **0** - The keyword is stored and ready for parsing. * **1** - The keyword has been sent for a position check (in progress). * **2** - The position check was completed successfully, and the data is available. * **3** - Error occurred… */
			status?: SerpstatJsonValue | null;
			/** Number of keywords with stated above status */
			count?: SerpstatJsonValue | null;
		}> | null;
		/** Task progress. Total keywords ratio in a task to the number of keywords with 2-4 status (percentage) */
		progress?: SerpstatJsonValue | null;
	};
};
