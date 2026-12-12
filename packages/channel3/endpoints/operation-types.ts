// Generated from Channel3's OpenAPI spec (https://api.trychannel3.com/openapi.json,
// fetched 2026-12-12); channel3-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type Channel3JsonValue =
	| null
	| boolean
	| number
	| string
	| Channel3JsonValue[]
	| { [key: string]: Channel3JsonValue | undefined };

export const CHANNEL3_OPERATION_IDS = [
	'brands.get',
	'brands.list',
	'brands.search',
	'categories.get',
	'categories.list',
	'categories.search',
	'collections.create',
	'collections.delete',
	'collections.get',
	'collections.list',
	'collections.update',
	'conversations.createTurn',
	'conversations.get',
	'conversations.revokeClientToken',
	'health.get',
	'priceTracking.listHistory',
	'priceTracking.listSubscriptions',
	'priceTracking.start',
	'priceTracking.stop',
	'products.browse',
	'products.createSticker',
	'products.findCommission',
	'products.findInImage',
	'products.findSimilar',
	'products.get',
	'products.lookup',
	'products.search',
	'products.searchByImage',
	'reporting.getUsage',
	'reporting.listClicks',
	'reporting.listTransactions',
	'reporting.submitFeedback',
	'reviews.list',
	'reviews.submit',
	'subscriptions.cancel',
	'subscriptions.create',
	'subscriptions.get',
	'subscriptions.list',
	'ucp.getBuyerProfile',
	'ucp.getCatalogProfile',
	'ucp.getCatalogProfileVersion',
	'websites.get',
	'websites.list',
	'websites.search',
] as const;

export type Channel3OperationId = (typeof CHANNEL3_OPERATION_IDS)[number];

export type Channel3AgeInput =
	| 'newborn'
	| 'infant'
	| 'toddler'
	| 'kids'
	| 'adult';

export type Channel3AngleUnitInput = '\u00b0';

/** Shared request config: locale, optional collection scope, and optional real-time offer refresh. */
export type Channel3BaseConfigInput = {
	/** ISO 639-1 language code. When unset, inferred from ``country`` (preferred) then ``currency``, defaulting to ``en``. */
	language?: Channel3LanguageCodeInput | null;
	/** ISO 3166-1 alpha-2 country code. When unset with ``currency`` also unset, inferred from ``language`` (e.g. ``fr`` → ``FR``), defaulting to ``US``. May stay unset for pan-region storefronts (e.g. ``currency=EUR`` with no specific country). */
	country?: Channel3CountryCodeInput | null;
	/** ISO 4217 currency code. When unset, inferred from ``country`` (e.g. ``GB`` → ``GBP``), defaulting to ``USD``. */
	currency?: Channel3CurrencyCodeInput | null;
	/** Preferred unit for length dimensions (length/width/height) in responses. A request dimension filter's unit for the field takes precedence; when neither is set, the merchant's stated unit is returned. */
	length_unit?: Channel3LengthUnitInput | null;
	/** Preferred unit for weight dimensions in responses. A request dimension filter's weight unit takes precedence; when neither is set, the merchant's stated unit is returned. */
	weight_unit?: Channel3WeightUnitInput | null;
	/** Optional saved collection to scope this request. Clauses are ORed. Within a clause, brand/website/category lists are ORed inside each list and ANDed across lists. Request filters further narrow results but cannot widen the collection scope. */
	collection_id?: string | null;
	/** Check each returned offer against the merchant's live site, waiting up to this many milliseconds (2000-10000). Offers whose page or variant is gone are dropped and offers found out of stock are returned as out of stock. Adds up to this much latency. Restricted: requests from accounts without… */
	offer_refresh_timeout_ms?: number | null;
};

/** Persisted clause with a stable server-minted id. */
export type Channel3CollectionClauseInput = {
	/** OR within this list (any slot). AND with the clause's other lists. OR against other clauses. */
	brand_ids?: Array<string> | null;
	/** Merchant ids; OR within this list (any matching offer). AND with the clause's other lists. Domains are accepted on write and stored as merchant ids. Also scopes displayed offers for products matched only by website-scoped clauses. */
	website_ids?: Array<string> | null;
	/** OR within this list. AND with the clause's other lists. */
	category_ids?: Array<string> | null;
	product_ids?: Array<string> | null;
	/** Clause-only; products missing a brand id still match. */
	exclude_brand_ids?: Array<string> | null;
	/** Clause-only; domains become ids; another offer keeps the product. */
	exclude_website_ids?: Array<string> | null;
	/** Clause-only; products missing category_ids still match. */
	exclude_category_ids?: Array<string> | null;
	/** Clause-only; canonical product ids dropped from this clause's matches. Does not count as scope on its own. */
	exclude_product_ids?: Array<string> | null;
	clause_id: string;
};

/** Clause payload for create / add_clauses (server mints clause_id). */
export type Channel3CollectionClauseInputInput = {
	/** OR within this list (any slot). AND with the clause's other lists. OR against other clauses. */
	brand_ids?: Array<string> | null;
	/** Merchant ids; OR within this list (any matching offer). AND with the clause's other lists. Domains are accepted on write and stored as merchant ids. Also scopes displayed offers for products matched only by website-scoped clauses. */
	website_ids?: Array<string> | null;
	/** OR within this list. AND with the clause's other lists. */
	category_ids?: Array<string> | null;
	product_ids?: Array<string> | null;
	/** Clause-only; products missing a brand id still match. */
	exclude_brand_ids?: Array<string> | null;
	/** Clause-only; domains become ids; another offer keeps the product. */
	exclude_website_ids?: Array<string> | null;
	/** Clause-only; products missing category_ids still match. */
	exclude_category_ids?: Array<string> | null;
	/** Clause-only; canonical product ids dropped from this clause's matches. Does not count as scope on its own. */
	exclude_product_ids?: Array<string> | null;
};

/** How tightly a product's colors must match the requested palette. */
export type Channel3ColorMatchInput = 'strict' | 'standard' | 'loose';

/** Offer condition. 'refurbished' is deprecated: rejected as a filter value, coerced to None on responses. */
export type Channel3ConditionInput = 'new' | 'used';

/** Partner-supplied context pinned to the top of a conversation thread. */
export type Channel3ConversationContextInput = {
	/** Who the conversation is with (profile, preferences, session facts). */
	user_context?: string | null;
	/** What platform or surface is hosting this conversation. */
	application_context?: string | null;
	/** Ask for plain-text replies. Tool prompts skip Markdown links and comparison tables. */
	disable_markdown?: boolean;
};

export type Channel3CountUnitInput = 'count';

/** ISO 3166-1 alpha-2 country code (plus the pan-region ``EU``). */
export type Channel3CountryCodeInput =
	| 'US'
	| 'GB'
	| 'EU'
	| 'AU'
	| 'CA'
	| 'IE'
	| 'DE'
	| 'AT'
	| 'FR'
	| 'BE'
	| 'IT'
	| 'ES'
	| 'NL'
	| 'SE'
	| 'FI'
	| 'PT'
	| 'CZ'
	| 'GR'
	| 'RO'
	| 'CH'
	| 'PL';

/** ISO 4217 currency code. */
export type Channel3CurrencyCodeInput =
	| 'USD'
	| 'CAD'
	| 'AUD'
	| 'GBP'
	| 'EUR'
	| 'SEK'
	| 'CZK'
	| 'RON'
	| 'CHF'
	| 'PLN';

export type Channel3DataRateUnitInput = 'Mbps' | 'Gbps' | 'MB/s' | 'GB/s';

export type Channel3FeedbackCategoryInput =
	| 'error_response'
	| 'performance'
	| 'incorrect_behavior'
	| 'data_issue'
	| 'documentation'
	| 'other';

export type Channel3FrequencyUnitInput = 'Hz' | 'kHz' | 'MHz' | 'GHz' | 'fps';

/** Product gender. 'unisex' is deprecated: coerced to None on input, never emitted. */
export type Channel3GenderInput = 'male' | 'female';

/** An image by URL. ``data:`` URIs are uploaded and rewritten server-side. */
export type Channel3ImagePartInput = {
	type?: 'image';
	url: string;
};

/** ISO 639-1 language code. */
export type Channel3LanguageCodeInput =
	| 'en'
	| 'de'
	| 'fr'
	| 'it'
	| 'es'
	| 'nl'
	| 'sv'
	| 'fi'
	| 'pt'
	| 'cs'
	| 'el'
	| 'ro'
	| 'pl';

export type Channel3LengthUnitInput = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type Channel3LuminousFluxUnitInput = 'lm';

/** The two availability values the public API emits on offers. Internal ``AvailabilityStatus`` values are collapsed to these via ``AvailabilityStatus.to_api()``. */
export type Channel3OfferAvailabilityStatusInput = 'InStock' | 'OutOfStock';

export type Channel3PowerUnitInput = 'W' | 'kW';

export type Channel3ProductSubscriptionStatusInput = 'active' | 'cancelled';

export type Channel3ReviewerInput = {
	/** Whether a human or an AI agent wrote this review. */
	type: Channel3ReviewerTypeInput;
	/** Name shown publicly with the review. Reviews without a name are shown as 'Anonymous reviewer'. */
	display_name?: string | null;
};

export type Channel3ReviewerTypeInput = 'human' | 'agent';

export type Channel3SaleInput = 'on_sale';

/** [Beta] Color filter wrapper. Holds required colors and optional match mode. */
export type Channel3SearchColorsFilterInput = {
	/** Colors required in matching products. Treated as an AND condition. */
	palette: Array<Channel3SearchFilterColorInput>;
	/** How tightly colors must match: 'strict', 'standard', or 'loose'. */
	match?: Channel3ColorMatchInput;
};

/** Search request config: ``BaseConfig`` plus ``mode``. */
export type Channel3SearchConfigInput = {
	/** ISO 639-1 language code. When unset, inferred from ``country`` (preferred) then ``currency``, defaulting to ``en``. */
	language?: Channel3LanguageCodeInput | null;
	/** ISO 3166-1 alpha-2 country code. When unset with ``currency`` also unset, inferred from ``language`` (e.g. ``fr`` → ``FR``), defaulting to ``US``. May stay unset for pan-region storefronts (e.g. ``currency=EUR`` with no specific country). */
	country?: Channel3CountryCodeInput | null;
	/** ISO 4217 currency code. When unset, inferred from ``country`` (e.g. ``GB`` → ``GBP``), defaulting to ``USD``. */
	currency?: Channel3CurrencyCodeInput | null;
	/** Preferred unit for length dimensions (length/width/height) in responses. A request dimension filter's unit for the field takes precedence; when neither is set, the merchant's stated unit is returned. */
	length_unit?: Channel3LengthUnitInput | null;
	/** Preferred unit for weight dimensions in responses. A request dimension filter's weight unit takes precedence; when neither is set, the merchant's stated unit is returned. */
	weight_unit?: Channel3WeightUnitInput | null;
	/** Optional saved collection to scope this request. Clauses are ORed. Within a clause, brand/website/category lists are ORed inside each list and ANDed across lists. Request filters further narrow results but cannot widen the collection scope. */
	collection_id?: string | null;
	/** Check each returned offer against the merchant's live site, waiting up to this many milliseconds (2000-10000). Offers whose page or variant is gone are dropped and offers found out of stock are returned as out of stock. Adds up to this much latency. Restricted: requests from accounts without… */
	offer_refresh_timeout_ms?: number | null;
	/** Search strategy. `default` (recommended) combines lexical + semantic search and is right for most use cases. `keyword` is lexical only — use it for real-time, low-latency needs like ad targeting. `agentic` uses an LLM to plan multiple structured sub-searches for complex queries, with higher… */
	mode?: Channel3SearchModeInput;
};

/** A single color requirement for the color filter. */
export type Channel3SearchFilterColorInput = {
	/** sRGB hex string, e.g. '#a1b2c3' */
	hex: string;
	/** Percentage of color, where 1.0 is 100% */
	percentage?: number | null;
};

/** Physical-dimension range filters, matched against the same offer. Matching products have at least one offer satisfying every provided range (alongside any locale/price/availability filters). Values are compared with a small relative tolerance. An offer with no dimension data for a filtered field… */
export type Channel3SearchFilterDimensionsInput = {
	length?: Channel3SearchFilterLengthDimensionInput | null;
	width?: Channel3SearchFilterLengthDimensionInput | null;
	height?: Channel3SearchFilterLengthDimensionInput | null;
	weight?: Channel3SearchFilterWeightDimensionInput | null;
};

export type Channel3SearchFilterLengthDimensionInput = {
	/** Minimum value, in `unit`. Inclusive. */
	min?: number | null;
	/** Maximum value, in `unit`. Inclusive. */
	max?: number | null;
	/** Unit that min/max are expressed in */
	unit: Channel3LengthUnitInput;
};

/** Inclusive range on a numeric attribute, matched against one offer. */
export type Channel3SearchFilterNumericAttributeInput = {
	/** Minimum value, in `unit`. Inclusive. */
	min?: number | null;
	/** Maximum value, in `unit`. Inclusive. */
	max?: number | null;
	/** Unit that min/max are expressed in: one of the attribute's Category Detail `units`. Omit for a unitless attribute (one whose `units` is empty). */
	unit?:
		| (
				| Channel3LengthUnitInput
				| Channel3VolumeUnitInput
				| Channel3WeightUnitInput
				| Channel3CountUnitInput
				| Channel3TemperatureUnitInput
				| Channel3PowerUnitInput
				| Channel3LuminousFluxUnitInput
				| Channel3TimeUnitInput
				| Channel3DataRateUnitInput
				| Channel3FrequencyUnitInput
				| Channel3AngleUnitInput
				| Channel3SoundLevelUnitInput
		  )
		| null;
};

/** Price filter for search. Values are inclusive. */
export type Channel3SearchFilterPriceInput = {
	/** Minimum price, in dollars and cents */
	min_price?: number | null;
	/** Maximum price, in dollars and cents */
	max_price?: number | null;
};

export type Channel3SearchFilterWeightDimensionInput = {
	/** Minimum value, in `unit`. Inclusive. */
	min?: number | null;
	/** Maximum value, in `unit`. Inclusive. */
	max?: number | null;
	/** Unit that min/max are expressed in */
	unit: Channel3WeightUnitInput;
};

/** Search filters for the search API. */
export type Channel3SearchFiltersInput = {
	/** If provided, only products from these brands will be returned */
	brand_ids?: Array<string> | null;
	gender?: Channel3GenderInput | null;
	/** Offer conditions to match (OR). Defaults to ['new'], which also matches offers whose condition is unknown. Pass every value to disable condition filtering. */
	conditions?: Array<Channel3ConditionInput>;
	/** Filter by age group. Age-agnostic products are treated as adult products. */
	age?: Array<Channel3AgeInput> | null;
	/** If provided, only products within this price range will be returned */
	price?: Channel3SearchFilterPriceInput | null;
	/** Offer availability statuses to match (OR). Defaults to ['InStock']. An offer with no availability data counts as 'InStock'. Pass every value to disable availability filtering. */
	availability?: Array<Channel3OfferAvailabilityStatusInput>;
	/** If 'on_sale', only products with at least one on-sale offer (priced below its compare-at price) for the requested locale are returned. If omitted, no filter. */
	sale?: Channel3SaleInput | null;
	/** If provided, only products from these websites will be returned. Accepts website IDs or domains (e.g. "nike.com"). */
	website_ids?: Array<string> | null;
	/** If provided, only products from these categories will be returned. Accepts category slugs. Categories that do not exist, or that are not available for search, are rejected with a 422. */
	category_ids?: Array<string> | null;
	/** If provided, products from these brands will be excluded from the results */
	exclude_brand_ids?: Array<string> | null;
	/** If provided, products from these websites will be excluded from the results. Accepts website IDs or domains (e.g. "nike.com"). */
	exclude_website_ids?: Array<string> | null;
	/** If provided, products in these categories (or their descendants) will be excluded from the results. Accepts category slugs. Categories that do not exist are rejected with a 422. */
	exclude_category_ids?: Array<string> | null;
	/** [Beta: filter is experimental and may be changed] If provided, find products containing all of these colors. */
	colors?: Channel3SearchColorsFilterInput | null;
	/** If provided, only products matching these key/value constraints will be returned. Keys are attribute handles (e.g. 'color', 'material') and values are lists of allowed values (OR within a key, AND across keys). When a category filter is also supplied, all keys must be valid attributes of at… */
	attributes?: Record<string, Array<string>> | null;
	/** Deprecated: filter on the `overall-length`, `overall-width`, `overall-height` and `overall-weight` keys of `numeric_attributes` instead. If provided, only products with at least one offer whose physical dimensions satisfy every given range will be returned. Offer dimensions in responses are… */
	dimensions?: Channel3SearchFilterDimensionsInput | null;
	/** If provided, only products with at least one offer within every given range will be returned, and only those offers are included. Keys are numeric attribute handles (Category Detail attributes of type 'numeric'). Values are an inclusive min/max in `unit`, e.g. {"screen-size": {"max": 15, "unit":… */
	numeric_attributes?: Record<
		string,
		Channel3SearchFilterNumericAttributeInput
	> | null;
	/** If true, only products with a sticker image (a non-null `sticker_url`) will be returned. */
	requires_sticker?: boolean;
};

/** Search strategy. ``default`` (recommended) combines lexical and semantic search and is the right choice for most use cases. ``keyword`` runs lexical search only — use it for real-time, low-latency needs such as ad targeting. ``agentic`` uses an LLM to plan multiple structured sub-searches for… */
export type Channel3SearchModeInput = 'keyword' | 'default' | 'agentic';

/** One effective selection on a product, post server-side relaxation. */
export type Channel3SelectedOptionInput = {
	/** The name of the selected option (e.g. 'Color', 'Size') */
	name: string;
	/** The display value of the selected option (e.g. 'Blue', 'XL') */
	label: string;
};

export type Channel3SoundLevelUnitInput = 'dB';

export type Channel3TemperatureUnitInput = '\u00b0F' | '\u00b0C' | 'K';

export type Channel3TextPartInput = {
	type?: 'text';
	text: string;
};

export type Channel3TimeUnitInput = 'min' | 'h' | 'day' | 'year';

export type Channel3UserMessageInput = {
	role?: 'user';
	parts?: Array<Channel3TextPartInput | Channel3ImagePartInput>;
};

export type Channel3VolumeUnitInput =
	| 'ml'
	| 'l'
	| 'fl oz'
	| 'qt'
	| 'gal'
	| 'cu ft';

export type Channel3WeightUnitInput = 'mg' | 'g' | 'kg' | 'oz' | 'lb';

export type Channel3Age = string;

export type Channel3AngleUnit = string;

/** Product image type classification for API responses. */
export type Channel3ApiProductImageType = string;

export type Channel3AssistantMessage = {
	role?: string | null;
	parts?: Array<Channel3TextPart | Channel3ToolPart> | null;
	/** Tap-ready follow-up messages offered after this reply. */
	suggestions?: Array<string> | null;
};

export type Channel3Brand = {
	id?: string | null;
	name?: string | null;
	logo_url?: string | null;
	description?: string | null;
	/** The maximum commission rate for the brand in the requested country (default 'US'), as a percentage */
	best_commission_rate?: number | null;
};

/** Client-facing catalog tool result shown on the stream and on ``ToolPart``. */
export type Channel3CatalogDisplayPayload = {
	products?: Array<Channel3Product> | null;
	things?: Array<Channel3CatalogThingGroup> | null;
	next_page_token?: string | null;
	api_call_id?: string | null;
	out_of_scope?: boolean | null;
};

/** One detected object from find-products-in-image and its catalog matches. */
export type Channel3CatalogThingGroup = {
	thing?: string | null;
	matches?: Array<Channel3Product> | null;
};

export type Channel3CatalogToolError = {
	error?: string | null;
	is_error?: boolean | null;
	products?: Array<Channel3Product> | null;
};

/** Full category representation used in detail responses. */
export type Channel3Category = {
	/** URL-friendly slug (e.g. 'sofas') */
	slug?: string | null;
	/** Human-readable category title */
	title?: string | null;
	/** Hierarchical path as a structured list, root first; the last entry is this category itself */
	path?: Array<Channel3CategoryRef> | null;
	/** Whether this category has subcategories */
	has_children?: boolean | null;
	/** Natural-language description of products in this category */
	description?: string | null;
	/** Direct subcategories only (one level) */
	children?: Array<Channel3CategoryRef> | null;
	/** Structured attributes applicable to this category, with their allowed values. Enum attributes are usable as keys in `SearchFilters.attributes`, numeric ones in `SearchFilters.numeric_attributes`. Includes the variant axes ('color', 'size', 'shoe-size') where the category defines them; those… */
	attributes?: Array<Channel3CategoryAttribute> | null;
};

/** A structured attribute (e.g. Color, Size) applicable to a category. */
export type Channel3CategoryAttribute = {
	/** URL-friendly identifier (e.g. 'color', 'frame-color') */
	slug?: string | null;
	/** Human-readable attribute name (e.g. 'Color') */
	name?: string | null;
	/** Allowed values for this attribute. May be empty when no enumerated value set is defined. */
	values?: Array<string> | null;
	/** 'enum' attributes filter with `SearchFilters.attributes` on `values`; 'numeric' attributes filter with `SearchFilters.numeric_attributes` using one of `units`. */
	type?: string | null;
	/** Kind of measurement a numeric attribute holds (e.g. 'length', 'volume'); null for enum attributes. */
	subtype?: Channel3MeasurementDimension | null;
	/** Units a numeric attribute's range can be stated in; null for enum attributes. */
	units?: Array<
		| Channel3LengthUnit
		| Channel3VolumeUnit
		| Channel3WeightUnit
		| Channel3CountUnit
		| Channel3TemperatureUnit
		| Channel3PowerUnit
		| Channel3LuminousFluxUnit
		| Channel3TimeUnit
		| Channel3DataRateUnit
		| Channel3FrequencyUnit
		| Channel3AngleUnit
		| Channel3SoundLevelUnit
	> | null;
};

/** Lean reference to a category, used in path and children arrays. */
export type Channel3CategoryRef = {
	/** URL-friendly slug (e.g. 'sofas') */
	slug?: string | null;
	/** Human-readable category title */
	title?: string | null;
};

/** Lean category representation used in search hits and list rows. */
export type Channel3CategorySummary = {
	/** URL-friendly slug (e.g. 'sofas') */
	slug?: string | null;
	/** Human-readable category title */
	title?: string | null;
	/** Hierarchical path as a structured list, root first; the last entry is this category itself */
	path?: Array<Channel3CategoryRef> | null;
	/** Whether this category has subcategories */
	has_children?: boolean | null;
};

/** A single click event. */
export type Channel3Click = {
	/** Click event ID. */
	id?: string | null;
	/** When the click occurred, returned with a UTC offset (Z). */
	timestamp?: string | null;
	/** Partner-supplied user identifier from the buy URL, if provided. */
	user_id?: string | null;
	/** Matched product, if known. */
	product?: Channel3ReportingProduct | null;
	/** Click city, if available. */
	city?: string | null;
	/** Click country, if available. */
	country?: string | null;
};

/** Paginated clicks for a vendor over a date range. */
export type Channel3ClicksResponse = {
	summary?: Channel3ClicksSummary | null;
	items?: Array<Channel3Click> | null;
	/** Current page (1-indexed). */
	page?: number | null;
	/** Page size. */
	limit?: number | null;
	/** Total matching clicks in the date range. */
	total_count?: number | null;
	/** Whether more pages are available. */
	has_more?: boolean | null;
	/** Inclusive start of the resolved query window. */
	start_date?: string | null;
	/** Inclusive end of the resolved query window. */
	end_date?: string | null;
};

/** Aggregate click stats for the requested date range. */
export type Channel3ClicksSummary = {
	/** Total clicks in the date range. */
	total_clicks?: number | null;
};

/** Persisted clause with a stable server-minted id. */
export type Channel3CollectionClause = {
	/** OR within this list (any slot). AND with the clause's other lists. OR against other clauses. */
	brand_ids?: Array<string> | null;
	/** Merchant ids; OR within this list (any matching offer). AND with the clause's other lists. Domains are accepted on write and stored as merchant ids. Also scopes displayed offers for products matched only by website-scoped clauses. */
	website_ids?: Array<string> | null;
	/** OR within this list. AND with the clause's other lists. */
	category_ids?: Array<string> | null;
	product_ids?: Array<string> | null;
	/** Clause-only; products missing a brand id still match. */
	exclude_brand_ids?: Array<string> | null;
	/** Clause-only; domains become ids; another offer keeps the product. */
	exclude_website_ids?: Array<string> | null;
	/** Clause-only; products missing category_ids still match. */
	exclude_category_ids?: Array<string> | null;
	/** Clause-only; canonical product ids dropped from this clause's matches. Does not count as scope on its own. */
	exclude_product_ids?: Array<string> | null;
	clause_id?: string | null;
};

export type Channel3CollectionResponse = {
	collection_id?: string | null;
	name?: string | null;
	description?: string | null;
	user_id?: string | null;
	clauses?: Array<Channel3CollectionClause> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** Offer condition. 'refurbished' is deprecated: rejected as a filter value, coerced to None on responses. */
export type Channel3Condition = string;

/** Partner-supplied context pinned to the top of a conversation thread. */
export type Channel3ConversationContext = {
	/** Who the conversation is with (profile, preferences, session facts). */
	user_context?: string | null;
	/** What platform or surface is hosting this conversation. */
	application_context?: string | null;
	/** Ask for plain-text replies. Tool prompts skip Markdown links and comparison tables. */
	disable_markdown?: boolean | null;
};

/** Thread metadata plus one page of its message history. */
export type Channel3ConversationDetail = {
	id?: string | null;
	created_at?: number | null;
	user_id?: string | null;
	context?: Channel3ConversationContext | null;
	items?: Array<Channel3UserMessage | Channel3AssistantMessage> | null;
	/** Pass as ``cursor`` to fetch the next page. Null when no more items. */
	next_cursor?: string | null;
	has_more?: boolean | null;
};

export type Channel3CountUnit = string;

/** ISO 3166-1 alpha-2 country code (plus the pan-region ``EU``). */
export type Channel3CountryCode = string;

/** ISO 4217 currency code. */
export type Channel3CurrencyCode = string;

export type Channel3DataRateUnit = string;

export type Channel3DetectedThing = {
	/** Visual noun used for detection, e.g. 'desk'. */
	thing?: string | null;
	/** Axis-aligned box [x1, y1, x2, y2] in `image_size` pixels. */
	bbox?: Array<number> | null;
	/** Category slugs applied to this thing's catalog search. Same values as `filters.category_ids` on `/v1/search`. */
	category_ids?: Array<string> | null;
	/** Gender filter applied to this thing's catalog search, same values as `filters.gender` on `/v1/search`. Taken from the visual noun's wearer when present. */
	gender?: Channel3Gender | null;
	/** Catalog matches for this thing, descending score. */
	matches?: Array<Channel3Product> | null;
	/** With `return_masks`: one mask per physical object, several when the thing is a pair (e.g. two shoes). */
	masks?: Array<Channel3ThingMask> | null;
};

/** Physical dimensions of a product offer. Members are null when unknown. Values are standardized to the supported unit set; a merchant-stated value whose unit is not one of those units is omitted rather than shown. */
export type Channel3Dimensions = {
	length?: Channel3LengthDimension | null;
	width?: Channel3LengthDimension | null;
	height?: Channel3LengthDimension | null;
	weight?: Channel3WeightDimension | null;
};

export type Channel3FeedbackResponse = {
	feedback_id?: string | null;
	status?: string | null;
	created_at?: string | null;
};

export type Channel3FindProductsInImageResponse = {
	things?: Array<Channel3DetectedThing> | null;
	/** [width, height] of the image the boxes are relative to. */
	image_size?: Array<number> | null;
};

export type Channel3FrequencyUnit = string;

/** Product gender. 'unisex' is deprecated: coerced to None on input, never emitted. */
export type Channel3Gender = string;

/** An image by URL. ``data:`` URIs are uploaded and rewritten server-side. */
export type Channel3ImagePart = {
	type?: string | null;
	url?: string | null;
};

export type Channel3ImageSearchInput = {
	image_url?: string | null;
	query?: string | null;
};

/** ISO 639-1 language code. */
export type Channel3LanguageCode = string;

/** A length measurement, in one of the supported length units. */
export type Channel3LengthDimension = {
	number?: number | null;
	/** The unit from the request's dimension filters when one was given (the value is converted to it); otherwise the unit the merchant stated. */
	unit?: Channel3LengthUnit | null;
};

export type Channel3LengthUnit = string;

/** Response from the /v1/lookup endpoint. */
export type Channel3LookupResponse = {
	product?: Channel3Product | null;
};

export type Channel3LuminousFluxUnit = string;

/** A binary mask as COCO uncompressed run-length encoding. */
export type Channel3MaskRle = {
	/** Mask resolution as [height, width]. */
	size?: Array<number> | null;
	/** Space-separated column-major run lengths alternating 0 and 1, starting with a 0-run. */
	counts?: string | null;
};

/** Unit dimensions a numeric attribute can measure; each has a ``_MEASUREMENT_SCALES`` entry. */
export type Channel3MeasurementDimension = string;

export type Channel3MonetizeOffer = {
	/** buy.trychannel3.com deeplink. Clicks are tracked and routed through the highest-paying affiliate network for the merchant. */
	url?: string | null;
	/** Merchant domain, e.g. nordstrom.com */
	domain?: string | null;
	/** Maximum post-take-rate commission for the merchant, as a decimal (0.05 = 5%). 'Max' because the realized rate may be lower. */
	max_commission_rate?: number | null;
};

/** Response from the /v1/monetize endpoint — just the list of offers. */
export type Channel3MonetizeResponse = {
	/** Monetizable offers, sorted by max_commission_rate descending. */
	offers?: Array<Channel3MonetizeOffer> | null;
};

/** An amount of money in a currency. */
export type Channel3Money = {
	/** Amount in the given currency. */
	amount?: number | null;
	/** ISO 4217 currency code, like USD, EUR or GBP. */
	currency?: string | null;
};

/** The two availability values the public API emits on offers. Internal ``AvailabilityStatus`` values are collapsed to these via ``AvailabilityStatus.to_api()``. */
export type Channel3OfferAvailabilityStatus = string;

/** A form of refund a merchant offers for a return. */
export type Channel3OfferRefundType = string;

/** A way a shopper can send a return back to the merchant. */
export type Channel3OfferReturnMethod = string;

/** One set of return terms the merchant offers in the offer's market. */
export type Channel3OfferReturnOption = {
	/** Return window, in days as stated by the merchant (business or calendar days are not distinguished). Null when not stated. */
	window_days?: number | null;
	/** Whether returns under these terms cost the shopper nothing. Null when not stated. */
	free?: boolean | null;
	/** Return shipping fee charged to the shopper. Null when not stated, or not stated in the offer's currency. */
	return_fee?: Channel3Money | null;
	/** Restocking fee in percentage points of the item price (15 means 15%). Null when not stated. */
	restocking_fee_percent?: number | null;
	/** Restocking fee as a fixed amount. Null when not stated, or not stated in the offer's currency. */
	restocking_fee_amount?: Channel3Money | null;
	/** Forms of refund offered. Empty when not stated. */
	refund_types?: Array<Channel3OfferRefundType> | null;
	/** Ways the shopper can send the item back. Empty when not stated. */
	return_methods?: Array<Channel3OfferReturnMethod> | null;
};

/** The merchant's return terms for this offer's market, summarized from its published policies. */
export type Channel3OfferReturnPolicy = {
	/** Whether the merchant accepts returns. */
	accepted?: boolean | null;
	/** Shortest stated return window, in days as stated by the merchant (business or calendar days are not distinguished). Null when not stated. */
	window_days?: number | null;
	/** Whether returns are accepted with no time limit. */
	window_unlimited?: boolean | null;
	/** Whether returns cost the shopper nothing: false when any stated terms charge a fee. Null when not stated. */
	free?: boolean | null;
	/** Highest stated return shipping fee. Null when not stated, or not stated in the offer's currency. */
	return_fee?: Channel3Money | null;
	/** True when the merchant states a restocking fee. False when none is stated. */
	restocking_fee?: boolean | null;
	/** Forms of refund offered under every set of terms. Empty when not stated or not shared by every set of terms. */
	refund_types?: Array<Channel3OfferRefundType> | null;
	/** Ways to send the item back offered under every set of terms. Empty when not stated or not shared by every set of terms. */
	return_methods?: Array<Channel3OfferReturnMethod> | null;
	/** Each distinct set of return terms, shortest window first. */
	options?: Array<Channel3OfferReturnOption> | null;
};

/** One shipping service the merchant offers in the offer's market. */
export type Channel3OfferShippingOption = {
	/** Service name as the merchant states it, like Standard or Express. Null when not stated. */
	name?: string | null;
	/** Cost of this service in the offer's currency. Null when not stated, or not stated in the offer's currency. */
	cost?: Channel3Money | null;
	/** Order value at which this service ships free; 0 when it always ships free. Null when not stated, or not stated in the offer's currency. */
	free_minimum?: Channel3Money | null;
	/** Upper bound of this service's stated transit time, in days as stated by the merchant (business or calendar days are not distinguished), excluding handling. Null when not stated. */
	delivery_days_max?: number | null;
	/** Lower bound of this service's stated transit time, in days as stated by the merchant (business or calendar days are not distinguished), excluding handling, rounded down to whole days; 0 when the stated minimum is under a day. Null when the merchant states no range or the range cannot be read. */
	delivery_days_min?: number | null;
};

/** The merchant's shipping terms for this offer's market, summarized from its published policies. */
export type Channel3OfferShippingPolicy = {
	/** Lowest order value at which a shipping option is free; 0 when shipping is always free. Null when no free-shipping threshold is known in the offer's currency. */
	free_shipping_minimum?: Channel3Money | null;
	/** Lowest paid shipping rate the merchant states, in the offer's currency. Null when standard shipping is always free, or no rate is stated in the offer's currency. */
	shipping_cost?: Channel3Money | null;
	/** Upper bound of the slowest service's stated transit time, in days as stated by the merchant (business or calendar days are not distinguished), excluding handling. Null when not stated. */
	delivery_days_max?: number | null;
	/** Lowest upper bound of stated transit time across services, in days as stated by the merchant (business or calendar days are not distinguished), excluding handling. Null when not stated. */
	fastest_delivery_days?: number | null;
	/** Shipping services, standard service first, then by transit time. */
	options?: Array<Channel3OfferShippingOption> | null;
};

/** One value of one variant option (e.g. 'Blue' under 'Color') */
export type Channel3OptionValue = {
	/** The display value of the option value (e.g. 'Blue') */
	label?: string | null;
	/** Whether the option value exists on the product, or is a configuration only present on another variant of the same product. For example, a shirt that comes in multiple colors, but only one color is available in Size XL. */
	exists?: boolean | null;
	/** The availability status of the option value. None when returned on search results, hydrated only on get product detail requests. */
	available?: Channel3OfferAvailabilityStatus | null;
	/** For options that reference different products, this is the URL of the thumbnail image for the option value. E.g., a shoe that comes in multiple colors will have an OptionValue for each color with a thumbnail_url set. */
	thumbnail_url?: string | null;
	/** The product id that represents this value. Variants that point to different products will have this field set, as well as thumbnail_url for displaying selector icons. */
	product_id?: string | null;
};

export type Channel3PaginatedCollectionsResponse = {
	items?: Array<Channel3CollectionResponse> | null;
	next_page_token?: string | null;
};

export type Channel3PaginatedListBrandsResponse = {
	/** List of brands */
	items?: Array<Channel3Brand> | null;
	/** Cursor to fetch the next page of results. Null if no more results. */
	next_cursor?: string | null;
};

export type Channel3PaginatedListCategoriesResponse = {
	/** Categories in this page */
	items?: Array<Channel3CategorySummary> | null;
	/** 1-indexed page number returned */
	page?: number | null;
	/** Number of items per page */
	page_size?: number | null;
	/** Total number of categories matching the query */
	total?: number | null;
};

export type Channel3PaginatedListWebsitesResponse = {
	/** List of websites */
	items?: Array<Channel3Website> | null;
	/** Cursor to fetch the next page of results. Null if no more results. */
	next_cursor?: string | null;
};

export type Channel3PaginatedProductReviewsResponse = {
	items?: Array<Channel3ProductReviewResponse> | null;
	next_cursor?: string | null;
};

export type Channel3PaginatedProductSubscriptionsResponse = {
	items?: Array<Channel3ProductSubscriptionResponse> | null;
	next_cursor?: string | null;
};

export type Channel3PaginatedSubscriptionsResponse = {
	items?: Array<Channel3SubscriptionResponse> | null;
	next_cursor?: string | null;
};

export type Channel3PowerUnit = string;

export type Channel3Price = {
	/** The current price of the product, including any discounts. */
	price?: number | null;
	/** The original price of the product before any discounts. */
	compare_at_price?: number | null;
	/** The currency code of the product, like USD, EUR, GBP, etc. */
	currency?: string | null;
};

export type Channel3PriceHistoryPoint = {
	timestamp?: string | null;
	price?: number | null;
	currency?: string | null;
};

export type Channel3PriceHistoryResponse = {
	canonical_product_id?: string | null;
	product_title?: string | null;
	history?: Array<Channel3PriceHistoryPoint> | null;
	statistics?: Channel3PriceStatistics | null;
};

export type Channel3PriceStatistics = {
	mean?: number | null;
	std_dev?: number | null;
	min_price?: number | null;
	max_price?: number | null;
	current_price?: number | null;
	current_status?: Channel3PriceStatus | null;
	currency?: string | null;
};

export type Channel3PriceStatus = string;

/** Product with detailed information. */
export type Channel3Product = {
	id?: string | null;
	title?: string | null;
	description?: string | null;
	/** Ordered list of brands. */
	brands?: Array<Channel3ProductBrand> | null;
	images?: Array<Channel3ProductImage> | null;
	/** The single category this product belongs to, as a structured `CategorySummary` (slug, title, path, has_children). */
	category?: Channel3CategorySummary | null;
	gender?: Channel3Gender | null;
	/** Target age group. Age-agnostic products are typically returned as 'adult'. */
	age?: Channel3Age | null;
	materials?: Array<string> | null;
	key_features?: Array<string> | null;
	/** Colors of the product's sticker (else its cleaned main image), ordered by pixel share (descending). */
	colors?: Array<Channel3ProductColor> | null;
	/** Square transparent-background image of the product, suited to variant pickers. Null when the product has no qualifying image. */
	sticker_url?: string | null;
	/** All merchant offers for this product in the requested locale. */
	offers?: Array<Channel3ProductOffer> | null;
	/** Variant interaction state — options, selected. Absent when the product has no variations. */
	variants?: Channel3Variants | null;
	/** Structured attributes extracted for this product, keyed by attribute handle (e.g. 'color', 'material'). Values are the canonical allowed values for that handle. */
	structured_attributes?: Record<string, Array<string>> | null;
	/** Cross-merchant rating rollup. Null when no merchant has a usable product rating. */
	ratings?: Channel3ProductRatings | null;
};

export type Channel3ProductBrand = {
	id?: string | null;
	name?: string | null;
};

/** A color of the cleaned main product image; visual share, not composition or the Color variant axis. */
export type Channel3ProductColor = {
	/** sRGB hex string, e.g. '#a1b2c3' */
	hex?: string | null;
	/** Fraction of foreground pixels in [0, 1]; 1.0 is 100%. */
	percentage?: number | null;
};

export type Channel3ProductIdsInput = {
	product_ids?: Array<string> | null;
};

/** Product image with metadata. */
export type Channel3ProductImage = {
	url?: string | null;
	/** Background-removed square image on Channel3 CDN when available. Use for product grids; ``url`` is the regular hosted shot. */
	cleaned_url?: string | null;
	is_main_image?: boolean | null;
	shot_type?: Channel3ApiProductImageType | null;
	alt_text?: string | null;
};

export type Channel3ProductOffer = {
	url?: string | null;
	domain?: string | null;
	price?: Channel3Price | null;
	availability?: Channel3OfferAvailabilityStatus | null;
	/** Condition of this merchant offer (new or used). Null when condition is unknown. */
	condition?: Channel3Condition | null;
	/** The maximum commission rate for the merchant, as a decimal fraction: 0 is no commission, 0.5 is 50% commission. 'Max' because the actual commission rate may be lower due to vendor-specific affiliate rules. */
	max_commission_rate?: number | null;
	/** Deprecated: read the `overall-length`, `overall-width`, `overall-height` and `overall-weight` attributes in the product's `structured_attributes` instead. Physical dimensions of this offer. Null when unknown. */
	dimensions?: Channel3Dimensions | null;
	/** The merchant's shipping terms for this offer. Returned by /v1/search and /v1/products/{id}. Null on other endpoints and when the merchant's terms are unknown. */
	shipping_policy?: Channel3OfferShippingPolicy | null;
	/** The merchant's return terms for this offer. Returned by /v1/search and /v1/products/{id}. Null on other endpoints and when the merchant's terms are unknown. */
	return_policy?: Channel3OfferReturnPolicy | null;
};

/** Count-weighted rating rollup across merchants that sell this product. */
export type Channel3ProductRatings = {
	/** Average on a 0–5 scale, weighted by each merchant's review count. */
	value?: number | null;
	/** Total review count after collapsing identical merchant pools. */
	count?: number | null;
	/** Distinct merchant rating pools that contributed. */
	source_count?: number | null;
};

export type Channel3ProductReviewResponse = {
	id?: string | null;
	product_id?: string | null;
	rating?: number | null;
	review_text?: string | null;
	reviewer?: Channel3Reviewer | null;
	created_at?: string | null;
};

/** A product subscription's scope and lifecycle state. */
export type Channel3ProductSubscriptionResponse = {
	subscription_id?: string | null;
	/** The product subscribed to. Differs from the requested `product_id` when the selection picked another product. */
	product_id?: string | null;
	events?: Array<string> | null;
	domains?: Array<string> | null;
	/** The variant the subscription watches, including the values that identify the product itself (e.g. its color); null when nothing is pinned. */
	selection?: Array<Channel3StoredSelection> | null;
	locale?: Channel3WebhookLocale | null;
	/** Lifecycle status: "active" or "cancelled" */
	status?: Channel3ProductSubscriptionStatus | null;
	created_at?: string | null;
};

export type Channel3ProductSubscriptionStatus = string;

/** Vendor-facing transaction status (approved is surfaced as pending). */
export type Channel3PublicTransactionStatus = string;

/** Compact product reference on click/transaction items. */
export type Channel3ReportingProduct = {
	/** Canonical product ID. */
	id?: string | null;
	/** Product title. */
	title?: string | null;
	/** Product image URL. */
	image_url?: string | null;
};

export type Channel3Reviewer = {
	/** Whether a human or an AI agent wrote this review. */
	type?: Channel3ReviewerType | null;
	/** Name shown publicly with the review. Reviews without a name are shown as 'Anonymous reviewer'. */
	display_name?: string | null;
};

export type Channel3ReviewerType = string;

export type Channel3SearchBrandsResponse = {
	/** Brands matching the query, ordered by relevance. */
	brands?: Array<Channel3Brand> | null;
};

export type Channel3SearchCategoriesResponse = {
	/** Categories matching the query, ordered by relevance. */
	categories?: Array<Channel3CategorySummary> | null;
};

export type Channel3SearchProductsInput = {
	query?: string | null;
};

/** v1 paginated search response. */
export type Channel3SearchResponse = {
	products?: Array<Channel3Product> | null;
	/** Token to fetch the next page. Null when no more results. */
	next_page_token?: string | null;
};

export type Channel3SearchWebsitesResponse = {
	/** Websites matching the query, ordered by relevance. */
	websites?: Array<Channel3Website> | null;
};

/** One effective selection on a product, post server-side relaxation. */
export type Channel3SelectedOption = {
	/** The name of the selected option (e.g. 'Color', 'Size') */
	name?: string | null;
	/** The display value of the selected option (e.g. 'Blue', 'XL') */
	label?: string | null;
};

export type Channel3SimilarProductsInput = {
	product_ids?: Array<string> | null;
	query?: string | null;
};

export type Channel3SoundLevelUnit = string;

export type Channel3StickerResponse = {
	/** Channel3 product ID the sticker shows. */
	product_id?: string | null;
	/** Square transparent-background WebP of the product. */
	sticker_url?: string | null;
};

/** One selected option value (e.g. Size = L); `value_key` is the standardized identifier for the value, or the page label itself for a page selection. */
export type Channel3StoredSelection = {
	name?: string | null;
	label?: string | null;
	value_key?: string | null;
};

export type Channel3SubscriptionResponse = {
	canonical_product_id?: string | null;
	subscription_status?: Channel3SubscriptionStatus | null;
	created_at?: string | null;
};

export type Channel3SubscriptionStatus = string;

export type Channel3TemperatureUnit = string;

export type Channel3TextPart = {
	type?: string | null;
	text?: string | null;
};

/** One object's segmentation mask over its box. */
export type Channel3ThingMask = {
	/** Box [x1, y1, x2, y2] in `image_size` pixels the mask covers. */
	bbox?: Array<number> | null;
	/** COCO uncompressed RLE at the detector's resolution; stretch `size` [h, w] onto `bbox`. */
	rle?: Channel3MaskRle | null;
};

export type Channel3TimeUnit = string;

/** One catalog tool call and its display payload from an assistant turn. */
export type Channel3ToolPart = {
	type?: string | null;
	tool_call_id?: string | null;
	tool_name?: string | null;
	input?:
		| (
				| Channel3SearchProductsInput
				| Channel3ProductIdsInput
				| Channel3UrlLookupInput
				| Channel3ImageSearchInput
				| Channel3SimilarProductsInput
		  )
		| null;
	output?: (Channel3CatalogDisplayPayload | Channel3CatalogToolError) | null;
};

/** A single CPA transaction. */
export type Channel3Transaction = {
	/** Transaction ID. */
	id?: string | null;
	/** Order amount in the transaction currency. */
	order_amount?: number | null;
	/** Vendor net commission (after Channel3 take rate). */
	commission_amount?: number | null;
	/** pending (includes network-approved) or paid. */
	status?: Channel3PublicTransactionStatus | null;
	/** Purchase timestamp, returned with a UTC offset (Z). */
	purchased_at?: string | null;
	/** Partner-supplied user identifier from the originating click, if provided. */
	user_id?: string | null;
	/** Matched product, if known. */
	product?: Channel3ReportingProduct | null;
	/** Brand name, if known. */
	brand_name?: string | null;
	/** Purchase city, if available. */
	city?: string | null;
	/** Purchase country, if available. */
	country?: string | null;
};

/** Paginated transactions for a vendor over a date range. */
export type Channel3TransactionsResponse = {
	summary?: Channel3TransactionsSummary | null;
	items?: Array<Channel3Transaction> | null;
	/** Current page (1-indexed). */
	page?: number | null;
	/** Page size. */
	limit?: number | null;
	/** Total matching transactions in the date range. */
	total_count?: number | null;
	/** Whether more pages are available. */
	has_more?: boolean | null;
	/** Inclusive start of the resolved query window. Always returned with a UTC offset (Z); request values with other offsets are converted. */
	start_date?: string | null;
	/** Inclusive end of the resolved query window. Always returned with a UTC offset (Z); request values with other offsets are converted. */
	end_date?: string | null;
};

/** Aggregate transaction stats for the requested date range. */
export type Channel3TransactionsSummary = {
	/** Total transactions in the date range. */
	total_count?: number | null;
	/** Sum of vendor net commission (pending + paid) for the date range. */
	total_commission?: number | null;
	/** Vendor net commission still pending payout. */
	pending_commission?: number | null;
	/** Vendor net commission already paid out. */
	paid_commission?: number | null;
	/** Gross merchandise value: sum of order_amount across the transactions counted in total_count, not reduced by commission or take rate. */
	total_gmv?: number | null;
};

/** Buffered equivalent of a streamed turn (``stream: false``). */
export type Channel3TurnResult = {
	conversation_id?: string | null;
	turn_id?: string | null;
	usage?: Channel3TurnUsage | null;
	message?: Channel3AssistantMessage | null;
};

export type Channel3TurnUsage = {
	/** API credits charged for this turn: 1 for the turn plus each catalog tool billed at its public-API rate. */
	credits_charged?: number | null;
	/** Catalog searches executed during this turn. */
	searches_run?: number | null;
};

export type Channel3UrlLookupInput = {
	url?: string | null;
};

/** API request counts for one calendar day, split by endpoint. */
export type Channel3UsageDay = {
	/** Calendar day (YYYY-MM-DD) in the requested timezone. */
	date?: string | null;
	/** All API requests made on this day. */
	total_requests?: number | null;
	/** Request count per endpoint for this day, keyed by endpoint name. */
	counts?: Record<string, number> | null;
};

/** Daily API request counts per endpoint for a vendor over a date range. */
export type Channel3UsageResponse = {
	/** Distinct endpoint names present in the range, sorted. */
	endpoints?: Array<string> | null;
	/** One entry per day with at least one request, oldest first. */
	days?: Array<Channel3UsageDay> | null;
	/** All API requests in the date range. */
	total_requests?: number | null;
	/** Inclusive start of the resolved query window. */
	start_date?: string | null;
	/** Inclusive end of the resolved query window. */
	end_date?: string | null;
	/** IANA timezone used to bucket days. */
	timezone?: string | null;
};

export type Channel3UserMessage = {
	role?: string | null;
	parts?: Array<Channel3TextPart | Channel3ImagePart> | null;
};

/** One dimension of a product family (e.g. 'Color', 'Size'). */
export type Channel3VariantOption = {
	/** The name of the option (e.g. 'Color', 'Size') */
	name?: string | null;
	/** The values of the option (e.g. ['Blue', 'Red', 'Green']) */
	values?: Array<Channel3OptionValue> | null;
};

/** Wrapper for variant-interaction state on a Product. Holds `options` and `selected`. `options` represent all of the configuration options for the product. `selected` represents the currently selected option values. */
export type Channel3Variants = {
	options?: Array<Channel3VariantOption> | null;
	selected?: Array<Channel3SelectedOption> | null;
};

export type Channel3VolumeUnit = string;

/** The locale the subscription reads the product in. */
export type Channel3WebhookLocale = {
	language?: Channel3LanguageCode | null;
	country?: Channel3CountryCode | null;
	currency?: Channel3CurrencyCode | null;
};

export type Channel3Website = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	logo_url?: string | null;
	description?: string | null;
	/** The maximum commission rate for the website in the requested country (default 'US'), as a percentage */
	best_commission_rate?: number | null;
	/** Countries where this website has offers indexed in the catalog. Pass one in the X-Channel3-Country header to get this website's products there. Empty when the website has no products indexed yet. */
	countries?: Array<Channel3CountryCode> | null;
};

/** A weight measurement, in one of the supported weight units. */
export type Channel3WeightDimension = {
	number?: number | null;
	/** The unit from the request's dimension filters when one was given (the value is converted to it); otherwise the unit the merchant stated. */
	unit?: Channel3WeightUnit | null;
};

export type Channel3WeightUnit = string;

export type Channel3OperationInputs = {
	'brands.get': {
		brand_id: string;
		/** ISO 3166-1 alpha-2 country code that `best_commission_rate` is scoped to. Defaults to 'US' when unset. */
		country?: Channel3CountryCodeInput | null;
	};
	'brands.list': {
		/** Max items per page (1-100). */
		limit?: number;
		/** Pagination cursor returned by a prior call. Omit for the first page. */
		cursor?: string | null;
		/** If provided, only brands selling in these categories will be returned. Accepts category slugs. Categories that do not exist, or that are not available for search, are rejected with a 422. */
		category_ids?: Array<string> | null;
		/** ISO 3166-1 alpha-2 country code that `best_commission_rate` is scoped to. Defaults to 'US' when unset. */
		country?: Channel3CountryCodeInput | null;
	};
	'brands.search': {
		/** Free-text query (e.g. 'Nike', 'lululemon'). */
		query: string;
		/** Maximum number of brands to return. */
		limit?: number;
		/** If provided, only brands selling in these categories will be matched. Accepts category slugs. Categories that do not exist, or that are not available for search, are rejected with a 422. */
		category_ids?: Array<string> | null;
		/** ISO 3166-1 alpha-2 country code that `best_commission_rate` is scoped to. Defaults to 'US' when unset. */
		country?: Channel3CountryCodeInput | null;
	};
	'categories.get': {
		slug: string;
	};
	'categories.list': {
		/** If true, return only top-level (root) categories. */
		roots_only?: boolean;
		/** 1-indexed page number. */
		page?: number;
		/** Items per page. */
		page_size?: number;
	};
	'categories.search': {
		/** Free-text query (e.g. 'sofas', 'yoga mats'). */
		query: string;
		/** Maximum number of categories to return. */
		limit?: number;
	};
	'collections.create': {
		/** Display name. Defaults to 'Collection {n}' for this account or user. */
		name?: string | null;
		/** Optional vendor-facing notes for this collection. */
		description?: string | null;
		/** Optional partner user id. Scopes the collection to one end user and serves as the default x-user-id on collection-scoped search, browse, and conversation requests when the caller omits that header. */
		user_id?: string | null;
		/** OR across clauses. Within a clause, brand_ids, website_ids, and category_ids are ORed inside each list and ANDed across lists. Exclusions narrow that clause only and do not apply across the OR. Empty is allowed so a collection can be created before any items are added. */
		clauses?: Array<Channel3CollectionClauseInputInput>;
	};
	'collections.delete': {
		collection_id: string;
	};
	'collections.get': {
		collection_id: string;
	};
	'collections.list': {
		/** Optional partner user id. When provided, returns only that user's collections. When omitted, returns all collections for this API key. */
		user_id?: string | null;
		/** Opaque token from a previous list response. */
		page_token?: string | null;
		limit?: number;
	};
	'collections.update': {
		collection_id: string;
		name?: string | null;
		description?: string | null;
		add_clauses?: Array<Channel3CollectionClauseInputInput> | null;
		/** Replace existing clauses in place by clause_id. Position in the clauses list is unchanged. */
		replace_clauses?: Array<Channel3CollectionClauseInput> | null;
		remove_clause_ids?: Array<string> | null;
	};
	'conversations.createTurn': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		message: Channel3UserMessageInput;
		/** Existing thread to continue. When omitted, a new thread is created and its id returned. */
		conversation_id?: string | null;
		/** Pinned catalog filters applied to every product search in this turn. */
		filters?: Channel3SearchFiltersInput | null;
		/** Optional search configuration. */
		config?: Channel3SearchConfigInput;
		context?: Channel3ConversationContextInput | null;
		/** Receive the complete turn as a buffered JSON response. */
		stream?: false;
	};
	'conversations.get': {
		conversation_id: string;
		limit?: number;
		cursor?: string | null;
	};
	'conversations.revokeClientToken': {
		token: string;
	};
	'health.get': Record<string, never>;
	'priceTracking.listHistory': {
		canonical_product_id: string;
		/** Number of days of history to fetch (default 90, max 90) */
		days?: number;
	};
	'priceTracking.listSubscriptions': {
		/** Pagination cursor */
		cursor?: string | null;
		/** Max results (1-100) */
		limit?: number;
	};
	'priceTracking.start': {
		canonical_product_id: string;
	};
	'priceTracking.stop': {
		canonical_product_id: string;
	};
	'products.browse': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** Strongly recommended. Identifies the shopper conversation this request belongs to. Send the same value on each catalog call in that conversation so analytics can group them. 1-64 characters: letters, numbers, underscores, and hyphens. */
		conversationIdHeader?: string | null;
		/** Filters to browse by. At least one of `brand_ids`, `category_ids`, or `website_ids` must be provided, unless `config.collection_id` is set. */
		filters?: Channel3SearchFiltersInput;
		/** Optional limit on the number of results. Default is 20, max is 30. */
		limit?: number | null;
		/** Opaque token from a previous browse response to fetch the next page. Browsing is limited to 5 pages; `next_page_token` is null on the final page. */
		page_token?: string | null;
		/** Optional configuration. */
		config?: Channel3BaseConfigInput;
	};
	'products.createSticker': {
		/** Product page URL of a product already in the Channel3 catalog. */
		url?: string | null;
		/** Channel3 product ID. */
		product_id?: string | null;
	};
	'products.findCommission': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** The URL of the product to monetize */
		url: string;
	};
	'products.findInImage': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** Publicly accessible URL of the image. */
		image_url?: string | null;
		/** Base64 encoded image bytes (no data URI prefix). */
		base64_image?: string | null;
		/** Max catalog matches per detected thing. */
		limit?: number;
		/** Applied identically to every per-thing catalog search. */
		filters?: Channel3SearchFiltersInput;
		/** Locale and optional collection scope. */
		config?: Channel3BaseConfigInput;
		/** Cap on named objects to detect and search. */
		max_things?: number;
		/** Include each thing's segmentation mask in `masks`. `masks` is null when the detector produced no mask for a thing. */
		return_masks?: boolean;
	};
	'products.findSimilar': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** Strongly recommended. Identifies the shopper conversation this request belongs to. Send the same value on each catalog call in that conversation so analytics can group them. 1-64 characters: letters, numbers, underscores, and hyphens. */
		conversationIdHeader?: string | null;
		/** Canonical product ID to find similar products for. */
		product_id: string;
		/** Optional limit on the number of results. Default is 20, max is 30. */
		limit?: number | null;
		/** Optional filters. Search will only consider products that match all of the filters. */
		filters?: Channel3SearchFiltersInput;
		/** Optional configuration. */
		config?: Channel3BaseConfigInput;
		/** Opaque token from a previous similar response to fetch the next page of results. */
		page_token?: string | null;
	};
	'products.get': {
		product_id: string;
		/** Optional list of website IDs to constrain the buy URL to, relevant if multiple merchants exist. Accepts website IDs or domains (e.g. "nike.com"). */
		website_ids?: Array<string> | null;
		/** ISO 639-1 language code. Matches any language when unset; defaults to 'en' only when country and currency are also unset. */
		language?: Channel3LanguageCodeInput | null;
		/** ISO 3166-1 alpha-2 country code. When unset with `currency` also unset, inferred from `language` (e.g. fr -> FR), defaulting to 'US'; matches any country when `currency` is set. */
		country?: Channel3CountryCodeInput | null;
		/** ISO 4217 currency code. When unset, inferred from `country` (e.g. GB -> GBP); falls back to 'USD' only when all three locale fields are unset. */
		currency?: Channel3CurrencyCodeInput | null;
		/** Preferred unit for length dimensions (length/width/height). When unset, dimensions are returned in the unit the merchant stated. */
		length_unit?: Channel3LengthUnitInput | null;
		/** Preferred unit for weight dimensions. When unset, weight is returned in the unit the merchant stated. */
		weight_unit?: Channel3WeightUnitInput | null;
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** Strongly recommended. Identifies the shopper conversation this request belongs to. Send the same value on each catalog call in that conversation so analytics can group them. 1-64 characters: letters, numbers, underscores, and hyphens. */
		conversationIdHeader?: string | null;
	};
	'products.lookup': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** The URL of the product to look up */
		url: string;
		/** Maximum age (in hours) of cached product data before forcing a fresh lookup. Defaults to 3 hours. */
		max_staleness_hours?: number;
		/** Fetch the product page live when the URL is not in the Channel3 catalog or its data is older than max_staleness_hours. When false, only catalog products are returned: stale data is returned as-is, and URLs not in the catalog return 404. */
		realtime_fetch?: boolean;
	};
	'products.search': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** Strongly recommended. Identifies the shopper conversation this request belongs to. Send the same value on each catalog call in that conversation so analytics can group them. 1-64 characters: letters, numbers, underscores, and hyphens. */
		conversationIdHeader?: string | null;
		/** Search query. At least one of `query`, `image_url`, `base64_image`, or `page_token` must be provided. */
		query?: string | null;
		/** Image URL. At least one of `query`, `image_url`, `base64_image`, or `page_token` must be provided. */
		image_url?: string | null;
		/** Base64 encoded image. At least one of `query`, `image_url`, `base64_image`, or `page_token` must be provided. */
		base64_image?: string | null;
		/** Optional limit on the number of results. Default is 20, max is 30. */
		limit?: number | null;
		/** Optional filters. Search will only consider products that match all of the filters. */
		filters?: Channel3SearchFiltersInput;
		/** Optional configuration */
		config?: Channel3SearchConfigInput;
		/** Opaque token from a previous search response to fetch the next page of results. */
		page_token?: string | null;
	};
	'products.searchByImage': {
		/** Optional user identifier to attribute clicks and sales to a user in your system. Channel3 appends it to buy URLs in the response. */
		userId?: string | null;
		/** Strongly recommended. Identifies the shopper conversation this request belongs to. Send the same value on each catalog call in that conversation so analytics can group them. 1-64 characters: letters, numbers, underscores, and hyphens. */
		conversationIdHeader?: string | null;
		/** Publicly accessible URL of the image to search with. */
		image_url?: string | null;
		/** Base64 encoded image bytes (no data URI prefix). */
		base64_image?: string | null;
		/** Optional limit on the number of results. Default is 20, max is 30. */
		limit?: number | null;
		/** Optional filters. Search will only consider products that match all of the filters. */
		filters?: Channel3SearchFiltersInput;
		/** Optional configuration. */
		config?: Channel3BaseConfigInput;
		/** Opaque token from a previous image-search response to fetch the next page of results. */
		page_token?: string | null;
		/** Image segmentation mode. None (default) disables segmentation. "AUTO" segments and crops the main product automatically. A custom string (e.g. "shoe", "mug") segments the specified object. */
		segment?: string | null;
	};
	'reporting.getUsage': {
		/** Inclusive start of the window (ISO 8601 datetime with optional offset, e.g. 2026-08-01T00:00:00-04:00). Offset-aware values are converted to UTC; naive values are treated as UTC. */
		start_date?: string | null;
		/** Inclusive end of the window (ISO 8601 datetime with optional offset, e.g. 2026-08-01T23:59:59-04:00). Offset-aware values are converted to UTC; naive values are treated as UTC. */
		end_date?: string | null;
		/** IANA timezone used to bucket requests into calendar days (e.g. America/New_York). Defaults to UTC. */
		timezone?: string;
	};
	'reporting.listClicks': {
		/** Inclusive start of the window (ISO 8601 datetime with optional offset, e.g. 2026-08-01T00:00:00-04:00). Offset-aware values are converted to UTC; naive values are treated as UTC. */
		start_date?: string | null;
		/** Inclusive end of the window (ISO 8601 datetime with optional offset, e.g. 2026-08-01T23:59:59-04:00). Offset-aware values are converted to UTC; naive values are treated as UTC. */
		end_date?: string | null;
		/** Page number (1-indexed). */
		page?: number;
		/** Items per page (max 100). */
		limit?: number;
		/** Filter results to clicks or transactions for this user. */
		user_id?: string | null;
	};
	'reporting.listTransactions': {
		/** Inclusive start of the window (ISO 8601 datetime with optional offset, e.g. 2026-08-01T00:00:00-04:00). Offset-aware values are converted to UTC; naive values are treated as UTC. */
		start_date?: string | null;
		/** Inclusive end of the window (ISO 8601 datetime with optional offset, e.g. 2026-08-01T23:59:59-04:00). Offset-aware values are converted to UTC; naive values are treated as UTC. */
		end_date?: string | null;
		/** Page number (1-indexed). */
		page?: number;
		/** Items per page (max 100). */
		limit?: number;
		/** Filter results to clicks or transactions for this user. */
		user_id?: string | null;
	};
	'reporting.submitFeedback': {
		/** The kind of feedback. */
		category: Channel3FeedbackCategoryInput;
		/** What happened, including any inputs, status codes, or product IDs that help us reproduce it. Leave out API keys and other secrets. */
		description: string;
		/** The API endpoint this feedback is about, e.g. `/v1/lookup`. */
		endpoint?: string | null;
	};
	'reviews.list': {
		product_id: string;
		/** Pagination cursor */
		cursor?: string | null;
		/** Max results (1-100) */
		limit?: number;
		/** Filter by "human" or "agent" */
		reviewer_type?: Channel3ReviewerTypeInput | null;
	};
	'reviews.submit': {
		product_id: string;
		/** Star rating from 1 to 5. */
		rating: number;
		/** Optional written review. */
		review_text?: string | null;
		reviewer: Channel3ReviewerInput;
		/** Optional stable identifier for the reviewer in your system. Each user can review a product once. Without it, every request creates a new review, up to 100 per product. */
		user_id?: string | null;
	};
	'subscriptions.cancel': {
		subscription_id: string;
	};
	'subscriptions.create': {
		/** Canonical product ID, as returned by /v1/products or /v1/lookup. Lookup IDs are canonicalized automatically. When `selection` picks another product (e.g. another color), the subscription is created on that product */
		product_id: string;
		/** Offer event types to receive. */
		events: Array<
			| 'offer.price.changed'
			| 'offer.availability.changed'
			| 'offer.created'
			| 'offer.deleted'
		>;
		/** Restrict events to offers on these merchant domains (e.g. nike.com, max 25). Omitted = every offer. */
		domains?: Array<string> | null;
		/** The variant to watch: one {name, label} per option in `variants.options` on the product detail or lookup response; `variants.selected` can be passed as is. Required when the product has variant options, omitted when it has none. A value that is its own product (e.g. another color) subscribes you… */
		selection?: Array<Channel3SelectedOptionInput> | null;
	};
	'subscriptions.get': {
		subscription_id: string;
	};
	'subscriptions.list': {
		/** Filter by status ("active" or "cancelled", default "active") */
		status?: Channel3ProductSubscriptionStatusInput;
		/** Pagination cursor */
		cursor?: string | null;
		/** Max results (1-100) */
		limit?: number;
	};
	'ucp.getBuyerProfile': {
		version: string;
	};
	'ucp.getCatalogProfile': Record<string, never>;
	'ucp.getCatalogProfileVersion': {
		version: string;
	};
	'websites.get': {
		website_id: string;
		/** ISO 3166-1 alpha-2 country code that `best_commission_rate` is scoped to. Defaults to 'US' when unset. */
		country?: Channel3CountryCodeInput | null;
	};
	'websites.list': {
		/** Max items per page (1-100). */
		limit?: number;
		/** Pagination cursor returned by a prior call. Omit for the first page. */
		cursor?: string | null;
		/** If provided, only websites selling in these categories will be returned. Accepts category slugs. Categories that do not exist, or that are not available for search, are rejected with a 422. */
		category_ids?: Array<string> | null;
		/** ISO 3166-1 alpha-2 country code that `best_commission_rate` is scoped to. Defaults to 'US' when unset. */
		country?: Channel3CountryCodeInput | null;
	};
	'websites.search': {
		/** Free-text query (e.g. 'Nordstrom', 'nike.com'). */
		query: string;
		/** Maximum number of websites to return. */
		limit?: number;
		/** If provided, only websites selling in these categories will be matched. Accepts category slugs. Categories that do not exist, or that are not available for search, are rejected with a 422. */
		category_ids?: Array<string> | null;
		/** ISO 3166-1 alpha-2 country code that `best_commission_rate` is scoped to. Defaults to 'US' when unset. */
		country?: Channel3CountryCodeInput | null;
	};
};

export type Channel3OperationOutputs = {
	'brands.get': Channel3Brand;
	'brands.list': Channel3PaginatedListBrandsResponse;
	'brands.search': Channel3SearchBrandsResponse;
	'categories.get': Channel3Category;
	'categories.list': Channel3PaginatedListCategoriesResponse;
	'categories.search': Channel3SearchCategoriesResponse;
	'collections.create': Channel3CollectionResponse;
	'collections.delete': Channel3JsonValue;
	'collections.get': Channel3CollectionResponse;
	'collections.list': Channel3PaginatedCollectionsResponse;
	'collections.update': Channel3CollectionResponse;
	'conversations.createTurn': Channel3TurnResult;
	'conversations.get': Channel3ConversationDetail;
	'conversations.revokeClientToken': {
		/** Channel3 accepted the call; it answered with no body. */
		success: true;
	};
	'health.get': Record<string, Channel3JsonValue>;
	'priceTracking.listHistory': Channel3PriceHistoryResponse;
	'priceTracking.listSubscriptions': Channel3PaginatedSubscriptionsResponse;
	'priceTracking.start': Channel3SubscriptionResponse;
	'priceTracking.stop': Channel3SubscriptionResponse;
	'products.browse': Channel3SearchResponse;
	'products.createSticker': Channel3StickerResponse;
	'products.findCommission': Channel3MonetizeResponse;
	'products.findInImage': Channel3FindProductsInImageResponse;
	'products.findSimilar': Channel3SearchResponse;
	'products.get': Channel3Product;
	'products.lookup': Channel3LookupResponse;
	'products.search': Channel3SearchResponse;
	'products.searchByImage': Channel3SearchResponse;
	'reporting.getUsage': Channel3UsageResponse;
	'reporting.listClicks': Channel3ClicksResponse;
	'reporting.listTransactions': Channel3TransactionsResponse;
	'reporting.submitFeedback': Channel3FeedbackResponse;
	'reviews.list': Channel3PaginatedProductReviewsResponse;
	'reviews.submit': Channel3ProductReviewResponse;
	'subscriptions.cancel': Channel3ProductSubscriptionResponse;
	'subscriptions.create': Channel3ProductSubscriptionResponse;
	'subscriptions.get': Channel3ProductSubscriptionResponse;
	'subscriptions.list': Channel3PaginatedProductSubscriptionsResponse;
	'ucp.getBuyerProfile': Channel3JsonValue;
	'ucp.getCatalogProfile': Channel3JsonValue;
	'ucp.getCatalogProfileVersion': Channel3JsonValue;
	'websites.get': Channel3Website;
	'websites.list': Channel3PaginatedListWebsitesResponse;
	'websites.search': Channel3SearchWebsitesResponse;
};
