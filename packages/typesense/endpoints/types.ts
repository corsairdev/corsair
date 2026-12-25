import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
// JavaScript rounds whole numbers above 2^53, and a rounded ID is the ID of something else. Those have to come as text.
const identifier = z.union([z.string().min(1), z.number().int()]);
// An ID is one part of the address. It is checked here and encoded once, so nothing in it can lead to another address.
const safePart = (value: string | number) =>
	!/^\.{1,2}$|[/\\%?#]|[^\S ]|^ | $|[\x00-\x1f\x7f]/.test(String(value));
const segment = identifier.refine(
	(value) => safePart(value) && !String(value).includes(' '),
);
// A name the customer chose can hold a space.
const ownKey = identifier.refine(safePart);
const recordId = z.union([z.string().min(1), z.number()]);
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
// id:* matches every document. A name in backquotes is one value, whatever is in it, unless it is only a star.
function narrow(filter: string) {
	const plain = filter.replace(/`([^`]*)`/g, (_, value: string) =>
		value.trim() === '*' ? '*' : 'x',
	);
	return !/(?:^|[\s:=(\[,|&])\*(?=[\s)\],|&]|$)/.test(plain);
}
// Typesense shows a saved key as at most five characters and asterisks. Saving that back would overwrite the real one.
function unmasked(value: object | null): boolean {
	return Object.entries(value ?? {}).every(([name, item]) =>
		typeof item === 'string'
			? !(
					[
						'api_key',
						'access_token',
						'refresh_token',
						'client_id',
						'client_secret',
						'project_id',
						'private_key',
						'client_email',
					].includes(name) && /^.{0,5}[*]+$/.test(item)
				)
			: item === null || typeof item !== 'object' || unmasked(item),
	);
}
const fieldRecord = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	optional: z.boolean().nullish(),
	facet: z.boolean().nullish(),
	index: z.boolean().nullish(),
	locale: z.string().nullish(),
	sort: z.boolean().nullish(),
	infix: z.boolean().nullish(),
	reference: z.string().nullish(),
	async_reference: z.boolean().nullish(),
	cascade_delete: z.boolean().nullish(),
	num_dim: z.union([z.number(), z.string()]).nullish(),
	hnsw_params: z
		.looseObject({
			ef_construction: z.union([z.number(), z.string()]).nullish(),
			M: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	drop: z.boolean().nullish(),
	store: z.boolean().nullish(),
	vec_dist: z.string().nullish(),
	range_index: z.boolean().nullish(),
	stem: z.boolean().nullish(),
	stem_dictionary: z.string().nullish(),
	truncate_len: z.union([z.number(), z.string()]).nullish(),
	token_separators: z.array(z.string().nullable()).nullish(),
	symbols_to_index: z.array(z.string().nullable()).nullish(),
	embed: z
		.looseObject({
			from: z.array(z.string().nullable()).nullish(),
			model_config: z
				.looseObject({
					model_name: z.string().nullish(),
					api_key: z.string().nullish(),
					url: z.string().nullish(),
					access_token: z.string().nullish(),
					refresh_token: z.string().nullish(),
					client_id: anyId.nullish(),
					client_secret: z.string().nullish(),
					project_id: anyId.nullish(),
					region: z.string().nullish(),
					service_account: z
						.looseObject({
							client_email: z.string().nullish(),
							private_key: z.string().nullish(),
							token_uri: z.string().nullish(),
						})
						.nullish(),
					document_task: z.string().nullish(),
					query_task: z.string().nullish(),
					indexing_prefix: z.string().nullish(),
					query_prefix: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const voiceQueryModelCollectionConfigRecord = z.looseObject({
	model_name: z.string().nullish(),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const collectionResponseRecord = z.looseObject({
	num_documents: z.union([z.number(), z.string()]).nullish(),
	created_at: z.union([z.number(), z.string()]).nullish(),
	name: z.string().nullish(),
	fields: z.array(fieldRecord).nullish(),
	default_sorting_field: z.string().nullish(),
	token_separators: z.array(z.string().nullable()).nullish(),
	synonym_sets: z.array(z.string().nullable()).nullish(),
	enable_nested_fields: z.boolean().nullish(),
	symbols_to_index: z.array(z.string().nullable()).nullish(),
	curation_sets: z.array(z.string().nullable()).nullish(),
	voice_query_model: voiceQueryModelCollectionConfigRecord.nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
});
const fieldInput = z.strictObject({
	name: z.string(),
	type: z
		.string()
		.optional()
		.describe(
			'Such as string, int32, float, bool, geopoint, or string[] for a list. Every new field needs one. Only a field you drop does without.',
		),
	optional: z.boolean().optional(),
	facet: z.boolean().optional(),
	index: z.boolean().optional(),
	locale: z.string().optional(),
	sort: z.boolean().optional(),
	infix: z.boolean().optional(),
	reference: z
		.string()
		.optional()
		.describe(
			'Name of a field in another collection that should be linked to this collection so that it can be joined during query.',
		),
	async_reference: z
		.boolean()
		.optional()
		.describe(
			"Allow documents to be indexed successfully even when the referenced document doesn't exist yet.",
		),
	cascade_delete: z
		.boolean()
		.optional()
		.describe(
			'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.',
		),
	num_dim: z.number().int().optional(),
	hnsw_params: z
		.strictObject({
			ef_construction: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Size of the candidate list while building the index. Default: 200.',
				),
			M: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Number of connections each node keeps in the index. Default: 16.',
				),
		})
		.optional()
		.describe('Parameters of the HNSW index built for a vector field.'),
	drop: z.boolean().optional(),
	store: z
		.boolean()
		.optional()
		.describe(
			'When set to false, the field value will not be stored on disk. Default: true.',
		),
	vec_dist: z
		.string()
		.optional()
		.describe(
			'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.',
		),
	range_index: z
		.boolean()
		.optional()
		.describe(
			'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.',
		),
	stem: z
		.boolean()
		.optional()
		.describe('Values are stemmed before indexing in-memory. Default: false.'),
	stem_dictionary: z
		.string()
		.optional()
		.describe('Name of the stemming dictionary to use for this field'),
	truncate_len: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.',
		),
	token_separators: z
		.array(z.string().min(1))
		.optional()
		.describe(
			'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.',
		),
	symbols_to_index: z
		.array(z.string().min(1))
		.optional()
		.describe('List of symbols or special characters to be indexed.'),
	embed: z
		.strictObject({
			from: z.array(z.string()),
			model_config: z.strictObject({
				model_name: z.string(),
				api_key: z.string().optional(),
				url: z.string().optional(),
				access_token: z.string().optional(),
				refresh_token: z.string().optional(),
				client_id: identifier.optional(),
				client_secret: z.string().optional(),
				project_id: identifier.optional(),
				region: z
					.string()
					.optional()
					.describe(
						'GCP region of the Vertex AI model. Default: `us-central1`.',
					),
				service_account: z
					.strictObject({
						client_email: z.string(),
						private_key: z.string(),
						token_uri: z
							.string()
							.optional()
							.describe('Default: `https://oauth2.googleapis.com/token`.'),
					})
					.optional()
					.describe(
						'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.',
					),
				document_task: z
					.string()
					.optional()
					.describe(
						'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
					),
				query_task: z
					.string()
					.optional()
					.describe(
						'GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.',
					),
				indexing_prefix: z.string().optional(),
				query_prefix: z.string().optional(),
			}),
		})
		.optional(),
});
const voiceQueryModelCollectionConfigInput = z.strictObject({
	model_name: z.string().optional(),
});
const schemaChangeStatusRecord = z.looseObject({
	collection: z.string().nullish(),
	validated_docs: z.union([z.number(), z.string()]).nullish(),
	altered_docs: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in parent: the API leaves the shape to the customer or does not document it.
const facetCountsRecord = z.looseObject({
	counts: z
		.array(
			z.looseObject({
				count: z.union([z.number(), z.string()]).nullish(),
				highlighted: z.string().nullish(),
				value: z.string().nullish(),
				parent: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
	field_name: z.string().nullish(),
	sampled: z.boolean().nullish(),
	stats: z
		.looseObject({
			max: z.union([z.number(), z.string()]).nullish(),
			min: z.union([z.number(), z.string()]).nullish(),
			sum: z.union([z.number(), z.string()]).nullish(),
			total_values: z.union([z.number(), z.string()]).nullish(),
			avg: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
});
// Open JSON in matched_tokens: the API leaves the shape to the customer or does not document it.
const searchHighlightRecord = z.looseObject({
	field: z.string().nullish(),
	snippet: z.string().nullish(),
	snippets: z.array(z.string().nullable()).nullish(),
	value: z.string().nullish(),
	values: z.array(z.string().nullable()).nullish(),
	indices: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	matched_tokens: z.array(z.json()).nullish(),
});
// Open JSON in highlight, document: the API leaves the shape to the customer or does not document it.
const searchResultHitRecord = z.looseObject({
	highlights: z
		.union([z.array(searchHighlightRecord), z.record(z.string(), z.json())])
		.nullish(),
	highlight: z.record(z.string(), z.json()).nullish(),
	document: z.record(z.string(), z.json()).nullish(),
	text_match: z.union([z.number(), z.string()]).nullish(),
	text_match_info: z
		.looseObject({
			best_field_score: z.string().nullish(),
			best_field_weight: z.union([z.number(), z.string()]).nullish(),
			fields_matched: z.union([z.number(), z.string()]).nullish(),
			num_tokens_dropped: z.union([z.number(), z.string()]).nullish(),
			score: z.string().nullish(),
			tokens_matched: z.union([z.number(), z.string()]).nullish(),
			typo_prefix_score: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	geo_distance_meters: z
		.record(z.string(), z.union([z.number(), z.string()]))
		.nullish(),
	vector_distance: z.union([z.number(), z.string()]).nullish(),
	hybrid_search_info: z
		.looseObject({
			rank_fusion_score: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	search_index: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in group_key: the API leaves the shape to the customer or does not document it.
const searchGroupedHitRecord = z.looseObject({
	found: z.union([z.number(), z.string()]).nullish(),
	group_key: z.array(z.json()).nullish(),
	hits: z.array(searchResultHitRecord).nullish(),
});
const searchRequestParamsRecord = z.looseObject({
	collection_name: z.string().nullish(),
	first_q: z.string().nullish(),
	q: z.string().nullish(),
	per_page: z.union([z.number(), z.string()]).nullish(),
	voice_query: z
		.looseObject({ transcribed_query: z.string().nullish() })
		.nullish(),
});
// Open JSON in conversation_history: the API leaves the shape to the customer or does not document it.
const searchResultConversationRecord = z.looseObject({
	answer: z.string().nullish(),
	conversation_history: z.array(z.record(z.string(), z.json())).nullish(),
	conversation_id: anyId.nullish(),
	query: z.string().nullish(),
});
const multiSearchCollectionParametersInput = z.strictObject({
	'x-typesense-api-key': z
		.string()
		.optional()
		.describe(
			'A separate search API key for each search within a multi_search request',
		),
	q: z
		.string()
		.optional()
		.describe(
			'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
		),
	query_by: z
		.string()
		.optional()
		.describe(
			'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
		),
	nl_query: z
		.boolean()
		.optional()
		.describe('Whether to use natural language processing to parse the query.'),
	nl_model_id: identifier
		.optional()
		.describe('The ID of the natural language model to use.'),
	nl_query_prompt_cache_ttl: z
		.number()
		.int()
		.optional()
		.describe(
			'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.',
		),
	query_by_weights: z
		.string()
		.optional()
		.describe(
			'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
		),
	text_match_type: z
		.string()
		.optional()
		.describe(
			'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
		),
	prefix: z
		.string()
		.optional()
		.describe(
			'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
		),
	infix: z
		.string()
		.optional()
		.describe(
			'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
		),
	max_extra_prefix: z
		.number()
		.int()
		.optional()
		.describe(
			'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
		),
	max_extra_suffix: z
		.number()
		.int()
		.optional()
		.describe(
			'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
		),
	filter_by: z
		.string()
		.optional()
		.describe(
			'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
		),
	enable_lazy_filter: z
		.boolean()
		.optional()
		.describe(
			'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false',
		),
	max_filter_by_candidates: z
		.number()
		.int()
		.optional()
		.describe(
			'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
		),
	sort_by: z
		.string()
		.optional()
		.describe(
			'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
		),
	facet_by: z
		.string()
		.optional()
		.describe(
			'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
		),
	max_facet_values: z
		.number()
		.int()
		.optional()
		.describe('Maximum number of facet values to be returned.'),
	facet_query: z
		.string()
		.optional()
		.describe(
			'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
		),
	facet_query_num_typos: z
		.number()
		.int()
		.optional()
		.describe('Controls the fuzziness of the facet query filter. Default: 2.'),
	num_typos: z
		.string()
		.optional()
		.describe(
			'The number of typographical errors (1 or 2) that would be tolerated. Default: 2',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Results from this specific page number would be fetched.'),
	per_page: z
		.number()
		.int()
		.optional()
		.describe('Number of results to fetch per page. Default: 10'),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.',
		),
	offset: z
		.number()
		.int()
		.optional()
		.describe(
			'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
		),
	group_by: z
		.string()
		.optional()
		.describe(
			'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
		),
	group_limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3',
		),
	group_missing_values: z
		.boolean()
		.optional()
		.describe(
			'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true',
		),
	group_max_candidates: z
		.number()
		.int()
		.optional()
		.describe(
			'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.',
		),
	include_fields: z
		.string()
		.optional()
		.describe(
			'List of fields from the document to include in the search result',
		),
	exclude_fields: z
		.string()
		.optional()
		.describe(
			'List of fields from the document to exclude in the search result',
		),
	highlight_full_fields: z
		.string()
		.optional()
		.describe(
			'List of fields which should be highlighted fully without snippeting',
		),
	highlight_affix_num_tokens: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of tokens that should surround the highlighted text on each side. Default: 4',
		),
	highlight_start_tag: z
		.string()
		.optional()
		.describe(
			'The start tag used for the highlighted snippets. Default: `<mark>`',
		),
	highlight_end_tag: z
		.string()
		.optional()
		.describe(
			'The end tag used for the highlighted snippets. Default: `</mark>`',
		),
	enable_highlight_v1: z
		.boolean()
		.optional()
		.describe(
			'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true',
		),
	snippet_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30',
		),
	drop_tokens_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 1',
		),
	drop_tokens_mode: z
		.enum(['right_to_left', 'left_to_right', 'both_sides:3'])
		.optional()
		.describe(
			'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results.',
		),
	typo_tokens_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 1',
		),
	enable_typos_for_alpha_numerical_tokens: z
		.boolean()
		.optional()
		.describe(
			'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.',
		),
	filter_curated_hits: z
		.boolean()
		.optional()
		.describe(
			'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false',
		),
	enable_synonyms: z
		.boolean()
		.optional()
		.describe(
			'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true',
		),
	synonym_sets: z
		.string()
		.optional()
		.describe('List of synonym set names to associate with this search query'),
	enable_analytics: z
		.boolean()
		.optional()
		.describe(
			'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).',
		),
	analytics_tag: z
		.string()
		.optional()
		.describe(
			'A tag recorded with the analytics events this search query generates.',
		),
	synonym_prefix: z
		.boolean()
		.optional()
		.describe(
			'Allow synonym resolution on word prefixes in the query. Default: false',
		),
	demote_synonym_match: z
		.boolean()
		.optional()
		.describe(
			'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false',
		),
	synonym_num_typos: z
		.number()
		.int()
		.optional()
		.describe(
			'Allow synonym resolution on typo-corrected words in the query. Default: 0',
		),
	pinned_hits: z
		.string()
		.optional()
		.describe(
			"A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.",
		),
	hidden_hits: z
		.string()
		.optional()
		.describe(
			"A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`. You could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.",
		),
	curation_tags: z
		.string()
		.optional()
		.describe(
			'Comma separated list of tags to trigger the curations rules that match the tags.',
		),
	highlight_fields: z
		.string()
		.optional()
		.describe(
			"A list of custom fields that must be highlighted even if you don't query for them",
		),
	rerank_hybrid_matches: z
		.boolean()
		.optional()
		.describe(
			'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.',
		),
	split_join_tokens: z
		.string()
		.optional()
		.describe(
			'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.',
		),
	pre_segmented_query: z
		.boolean()
		.optional()
		.describe(
			'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying. Set this parameter to true to do the same',
		),
	preset: z
		.string()
		.optional()
		.describe(
			'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.',
		),
	enable_curations: z
		.boolean()
		.optional()
		.describe(
			'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false',
		),
	prioritize_exact_match: z
		.boolean()
		.optional()
		.describe(
			'Set this parameter to true to ensure that an exact match is ranked above the others',
		),
	max_candidates: z
		.number()
		.int()
		.optional()
		.describe(
			'Control the number of words that Typesense considers for typo and prefix searching.',
		),
	prioritize_token_position: z
		.boolean()
		.optional()
		.describe(
			'Make Typesense prioritize documents where the query words appear earlier in the text.',
		),
	prioritize_num_matching_fields: z
		.boolean()
		.optional()
		.describe(
			'Make Typesense prioritize documents where the query words appear in more number of fields.',
		),
	enable_typos_for_numerical_tokens: z
		.boolean()
		.optional()
		.describe('Make Typesense disable typos for numerical tokens.'),
	exhaustive_search: z
		.boolean()
		.optional()
		.describe(
			'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).',
		),
	search_cutoff_ms: z
		.number()
		.int()
		.optional()
		.describe(
			'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.',
		),
	limit_hits: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.',
		),
	use_cache: z
		.boolean()
		.optional()
		.describe(
			'Enable server side caching of search query results. By default, caching is disabled.',
		),
	cache_ttl: z
		.number()
		.int()
		.optional()
		.describe(
			'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.',
		),
	min_len_1typo: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.',
		),
	min_len_2typo: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.',
		),
	vector_query: z
		.string()
		.optional()
		.describe(
			'Vector query expression for fetching documents "closest" to a given query/document vector.',
		),
	remote_embedding_timeout_ms: z
		.number()
		.int()
		.optional()
		.describe('Timeout (in milliseconds) for fetching remote embeddings.'),
	remote_embedding_num_tries: z
		.number()
		.int()
		.optional()
		.describe('Number of times to retry fetching remote embeddings.'),
	facet_strategy: z
		.string()
		.optional()
		.describe(
			'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).',
		),
	stopwords: z
		.string()
		.optional()
		.describe(
			'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.',
		),
	facet_return_parent: z
		.string()
		.optional()
		.describe(
			'Comma separated string of nested facet fields whose parent object should be returned in facet response.',
		),
	facet_sample_percent: z
		.number()
		.int()
		.optional()
		.describe(
			'Percentage of hits that will be used to estimate facet counts. Default: 100.',
		),
	facet_sample_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum number of hits above which the facet counts are sampled. Default: 0.',
		),
	facet_sample_slope: z
		.number()
		.optional()
		.describe(
			'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.',
		),
	voice_query: z
		.string()
		.optional()
		.describe('The base64 encoded audio file in 16 khz 16-bit WAV format.'),
	collection: z
		.string()
		.optional()
		.describe(
			"The collection to search in. In the query string, it applies to each search that doesn't name its own.",
		),
	validate_field_names: z
		.boolean()
		.optional()
		.describe(
			'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.',
		),
	diversity_lambda: z
		.number()
		.optional()
		.describe(
			'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.',
		),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const multiSearchResultItemRecord = z.looseObject({
	code: z.union([z.number(), z.string()]).nullish(),
	error: z.string().nullish(),
	facet_counts: z.array(facetCountsRecord).nullish(),
	found: z.union([z.number(), z.string()]).nullish(),
	found_docs: z.union([z.number(), z.string()]).nullish(),
	search_time_ms: z.union([z.number(), z.string()]).nullish(),
	out_of: z.union([z.number(), z.string()]).nullish(),
	search_cutoff: z.boolean().nullish(),
	page: z.union([z.number(), z.string()]).nullish(),
	grouped_hits: z.array(searchGroupedHitRecord).nullish(),
	hits: z.array(searchResultHitRecord).nullish(),
	request_params: searchRequestParamsRecord.nullish(),
	conversation: searchResultConversationRecord.nullish(),
	union_request_params: z.array(searchRequestParamsRecord).nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
});
const collectionAliasRecord = z.looseObject({
	name: z.string().nullish(),
	collection_name: z.string().nullish(),
});
const synonymItemSchemaRecord = z.looseObject({
	synonyms: z.array(z.string().nullable()).nullish(),
	root: z.string().nullish(),
	locale: z.string().nullish(),
	symbols_to_index: z.array(z.string().nullable()).nullish(),
	id: anyId.nullish(),
});
const synonymSetSchemaRecord = z.looseObject({
	name: z.string().nullish(),
	items: z.array(synonymItemSchemaRecord).nullish(),
});
const synonymItemSchemaInput = z.strictObject({
	synonyms: z
		.array(z.string())
		.describe('Array of words that should be considered as synonyms'),
	root: z
		.string()
		.optional()
		.describe(
			'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
		),
	locale: z
		.string()
		.optional()
		.describe(
			'Locale for the synonym, leave blank to use the standard tokenizer',
		),
	symbols_to_index: z
		.array(z.string())
		.optional()
		.describe(
			'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
		),
	id: identifier.describe('Unique identifier for the synonym item'),
});
const curationRuleRecord = z.looseObject({
	tags: z.array(z.string().nullable()).nullish(),
	query: z.string().nullish(),
	match: z.string().nullish(),
	filter_by: z.string().nullish(),
	synonyms: z.boolean().nullish(),
	stem: z.boolean().nullish(),
	stemming_dictionary: z.string().nullish(),
});
const curationIncludeRecord = z.looseObject({
	id: anyId.nullish(),
	position: z.union([z.number(), z.string()]).nullish(),
});
const curationExcludeRecord = z.looseObject({ id: anyId.nullish() });
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const curationItemCreateSchemaRecord = z.looseObject({
	rule: curationRuleRecord.nullish(),
	includes: z.array(curationIncludeRecord).nullish(),
	excludes: z.array(curationExcludeRecord).nullish(),
	filter_by: z.string().nullish(),
	remove_matched_tokens: z.boolean().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	sort_by: z.string().nullish(),
	replace_query: z.string().nullish(),
	filter_curated_hits: z.boolean().nullish(),
	effective_from_ts: z.union([z.number(), z.string()]).nullish(),
	effective_to_ts: z.union([z.number(), z.string()]).nullish(),
	stop_processing: z.boolean().nullish(),
	id: anyId.nullish(),
	diversity: z
		.looseObject({
			similarity_metric: z
				.array(
					z.looseObject({
						field: z.string().nullish(),
						method: z.string().nullish(),
						weight: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const curationSetSchemaRecord = z.looseObject({
	name: z.string().nullish(),
	items: z.array(curationItemCreateSchemaRecord).nullish(),
	description: z.string().nullish(),
});
const curationRuleInput = z.strictObject({
	tags: z
		.array(z.string())
		.optional()
		.describe('List of tag values to associate with this curation rule.'),
	query: z
		.string()
		.optional()
		.describe('Indicates what search queries should be curated'),
	match: z
		.enum(['exact', 'contains'])
		.optional()
		.describe(
			'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.',
		),
	filter_by: z
		.string()
		.optional()
		.describe(
			'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).',
		),
	synonyms: z
		.boolean()
		.optional()
		.describe(
			'Also match search queries that match `query` through synonyms. Default: false.',
		),
	stem: z
		.boolean()
		.optional()
		.describe(
			"Stem both the rule's `query` and the search query before matching them. Default: false.",
		),
	stemming_dictionary: z
		.string()
		.optional()
		.describe(
			'Name of the stemming dictionary to stem with. Only used when `stem` is true.',
		),
});
const curationIncludeInput = z.strictObject({
	id: identifier.describe('document id that should be included'),
	position: z
		.number()
		.int()
		.describe(
			'position number where document should be included in the search results',
		),
});
const curationExcludeInput = z.strictObject({
	id: identifier.describe(
		'document id that should be excluded from the search results.',
	),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const curationItemCreateSchemaInput = z.strictObject({
	rule: curationRuleInput,
	includes: z
		.array(curationIncludeInput)
		.optional()
		.describe(
			'List of document `id`s that should be included in the search results with their corresponding `position`s.',
		),
	excludes: z
		.array(curationExcludeInput)
		.optional()
		.describe(
			'List of document `id`s that should be excluded from the search results.',
		),
	filter_by: z
		.string()
		.optional()
		.describe(
			'A filter by clause that is applied to any search query that matches the curation rule.',
		),
	remove_matched_tokens: z
		.boolean()
		.optional()
		.describe(
			"Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.",
		),
	metadata: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.',
		),
	sort_by: z
		.string()
		.optional()
		.describe(
			'A sort by clause that is applied to any search query that matches the curation rule.',
		),
	replace_query: z
		.string()
		.optional()
		.describe(
			'Replaces the current search query with this value, when the search query matches the curation rule.',
		),
	filter_curated_hits: z
		.boolean()
		.optional()
		.describe(
			'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.',
		),
	effective_from_ts: z
		.number()
		.int()
		.optional()
		.describe(
			'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.',
		),
	effective_to_ts: z
		.number()
		.int()
		.optional()
		.describe(
			'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.',
		),
	stop_processing: z
		.boolean()
		.optional()
		.describe(
			'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.',
		),
	id: identifier.optional().describe('ID of the curation item'),
	diversity: z
		.strictObject({
			similarity_metric: z
				.array(
					z.strictObject({
						field: z.string().describe('The field to compare.'),
						method: z
							.enum(['equality', 'jaccard', 'vector_distance'])
							.describe(
								"How the field's values are compared (case-insensitive).",
							),
						weight: z
							.number()
							.optional()
							.describe(
								'Weight of this measure in the combined similarity. Default: 1.',
							),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The measures that are combined to score how similar two hits are.',
				),
		})
		.optional()
		.describe(
			'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.',
		),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const curationItemSchemaRecord = z.looseObject({
	id: anyId.nullish(),
	rule: curationRuleRecord.nullish(),
	includes: z.array(curationIncludeRecord).nullish(),
	excludes: z.array(curationExcludeRecord).nullish(),
	filter_by: z.string().nullish(),
	remove_matched_tokens: z.boolean().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	sort_by: z.string().nullish(),
	replace_query: z.string().nullish(),
	filter_curated_hits: z.boolean().nullish(),
	effective_from_ts: z.union([z.number(), z.string()]).nullish(),
	effective_to_ts: z.union([z.number(), z.string()]).nullish(),
	stop_processing: z.boolean().nullish(),
	diversity: z
		.looseObject({
			similarity_metric: z
				.array(
					z.looseObject({
						field: z.string().nullish(),
						method: z.string().nullish(),
						weight: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const stopwordsSetSchemaRecord = z.looseObject({
	id: anyId.nullish(),
	stopwords: z.array(z.string().nullable()).nullish(),
	locale: z.string().nullish(),
});
const searchParametersRecord = z.looseObject({
	q: z.string().nullish(),
	query_by: z.string().nullish(),
	validate_field_names: z.boolean().nullish(),
	nl_query: z.boolean().nullish(),
	nl_model_id: anyId.nullish(),
	nl_query_prompt_cache_ttl: z.union([z.number(), z.string()]).nullish(),
	query_by_weights: z.string().nullish(),
	text_match_type: z.string().nullish(),
	prefix: z.string().nullish(),
	infix: z.string().nullish(),
	max_extra_prefix: z.union([z.number(), z.string()]).nullish(),
	max_extra_suffix: z.union([z.number(), z.string()]).nullish(),
	filter_by: z.string().nullish(),
	enable_lazy_filter: z.boolean().nullish(),
	max_filter_by_candidates: z.union([z.number(), z.string()]).nullish(),
	sort_by: z.string().nullish(),
	facet_by: z.string().nullish(),
	max_facet_values: z.union([z.number(), z.string()]).nullish(),
	facet_query: z.string().nullish(),
	facet_query_num_typos: z.union([z.number(), z.string()]).nullish(),
	num_typos: z.string().nullish(),
	page: z.union([z.number(), z.string()]).nullish(),
	per_page: z.union([z.number(), z.string()]).nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
	offset: z.union([z.number(), z.string()]).nullish(),
	group_by: z.string().nullish(),
	group_limit: z.union([z.number(), z.string()]).nullish(),
	group_missing_values: z.boolean().nullish(),
	group_max_candidates: z.union([z.number(), z.string()]).nullish(),
	include_fields: z.string().nullish(),
	exclude_fields: z.string().nullish(),
	highlight_full_fields: z.string().nullish(),
	highlight_affix_num_tokens: z.union([z.number(), z.string()]).nullish(),
	highlight_start_tag: z.string().nullish(),
	highlight_end_tag: z.string().nullish(),
	enable_highlight_v1: z.boolean().nullish(),
	enable_analytics: z.boolean().nullish(),
	analytics_tag: z.string().nullish(),
	snippet_threshold: z.union([z.number(), z.string()]).nullish(),
	synonym_sets: z.string().nullish(),
	drop_tokens_threshold: z.union([z.number(), z.string()]).nullish(),
	drop_tokens_mode: z.string().nullish(),
	typo_tokens_threshold: z.union([z.number(), z.string()]).nullish(),
	enable_typos_for_alpha_numerical_tokens: z.boolean().nullish(),
	filter_curated_hits: z.boolean().nullish(),
	enable_synonyms: z.boolean().nullish(),
	synonym_prefix: z.boolean().nullish(),
	demote_synonym_match: z.boolean().nullish(),
	synonym_num_typos: z.union([z.number(), z.string()]).nullish(),
	pinned_hits: z.string().nullish(),
	hidden_hits: z.string().nullish(),
	curation_tags: z.string().nullish(),
	highlight_fields: z.string().nullish(),
	rerank_hybrid_matches: z.boolean().nullish(),
	split_join_tokens: z.string().nullish(),
	pre_segmented_query: z.boolean().nullish(),
	preset: z.string().nullish(),
	enable_curations: z.boolean().nullish(),
	prioritize_exact_match: z.boolean().nullish(),
	max_candidates: z.union([z.number(), z.string()]).nullish(),
	prioritize_token_position: z.boolean().nullish(),
	prioritize_num_matching_fields: z.boolean().nullish(),
	enable_typos_for_numerical_tokens: z.boolean().nullish(),
	exhaustive_search: z.boolean().nullish(),
	search_cutoff_ms: z.union([z.number(), z.string()]).nullish(),
	limit_hits: z.union([z.number(), z.string()]).nullish(),
	use_cache: z.boolean().nullish(),
	cache_ttl: z.union([z.number(), z.string()]).nullish(),
	min_len_1typo: z.union([z.number(), z.string()]).nullish(),
	min_len_2typo: z.union([z.number(), z.string()]).nullish(),
	vector_query: z.string().nullish(),
	remote_embedding_timeout_ms: z.union([z.number(), z.string()]).nullish(),
	remote_embedding_num_tries: z.union([z.number(), z.string()]).nullish(),
	facet_strategy: z.string().nullish(),
	stopwords: z.string().nullish(),
	facet_return_parent: z.string().nullish(),
	facet_sample_percent: z.union([z.number(), z.string()]).nullish(),
	facet_sample_threshold: z.union([z.number(), z.string()]).nullish(),
	facet_sample_slope: z.union([z.number(), z.string()]).nullish(),
	voice_query: z.string().nullish(),
	conversation: z.boolean().nullish(),
	conversation_model_id: anyId.nullish(),
	conversation_id: anyId.nullish(),
	diversity_lambda: z.union([z.number(), z.string()]).nullish(),
});
const multiSearchCollectionParametersRecord = z.looseObject({
	'x-typesense-api-key': z.string().nullish(),
	q: z.string().nullish(),
	query_by: z.string().nullish(),
	nl_query: z.boolean().nullish(),
	nl_model_id: anyId.nullish(),
	nl_query_prompt_cache_ttl: z.union([z.number(), z.string()]).nullish(),
	query_by_weights: z.string().nullish(),
	text_match_type: z.string().nullish(),
	prefix: z.string().nullish(),
	infix: z.string().nullish(),
	max_extra_prefix: z.union([z.number(), z.string()]).nullish(),
	max_extra_suffix: z.union([z.number(), z.string()]).nullish(),
	filter_by: z.string().nullish(),
	enable_lazy_filter: z.boolean().nullish(),
	max_filter_by_candidates: z.union([z.number(), z.string()]).nullish(),
	sort_by: z.string().nullish(),
	facet_by: z.string().nullish(),
	max_facet_values: z.union([z.number(), z.string()]).nullish(),
	facet_query: z.string().nullish(),
	facet_query_num_typos: z.union([z.number(), z.string()]).nullish(),
	num_typos: z.string().nullish(),
	page: z.union([z.number(), z.string()]).nullish(),
	per_page: z.union([z.number(), z.string()]).nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
	offset: z.union([z.number(), z.string()]).nullish(),
	group_by: z.string().nullish(),
	group_limit: z.union([z.number(), z.string()]).nullish(),
	group_missing_values: z.boolean().nullish(),
	group_max_candidates: z.union([z.number(), z.string()]).nullish(),
	include_fields: z.string().nullish(),
	exclude_fields: z.string().nullish(),
	highlight_full_fields: z.string().nullish(),
	highlight_affix_num_tokens: z.union([z.number(), z.string()]).nullish(),
	highlight_start_tag: z.string().nullish(),
	highlight_end_tag: z.string().nullish(),
	enable_highlight_v1: z.boolean().nullish(),
	snippet_threshold: z.union([z.number(), z.string()]).nullish(),
	drop_tokens_threshold: z.union([z.number(), z.string()]).nullish(),
	drop_tokens_mode: z.string().nullish(),
	typo_tokens_threshold: z.union([z.number(), z.string()]).nullish(),
	enable_typos_for_alpha_numerical_tokens: z.boolean().nullish(),
	filter_curated_hits: z.boolean().nullish(),
	enable_synonyms: z.boolean().nullish(),
	synonym_sets: z.string().nullish(),
	enable_analytics: z.boolean().nullish(),
	analytics_tag: z.string().nullish(),
	synonym_prefix: z.boolean().nullish(),
	demote_synonym_match: z.boolean().nullish(),
	synonym_num_typos: z.union([z.number(), z.string()]).nullish(),
	pinned_hits: z.string().nullish(),
	hidden_hits: z.string().nullish(),
	curation_tags: z.string().nullish(),
	highlight_fields: z.string().nullish(),
	rerank_hybrid_matches: z.boolean().nullish(),
	split_join_tokens: z.string().nullish(),
	pre_segmented_query: z.boolean().nullish(),
	preset: z.string().nullish(),
	enable_curations: z.boolean().nullish(),
	prioritize_exact_match: z.boolean().nullish(),
	max_candidates: z.union([z.number(), z.string()]).nullish(),
	prioritize_token_position: z.boolean().nullish(),
	prioritize_num_matching_fields: z.boolean().nullish(),
	enable_typos_for_numerical_tokens: z.boolean().nullish(),
	exhaustive_search: z.boolean().nullish(),
	search_cutoff_ms: z.union([z.number(), z.string()]).nullish(),
	limit_hits: z.union([z.number(), z.string()]).nullish(),
	use_cache: z.boolean().nullish(),
	cache_ttl: z.union([z.number(), z.string()]).nullish(),
	min_len_1typo: z.union([z.number(), z.string()]).nullish(),
	min_len_2typo: z.union([z.number(), z.string()]).nullish(),
	vector_query: z.string().nullish(),
	remote_embedding_timeout_ms: z.union([z.number(), z.string()]).nullish(),
	remote_embedding_num_tries: z.union([z.number(), z.string()]).nullish(),
	facet_strategy: z.string().nullish(),
	stopwords: z.string().nullish(),
	facet_return_parent: z.string().nullish(),
	facet_sample_percent: z.union([z.number(), z.string()]).nullish(),
	facet_sample_threshold: z.union([z.number(), z.string()]).nullish(),
	facet_sample_slope: z.union([z.number(), z.string()]).nullish(),
	voice_query: z.string().nullish(),
	collection: z.string().nullish(),
	validate_field_names: z.boolean().nullish(),
	diversity_lambda: z.union([z.number(), z.string()]).nullish(),
});
const multiSearchSearchesParameterRecord = z.looseObject({
	union: z.boolean().nullish(),
	remove_duplicates: z.boolean().nullish(),
	searches: z.array(multiSearchCollectionParametersRecord).nullish(),
});
const presetSchemaRecord = z.looseObject({
	name: z.string().nullish(),
	value: z
		.union([searchParametersRecord, multiSearchSearchesParameterRecord])
		.nullish(),
});
const searchParametersInput = z.strictObject({
	q: z
		.string()
		.optional()
		.describe(
			'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
		),
	query_by: z
		.string()
		.optional()
		.describe(
			'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
		),
	validate_field_names: z
		.boolean()
		.optional()
		.describe(
			'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.',
		),
	nl_query: z
		.boolean()
		.optional()
		.describe('Whether to use natural language processing to parse the query.'),
	nl_model_id: identifier
		.optional()
		.describe('The ID of the natural language model to use.'),
	nl_query_prompt_cache_ttl: z
		.number()
		.int()
		.optional()
		.describe(
			'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.',
		),
	query_by_weights: z
		.string()
		.optional()
		.describe(
			'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
		),
	text_match_type: z
		.string()
		.optional()
		.describe(
			'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
		),
	prefix: z
		.string()
		.optional()
		.describe(
			'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
		),
	infix: z
		.string()
		.optional()
		.describe(
			'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
		),
	max_extra_prefix: z
		.number()
		.int()
		.optional()
		.describe(
			'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
		),
	max_extra_suffix: z
		.number()
		.int()
		.optional()
		.describe(
			'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
		),
	filter_by: z
		.string()
		.optional()
		.describe(
			'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
		),
	enable_lazy_filter: z
		.boolean()
		.optional()
		.describe(
			'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false',
		),
	max_filter_by_candidates: z
		.number()
		.int()
		.optional()
		.describe(
			'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
		),
	sort_by: z
		.string()
		.optional()
		.describe(
			'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
		),
	facet_by: z
		.string()
		.optional()
		.describe(
			'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
		),
	max_facet_values: z
		.number()
		.int()
		.optional()
		.describe('Maximum number of facet values to be returned.'),
	facet_query: z
		.string()
		.optional()
		.describe(
			'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
		),
	facet_query_num_typos: z
		.number()
		.int()
		.optional()
		.describe('Controls the fuzziness of the facet query filter. Default: 2.'),
	num_typos: z
		.string()
		.optional()
		.describe(
			'The number of typographical errors (1 or 2) that would be tolerated. Default: 2',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Results from this specific page number would be fetched.'),
	per_page: z
		.number()
		.int()
		.optional()
		.describe('Number of results to fetch per page. Default: 10'),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.',
		),
	offset: z
		.number()
		.int()
		.optional()
		.describe(
			'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
		),
	group_by: z
		.string()
		.optional()
		.describe(
			'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
		),
	group_limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3',
		),
	group_missing_values: z
		.boolean()
		.optional()
		.describe(
			'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true',
		),
	group_max_candidates: z
		.number()
		.int()
		.optional()
		.describe(
			'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.',
		),
	include_fields: z
		.string()
		.optional()
		.describe(
			'List of fields from the document to include in the search result',
		),
	exclude_fields: z
		.string()
		.optional()
		.describe(
			'List of fields from the document to exclude in the search result',
		),
	highlight_full_fields: z
		.string()
		.optional()
		.describe(
			'List of fields which should be highlighted fully without snippeting',
		),
	highlight_affix_num_tokens: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of tokens that should surround the highlighted text on each side. Default: 4',
		),
	highlight_start_tag: z
		.string()
		.optional()
		.describe(
			'The start tag used for the highlighted snippets. Default: `<mark>`',
		),
	highlight_end_tag: z
		.string()
		.optional()
		.describe(
			'The end tag used for the highlighted snippets. Default: `</mark>`',
		),
	enable_highlight_v1: z
		.boolean()
		.optional()
		.describe(
			'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true',
		),
	enable_analytics: z
		.boolean()
		.optional()
		.describe(
			'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).',
		),
	analytics_tag: z
		.string()
		.optional()
		.describe(
			'A tag recorded with the analytics events this search query generates.',
		),
	snippet_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30',
		),
	synonym_sets: z
		.string()
		.optional()
		.describe('List of synonym set names to associate with this search query'),
	drop_tokens_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 1',
		),
	drop_tokens_mode: z
		.enum(['right_to_left', 'left_to_right', 'both_sides:3'])
		.optional()
		.describe(
			'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results.',
		),
	typo_tokens_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 1',
		),
	enable_typos_for_alpha_numerical_tokens: z
		.boolean()
		.optional()
		.describe(
			'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.',
		),
	filter_curated_hits: z
		.boolean()
		.optional()
		.describe(
			'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false',
		),
	enable_synonyms: z
		.boolean()
		.optional()
		.describe(
			'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true',
		),
	synonym_prefix: z
		.boolean()
		.optional()
		.describe(
			'Allow synonym resolution on word prefixes in the query. Default: false',
		),
	demote_synonym_match: z
		.boolean()
		.optional()
		.describe(
			'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false',
		),
	synonym_num_typos: z
		.number()
		.int()
		.optional()
		.describe(
			'Allow synonym resolution on typo-corrected words in the query. Default: 0',
		),
	pinned_hits: z
		.string()
		.optional()
		.describe(
			"A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.",
		),
	hidden_hits: z
		.string()
		.optional()
		.describe(
			"A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`. You could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.",
		),
	curation_tags: z
		.string()
		.optional()
		.describe(
			'Comma separated list of tags to trigger the curations rules that match the tags.',
		),
	highlight_fields: z
		.string()
		.optional()
		.describe(
			"A list of custom fields that must be highlighted even if you don't query for them",
		),
	rerank_hybrid_matches: z
		.boolean()
		.optional()
		.describe(
			'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.',
		),
	split_join_tokens: z
		.string()
		.optional()
		.describe(
			'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.',
		),
	pre_segmented_query: z
		.boolean()
		.optional()
		.describe(
			'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying. Set this parameter to true to do the same',
		),
	preset: z
		.string()
		.optional()
		.describe(
			'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.',
		),
	enable_curations: z
		.boolean()
		.optional()
		.describe(
			'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false',
		),
	prioritize_exact_match: z
		.boolean()
		.optional()
		.describe(
			'Set this parameter to true to ensure that an exact match is ranked above the others',
		),
	max_candidates: z
		.number()
		.int()
		.optional()
		.describe(
			'Control the number of words that Typesense considers for typo and prefix searching.',
		),
	prioritize_token_position: z
		.boolean()
		.optional()
		.describe(
			'Make Typesense prioritize documents where the query words appear earlier in the text.',
		),
	prioritize_num_matching_fields: z
		.boolean()
		.optional()
		.describe(
			'Make Typesense prioritize documents where the query words appear in more number of fields.',
		),
	enable_typos_for_numerical_tokens: z
		.boolean()
		.optional()
		.describe('Make Typesense disable typos for numerical tokens.'),
	exhaustive_search: z
		.boolean()
		.optional()
		.describe(
			'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).',
		),
	search_cutoff_ms: z
		.number()
		.int()
		.optional()
		.describe(
			'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.',
		),
	limit_hits: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.',
		),
	use_cache: z
		.boolean()
		.optional()
		.describe(
			'Enable server side caching of search query results. By default, caching is disabled.',
		),
	cache_ttl: z
		.number()
		.int()
		.optional()
		.describe(
			'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.',
		),
	min_len_1typo: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.',
		),
	min_len_2typo: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.',
		),
	vector_query: z
		.string()
		.optional()
		.describe(
			'Vector query expression for fetching documents "closest" to a given query/document vector.',
		),
	remote_embedding_timeout_ms: z
		.number()
		.int()
		.optional()
		.describe('Timeout (in milliseconds) for fetching remote embeddings.'),
	remote_embedding_num_tries: z
		.number()
		.int()
		.optional()
		.describe('Number of times to retry fetching remote embeddings.'),
	facet_strategy: z
		.string()
		.optional()
		.describe(
			'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).',
		),
	stopwords: z
		.string()
		.optional()
		.describe(
			'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.',
		),
	facet_return_parent: z
		.string()
		.optional()
		.describe(
			'Comma separated string of nested facet fields whose parent object should be returned in facet response.',
		),
	facet_sample_percent: z
		.number()
		.int()
		.optional()
		.describe(
			'Percentage of hits that will be used to estimate facet counts. Default: 100.',
		),
	facet_sample_threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum number of hits above which the facet counts are sampled. Default: 0.',
		),
	facet_sample_slope: z
		.number()
		.optional()
		.describe(
			'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.',
		),
	voice_query: z
		.string()
		.optional()
		.describe('The base64 encoded audio file in 16 khz 16-bit WAV format.'),
	conversation: z
		.boolean()
		.optional()
		.describe('Enable conversational search.'),
	conversation_model_id: identifier
		.optional()
		.describe('The Id of Conversation Model to be used.'),
	conversation_id: identifier
		.optional()
		.describe(
			'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.',
		),
	diversity_lambda: z
		.number()
		.optional()
		.describe(
			'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.',
		),
});
const multiSearchSearchesParameterInput = z.strictObject({
	union: z
		.boolean()
		.optional()
		.describe(
			'When true, merges the search results from each search query into a single ordered set of hits.',
		),
	remove_duplicates: z
		.boolean()
		.optional()
		.describe(
			'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.',
		),
	searches: z.array(multiSearchCollectionParametersInput),
});
const apiKeyRecord = z.looseObject({
	id: anyId.nullish(),
	value_prefix: z.string().nullish(),
	value: z.string().nullish(),
	description: z.string().nullish(),
	actions: z.array(z.string().nullable()).nullish(),
	collections: z.array(z.string().nullable()).nullish(),
	expires_at: z.union([z.number(), z.string()]).nullish(),
	autodelete: z.boolean().nullish(),
});
const analyticsRuleRecord = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	collection: z.string().nullish(),
	event_type: z.string().nullish(),
	rule_tag: z.string().nullish(),
	params: z
		.looseObject({
			destination_collection: z.string().nullish(),
			limit: z.union([z.number(), z.string()]).nullish(),
			capture_search_requests: z.boolean().nullish(),
			meta_fields: z.array(z.string().nullable()).nullish(),
			expand_query: z.boolean().nullish(),
			counter_field: z.string().nullish(),
			weight: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
});
const analyticsRuleCreateInput = z.strictObject({
	name: z.string(),
	type: z.enum(['popular_queries', 'nohits_queries', 'counter', 'log']),
	collection: z.string(),
	event_type: z.string(),
	rule_tag: z.string().optional(),
	params: z
		.strictObject({
			destination_collection: z.string().optional(),
			limit: z.number().int().optional(),
			capture_search_requests: z.boolean().optional(),
			meta_fields: z.array(z.string()).optional(),
			expand_query: z.boolean().optional(),
			counter_field: z.string().optional(),
			weight: z.number().int().optional(),
		})
		.optional(),
});
const conversationModelSchemaRecord = z.looseObject({
	id: anyId.nullish(),
	model_name: z.string().nullish(),
	max_bytes: z.union([z.number(), z.string()]).nullish(),
	history_collection: z.string().nullish(),
	api_key: z.string().nullish(),
	account_id: anyId.nullish(),
	system_prompt: z.string().nullish(),
	ttl: z.union([z.number(), z.string()]).nullish(),
	vllm_url: z.string().nullish(),
	openai_url: z.string().nullish(),
	openai_path: z.string().nullish(),
	url: z.string().nullish(),
});
const nLSearchModelSchemaRecord = z.looseObject({
	id: anyId.nullish(),
	model_name: z.string().nullish(),
	api_key: z.string().nullish(),
	api_url: z.string().nullish(),
	url: z.string().nullish(),
	max_bytes: z.union([z.number(), z.string()]).nullish(),
	temperature: z.union([z.number(), z.string()]).nullish(),
	system_prompt: z.string().nullish(),
	top_p: z.union([z.number(), z.string()]).nullish(),
	top_k: z.union([z.number(), z.string()]).nullish(),
	stop_sequences: z.array(z.string().nullable()).nullish(),
	api_version: z.string().nullish(),
	project_id: anyId.nullish(),
	access_token: z.string().nullish(),
	refresh_token: z.string().nullish(),
	client_id: anyId.nullish(),
	client_secret: z.string().nullish(),
	service_account: z
		.looseObject({
			client_email: z.string().nullish(),
			private_key: z.string().nullish(),
			token_uri: z.string().nullish(),
		})
		.nullish(),
	region: z.string().nullish(),
	max_output_tokens: z.union([z.number(), z.string()]).nullish(),
	account_id: anyId.nullish(),
});
export const typesenseEndpointInputSchemas = {
	'collections.list': z.strictObject({
		exclude_fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields from the collection to exclude from the response',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of collections to fetch. Default: returns all collections.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Identifies the starting point to return collections when paginating.',
			),
	}),
	'collections.get': z.strictObject({
		collectionName: ownKey.describe('The name of the collection to retrieve'),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'collections.create': z.strictObject({
		src_name: z
			.string()
			.optional()
			.describe(
				'Name of an existing collection to clone. The new collection copies its fields and settings, but not its `metadata`, and only `name` is read from the request body.',
			),
		copy_documents: z
			.literal(true)
			.optional()
			.describe(
				'true copies the documents of src_name too. Leave it out to copy the settings only.',
			),
		body: z
			.strictObject({
				name: z.string().describe('Name of the collection'),
				fields: z
					.array(fieldInput)
					.optional()
					.describe(
						'The fields. Leave them out only when src_name copies another collection.',
					),
				default_sorting_field: z
					.string()
					.optional()
					.describe(
						'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
					),
				token_separators: z
					.array(z.string().min(1))
					.optional()
					.describe(
						'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.',
					),
				synonym_sets: z
					.array(z.string())
					.optional()
					.describe(
						'List of synonym set names to associate with this collection',
					),
				enable_nested_fields: z
					.boolean()
					.optional()
					.describe(
						'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
					),
				symbols_to_index: z
					.array(z.string().min(1))
					.optional()
					.describe('List of symbols or special characters to be indexed.'),
				curation_sets: z
					.array(z.string())
					.optional()
					.describe(
						'List of curation set names to associate with this collection',
					),
				voice_query_model: voiceQueryModelCollectionConfigInput
					.optional()
					.describe('Configuration for the voice query model'),
				metadata: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Optional details about the collection, e.g., when it was created, who created it etc.',
					),
			})
			.refine(unmasked, {
				message:
					'A saved key shows as asterisks. Leave the field out, or send the real key.',
			}),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'collections.update': z.strictObject({
		collectionName: ownKey.describe('The name of the collection to update'),
		body: z
			.strictObject({
				fields: z
					.array(fieldInput)
					.optional()
					.describe('A list of fields for querying, filtering and faceting'),
				synonym_sets: z
					.array(z.string())
					.optional()
					.describe(
						'List of synonym set names to associate with this collection',
					),
				curation_sets: z
					.array(z.string())
					.optional()
					.describe(
						'List of curation set names to associate with this collection',
					),
				metadata: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Optional details about the collection, e.g., when it was created, who created it etc.',
					),
			})
			.refine(unmasked, {
				message:
					'A saved key shows as asterisks. Leave the field out, or send the real key.',
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'collections.remove': z.strictObject({
		collectionName: ownKey.describe('The name of the collection to delete'),
		compact_store: z
			.boolean()
			.optional()
			.describe(
				"Compact the on-disk store's key range for the collection after deleting it, to reclaim disk space immediately. Default: false.",
			),
	}),
	'collections.listSchemaChanges': z.strictObject({}),
	'documents.search': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to search for the document under',
		),
		q: z
			.string()
			.optional()
			.describe(
				'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
			),
		query_by: z
			.string()
			.optional()
			.describe(
				'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
			),
		validate_field_names: z
			.boolean()
			.optional()
			.describe(
				'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.',
			),
		nl_query: z
			.boolean()
			.optional()
			.describe(
				'Whether to use natural language processing to parse the query.',
			),
		nl_model_id: identifier
			.optional()
			.describe('The ID of the natural language model to use.'),
		nl_query_prompt_cache_ttl: z
			.number()
			.int()
			.optional()
			.describe(
				'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.',
			),
		query_by_weights: z
			.string()
			.optional()
			.describe(
				'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
			),
		text_match_type: z
			.string()
			.optional()
			.describe(
				'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
			),
		prefix: z
			.string()
			.optional()
			.describe(
				'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
			),
		infix: z
			.string()
			.optional()
			.describe(
				'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
			),
		max_extra_prefix: z
			.number()
			.int()
			.optional()
			.describe(
				'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
			),
		max_extra_suffix: z
			.number()
			.int()
			.optional()
			.describe(
				'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
			),
		filter_by: z
			.string()
			.optional()
			.describe(
				'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
			),
		enable_lazy_filter: z
			.boolean()
			.optional()
			.describe(
				'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false',
			),
		max_filter_by_candidates: z
			.number()
			.int()
			.optional()
			.describe(
				'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
			),
		sort_by: z
			.string()
			.optional()
			.describe(
				'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
			),
		facet_by: z
			.string()
			.optional()
			.describe(
				'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
			),
		max_facet_values: z
			.number()
			.int()
			.optional()
			.describe('Maximum number of facet values to be returned.'),
		facet_query: z
			.string()
			.optional()
			.describe(
				'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
			),
		facet_query_num_typos: z
			.number()
			.int()
			.optional()
			.describe(
				'Controls the fuzziness of the facet query filter. Default: 2.',
			),
		num_typos: z
			.string()
			.optional()
			.describe(
				'The number of typographical errors (1 or 2) that would be tolerated. Default: 2',
			),
		page: z
			.number()
			.int()
			.optional()
			.describe('Results from this specific page number would be fetched.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of results to fetch per page. Default: 10'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
			),
		group_by: z
			.string()
			.optional()
			.describe(
				'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
			),
		group_limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3',
			),
		group_missing_values: z
			.boolean()
			.optional()
			.describe(
				'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true',
			),
		group_max_candidates: z
			.number()
			.int()
			.optional()
			.describe(
				'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.',
			),
		include_fields: z
			.string()
			.optional()
			.describe(
				'List of fields from the document to include in the search result',
			),
		exclude_fields: z
			.string()
			.optional()
			.describe(
				'List of fields from the document to exclude in the search result',
			),
		highlight_full_fields: z
			.string()
			.optional()
			.describe(
				'List of fields which should be highlighted fully without snippeting',
			),
		highlight_affix_num_tokens: z
			.number()
			.int()
			.optional()
			.describe(
				'The number of tokens that should surround the highlighted text on each side. Default: 4',
			),
		highlight_start_tag: z
			.string()
			.optional()
			.describe(
				'The start tag used for the highlighted snippets. Default: `<mark>`',
			),
		highlight_end_tag: z
			.string()
			.optional()
			.describe(
				'The end tag used for the highlighted snippets. Default: `</mark>`',
			),
		enable_highlight_v1: z
			.boolean()
			.optional()
			.describe(
				'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true',
			),
		enable_analytics: z
			.boolean()
			.optional()
			.describe(
				'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).',
			),
		analytics_tag: z
			.string()
			.optional()
			.describe(
				'A tag recorded with the analytics events this search query generates.',
			),
		snippet_threshold: z
			.number()
			.int()
			.optional()
			.describe(
				'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30',
			),
		synonym_sets: z
			.string()
			.optional()
			.describe(
				'List of synonym set names to associate with this search query',
			),
		drop_tokens_threshold: z
			.number()
			.int()
			.optional()
			.describe(
				'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10',
			),
		drop_tokens_mode: z
			.enum(['right_to_left', 'left_to_right', 'both_sides:3'])
			.optional()
			.describe(
				'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results.',
			),
		typo_tokens_threshold: z
			.number()
			.int()
			.optional()
			.describe(
				'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100',
			),
		enable_typos_for_alpha_numerical_tokens: z
			.boolean()
			.optional()
			.describe(
				'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.',
			),
		filter_curated_hits: z
			.boolean()
			.optional()
			.describe(
				'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false',
			),
		enable_synonyms: z
			.boolean()
			.optional()
			.describe(
				'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true',
			),
		synonym_prefix: z
			.boolean()
			.optional()
			.describe(
				'Allow synonym resolution on word prefixes in the query. Default: false',
			),
		demote_synonym_match: z
			.boolean()
			.optional()
			.describe(
				'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false',
			),
		synonym_num_typos: z
			.number()
			.int()
			.optional()
			.describe(
				'Allow synonym resolution on typo-corrected words in the query. Default: 0',
			),
		pinned_hits: z
			.string()
			.optional()
			.describe(
				"A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.",
			),
		hidden_hits: z
			.string()
			.optional()
			.describe(
				"A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`. You could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.",
			),
		curation_tags: z
			.string()
			.optional()
			.describe(
				'Comma separated list of tags to trigger the curations rules that match the tags.',
			),
		highlight_fields: z
			.string()
			.optional()
			.describe(
				"A list of custom fields that must be highlighted even if you don't query for them",
			),
		rerank_hybrid_matches: z
			.boolean()
			.optional()
			.describe(
				'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.',
			),
		split_join_tokens: z
			.string()
			.optional()
			.describe(
				'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.',
			),
		pre_segmented_query: z
			.boolean()
			.optional()
			.describe(
				'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying. Set this parameter to true to do the same',
			),
		preset: z
			.string()
			.optional()
			.describe(
				'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.',
			),
		enable_curations: z
			.boolean()
			.optional()
			.describe(
				'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false',
			),
		prioritize_exact_match: z
			.boolean()
			.optional()
			.describe(
				'Set this parameter to true to ensure that an exact match is ranked above the others',
			),
		max_candidates: z
			.number()
			.int()
			.optional()
			.describe(
				'Control the number of words that Typesense considers for typo and prefix searching.',
			),
		prioritize_token_position: z
			.boolean()
			.optional()
			.describe(
				'Make Typesense prioritize documents where the query words appear earlier in the text.',
			),
		prioritize_num_matching_fields: z
			.boolean()
			.optional()
			.describe(
				'Make Typesense prioritize documents where the query words appear in more number of fields.',
			),
		enable_typos_for_numerical_tokens: z
			.boolean()
			.optional()
			.describe('Make Typesense disable typos for numerical tokens.'),
		exhaustive_search: z
			.boolean()
			.optional()
			.describe(
				'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).',
			),
		search_cutoff_ms: z
			.number()
			.int()
			.optional()
			.describe(
				'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.',
			),
		limit_hits: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.',
			),
		use_cache: z
			.boolean()
			.optional()
			.describe(
				'Enable server side caching of search query results. By default, caching is disabled.',
			),
		cache_ttl: z
			.number()
			.int()
			.optional()
			.describe(
				'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.',
			),
		min_len_1typo: z
			.number()
			.int()
			.optional()
			.describe(
				'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.',
			),
		min_len_2typo: z
			.number()
			.int()
			.optional()
			.describe(
				'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.',
			),
		vector_query: z
			.string()
			.optional()
			.describe(
				'Vector query expression for fetching documents "closest" to a given query/document vector.',
			),
		remote_embedding_timeout_ms: z
			.number()
			.int()
			.optional()
			.describe('Timeout (in milliseconds) for fetching remote embeddings.'),
		remote_embedding_num_tries: z
			.number()
			.int()
			.optional()
			.describe('Number of times to retry fetching remote embeddings.'),
		facet_strategy: z
			.string()
			.optional()
			.describe(
				'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).',
			),
		stopwords: z
			.string()
			.optional()
			.describe(
				'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.',
			),
		facet_return_parent: z
			.string()
			.optional()
			.describe(
				'Comma separated string of nested facet fields whose parent object should be returned in facet response.',
			),
		facet_sample_percent: z
			.number()
			.int()
			.optional()
			.describe(
				'Percentage of hits that will be used to estimate facet counts. Default: 100.',
			),
		facet_sample_threshold: z
			.number()
			.int()
			.optional()
			.describe(
				'Minimum number of hits above which the facet counts are sampled. Default: 0.',
			),
		facet_sample_slope: z
			.number()
			.optional()
			.describe(
				'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.',
			),
		voice_query: z
			.string()
			.optional()
			.describe('The base64 encoded audio file in 16 khz 16-bit WAV format.'),
		conversation: z
			.boolean()
			.optional()
			.describe('Enable conversational search.'),
		conversation_model_id: identifier
			.optional()
			.describe('The Id of Conversation Model to be used.'),
		conversation_id: identifier
			.optional()
			.describe(
				'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.',
			),
		diversity_lambda: z
			.number()
			.optional()
			.describe(
				'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.',
			),
	}),
	'documents.searchMany': z.strictObject({
		q: z
			.string()
			.optional()
			.describe(
				'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
			),
		page: z
			.number()
			.int()
			.optional()
			.describe('Results from this specific page number would be fetched.'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of results to fetch per page. Default: 10'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
			),
		conversation: z
			.boolean()
			.optional()
			.describe('Enable conversational search.'),
		conversation_model_id: identifier
			.optional()
			.describe('The Id of Conversation Model to be used.'),
		conversation_id: identifier
			.optional()
			.describe(
				'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.',
			),
		limit_multi_searches: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.',
			),
		body: z.strictObject({
			union: z
				.boolean()
				.optional()
				.describe(
					'When true, merges the search results from each search query into a single ordered set of hits.',
				),
			remove_duplicates: z
				.boolean()
				.optional()
				.describe(
					'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.',
				),
			searches: z.array(multiSearchCollectionParametersInput),
		}),
	}),
	'documents.get': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to search for the document under',
		),
		documentId: ownKey.describe('The Document ID'),
		include_fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields from the document to include in the response',
			),
		exclude_fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields from the document to exclude from the response',
			),
	}),
	'documents.export': z.strictObject({
		collectionName: ownKey.describe('The name of the collection'),
		filter_by: z
			.string()
			.optional()
			.describe(
				'Filter conditions for refining your search results. Separate multiple conditions with &&.',
			),
		include_fields: z
			.string()
			.optional()
			.describe(
				'List of fields from the document to include in the search result',
			),
		exclude_fields: z
			.string()
			.optional()
			.describe(
				'List of fields from the document to exclude in the search result',
			),
		batch_size: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of documents the server reads and sends per chunk of the response. A larger value speeds up the export, but the server holds each chunk in memory. The default is 100.',
			),
	}),
	// Open JSON in body: the API leaves the shape to the customer or does not document it.
	'documents.create': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to add the document to',
		),
		dirty_values: z
			.enum(['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'])
			.optional()
			.describe('Dealing with Dirty Data'),
		remote_embedding_timeout_ms: z
			.number()
			.int()
			.optional()
			.describe(
				'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
			),
		remote_embedding_num_tries: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of times to retry fetching remote embeddings. Default: 2.',
			),
		body: z
			.record(z.string(), z.json())
			.describe(
				'The document, with the fields of the collection. Leave out id to get one.',
			),
	}),
	// Open JSON in body: the API leaves the shape to the customer or does not document it.
	'documents.update': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to search for the document under',
		),
		documentId: ownKey.describe('The Document ID'),
		dirty_values: z
			.enum(['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'])
			.optional()
			.describe('Dealing with Dirty Data'),
		body: z.record(z.string(), z.json()),
	}),
	// Open JSON in body: the API leaves the shape to the customer or does not document it.
	'documents.import': z.strictObject({
		collectionName: ownKey.describe('The name of the collection'),
		batch_size: z.number().int().optional(),
		return_id: z
			.boolean()
			.optional()
			.describe(
				"Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
			),
		remote_embedding_batch_size: z.number().int().optional(),
		remote_embedding_timeout_ms: z
			.number()
			.int()
			.optional()
			.describe(
				'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
			),
		remote_embedding_num_tries: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of times to retry fetching remote embeddings. Default: 2.',
			),
		return_doc: z.boolean().optional(),
		action: z.enum(['create', 'update', 'upsert', 'emplace']).optional(),
		dirty_values: z
			.enum(['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'])
			.optional(),
		body: z
			.array(z.record(z.string(), z.json()))
			.min(1)
			.describe(
				'The documents. Each one needs its fields, and an id to change one that exists.',
			),
	}),
	// Open JSON in body: the API leaves the shape to the customer or does not document it.
	'documents.updateMany': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to update documents in',
		),
		filter_by: z
			.string()
			.trim()
			.min(1)
			.describe(
				'Which documents to change, such as in_stock:false && price:<10. * means all of them.',
			),
		body: z.record(z.string(), z.json()),
	}),
	'documents.remove': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to search for the document under',
		),
		documentId: ownKey.describe('The Document ID'),
		ignore_not_found: z
			.boolean()
			.optional()
			.describe(
				'Respond 200 with `{"id": documentId}` instead of 404 when the document doesn\'t exist.',
			),
	}),
	'documents.removeMany': z.strictObject({
		collectionName: ownKey.describe(
			'The name of the collection to delete documents from',
		),
		filter_by: z
			.string()
			.trim()
			.min(1)
			.refine(
				narrow,
				'A bare * matches every document. Name a real condition, or use collections.remove.',
			)
			.describe(
				'Which documents to delete, such as in_stock:false && price:<10.',
			),
		batch_size: z
			.number()
			.int()
			.optional()
			.describe(
				'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
			),
	}),
	'aliases.list': z.strictObject({}),
	'aliases.get': z.strictObject({
		aliasName: ownKey.describe('The name of the alias to retrieve'),
	}),
	'aliases.save': z.strictObject({
		aliasName: ownKey.describe('The name of the alias to create/update'),
		body: z.strictObject({
			collection_name: z
				.string()
				.describe('Name of the collection you wish to map the alias to'),
		}),
	}),
	'aliases.remove': z.strictObject({
		aliasName: ownKey.describe('The name of the alias to delete'),
	}),
	'synonyms.list': z.strictObject({}),
	'synonyms.get': z.strictObject({
		synonymSetName: ownKey.describe('The name of the synonym set to retrieve'),
	}),
	'synonyms.save': z.strictObject({
		synonymSetName: ownKey.describe(
			'The name of the synonym set to create/update',
		),
		body: z.strictObject({
			items: z.array(synonymItemSchemaInput).describe('Array of synonym items'),
		}),
	}),
	'synonyms.remove': z.strictObject({
		synonymSetName: ownKey.describe('The name of the synonym set to delete'),
	}),
	'synonyms.listItems': z.strictObject({
		synonymSetName: ownKey.describe(
			'The name of the synonym set to retrieve items for',
		),
	}),
	'synonyms.getItem': z.strictObject({
		synonymSetName: ownKey.describe('The name of the synonym set'),
		itemId: ownKey.describe('The id of the synonym item to retrieve'),
	}),
	'synonyms.saveItem': z.strictObject({
		synonymSetName: ownKey.describe('The name of the synonym set'),
		itemId: ownKey.describe('The id of the synonym item to upsert'),
		body: z.strictObject({
			synonyms: z
				.array(z.string())
				.describe('Array of words that should be considered as synonyms'),
			root: z
				.string()
				.optional()
				.describe(
					'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
				),
			locale: z
				.string()
				.optional()
				.describe(
					'Locale for the synonym, leave blank to use the standard tokenizer',
				),
			symbols_to_index: z
				.array(z.string())
				.optional()
				.describe(
					'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
				),
		}),
	}),
	'synonyms.removeItem': z.strictObject({
		synonymSetName: ownKey.describe('The name of the synonym set'),
		itemId: ownKey.describe('The id of the synonym item to delete'),
	}),
	'curations.list': z.strictObject({}),
	'curations.get': z.strictObject({
		curationSetName: ownKey.describe(
			'The name of the curation set to retrieve',
		),
	}),
	'curations.save': z.strictObject({
		curationSetName: ownKey.describe(
			'The name of the curation set to create/update',
		),
		body: z.strictObject({
			items: z
				.array(curationItemCreateSchemaInput)
				.describe('Array of curation items'),
			description: z
				.string()
				.optional()
				.describe('Optional description for the curation set'),
		}),
	}),
	'curations.remove': z.strictObject({
		curationSetName: ownKey.describe('The name of the curation set to delete'),
	}),
	'curations.listItems': z.strictObject({
		curationSetName: ownKey.describe(
			'The name of the curation set to retrieve items for',
		),
	}),
	'curations.getItem': z.strictObject({
		curationSetName: ownKey.describe('The name of the curation set'),
		itemId: ownKey.describe('The id of the curation item to retrieve'),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'curations.saveItem': z.strictObject({
		curationSetName: ownKey.describe('The name of the curation set'),
		itemId: ownKey.describe('The id of the curation item to upsert'),
		body: z.strictObject({
			rule: curationRuleInput,
			includes: z
				.array(curationIncludeInput)
				.optional()
				.describe(
					'List of document `id`s that should be included in the search results with their corresponding `position`s.',
				),
			excludes: z
				.array(curationExcludeInput)
				.optional()
				.describe(
					'List of document `id`s that should be excluded from the search results.',
				),
			filter_by: z
				.string()
				.optional()
				.describe(
					'A filter by clause that is applied to any search query that matches the curation rule.',
				),
			remove_matched_tokens: z
				.boolean()
				.optional()
				.describe(
					"Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.",
				),
			metadata: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.',
				),
			sort_by: z
				.string()
				.optional()
				.describe(
					'A sort by clause that is applied to any search query that matches the curation rule.',
				),
			replace_query: z
				.string()
				.optional()
				.describe(
					'Replaces the current search query with this value, when the search query matches the curation rule.',
				),
			filter_curated_hits: z
				.boolean()
				.optional()
				.describe(
					'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.',
				),
			effective_from_ts: z
				.number()
				.int()
				.optional()
				.describe(
					'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.',
				),
			effective_to_ts: z
				.number()
				.int()
				.optional()
				.describe(
					'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.',
				),
			stop_processing: z
				.boolean()
				.optional()
				.describe(
					'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.',
				),
			id: identifier.optional().describe('ID of the curation item'),
			diversity: z
				.strictObject({
					similarity_metric: z
						.array(
							z.strictObject({
								field: z.string().describe('The field to compare.'),
								method: z
									.enum(['equality', 'jaccard', 'vector_distance'])
									.describe(
										"How the field's values are compared (case-insensitive).",
									),
								weight: z
									.number()
									.optional()
									.describe(
										'Weight of this measure in the combined similarity. Default: 1.',
									),
							}),
						)
						.min(1)
						.optional()
						.describe(
							'The measures that are combined to score how similar two hits are.',
						),
				})
				.optional()
				.describe(
					'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.',
				),
		}),
	}),
	'curations.removeItem': z.strictObject({
		curationSetName: ownKey.describe('The name of the curation set'),
		itemId: ownKey.describe('The id of the curation item to delete'),
	}),
	'stopwords.list': z.strictObject({}),
	'stopwords.get': z.strictObject({
		setId: ownKey.describe('The ID of the stopwords set to retrieve.'),
	}),
	'stopwords.save': z.strictObject({
		setId: ownKey.describe('The ID of the stopwords set to upsert.'),
		body: z.strictObject({
			stopwords: z.array(z.string()),
			locale: z.string().optional(),
		}),
	}),
	'stopwords.remove': z.strictObject({
		setId: ownKey.describe('The ID of the stopwords set to delete.'),
	}),
	'presets.list': z.strictObject({}),
	'presets.get': z.strictObject({
		presetId: ownKey.describe('The ID of the preset to retrieve.'),
	}),
	'presets.save': z.strictObject({
		presetId: ownKey.describe('The name of the preset set to upsert.'),
		body: z.strictObject({
			value: z.union([
				searchParametersInput,
				multiSearchSearchesParameterInput,
			]),
		}),
	}),
	'presets.remove': z.strictObject({
		presetId: ownKey.describe('The ID of the preset to delete.'),
	}),
	'stemming.list': z.strictObject({}),
	'stemming.get': z.strictObject({
		dictionaryId: ownKey.describe('The ID of the dictionary to retrieve'),
	}),
	'stemming.import': z.strictObject({
		id: identifier.describe('The ID to assign to the dictionary'),
		body: z
			.array(z.strictObject({ word: z.string(), root: z.string() }))
			.min(1),
	}),
	'keys.list': z.strictObject({}),
	'keys.get': z.strictObject({
		keyId: segment.describe('The ID of the key to retrieve'),
	}),
	'keys.create': z.strictObject({
		body: z.strictObject({
			description: z.string(),
			actions: z
				.array(z.string().min(1))
				.min(1)
				.describe(
					'What the key may do, such as documents:search for a key that only searches. documents:* covers everything on documents, and * everything on the server.',
				),
			collections: z
				.array(z.string().min(1))
				.min(1)
				.describe(
					'Which collections, as patterns: products, or shop_.* for all that start with shop_. * means all, also ones made later.',
				),
			expires_at: z
				.number()
				.int()
				.min(1000000000)
				.max(64723363199)
				.describe(
					'When the key stops working, in seconds since 1970, such as 1830297600 for 2028-01-01. For a key that never ends, send 64723363199.',
				),
			autodelete: z
				.boolean()
				.optional()
				.describe(
					'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.',
				),
		}),
	}),
	'keys.remove': z.strictObject({
		keyId: segment.describe('The ID of the key to delete'),
	}),
	'analytics.listRules': z.strictObject({
		rule_tag: z.string().optional().describe('Filter rules by rule_tag'),
	}),
	'analytics.getRule': z.strictObject({
		ruleName: ownKey.describe('The name of the analytics rule to retrieve'),
	}),
	'analytics.createRules': z.strictObject({
		body: z.union([
			analyticsRuleCreateInput,
			z.array(analyticsRuleCreateInput),
		]),
	}),
	'analytics.saveRule': z.strictObject({
		ruleName: ownKey.describe('The name of the analytics rule to upsert'),
		body: z
			.strictObject({
				name: z.string().optional(),
				type: z
					.enum(['popular_queries', 'nohits_queries', 'counter', 'log'])
					.optional(),
				collection: z
					.string()
					.optional()
					.describe(
						"Required when creating the rule. Can't be changed on an existing rule.",
					),
				event_type: z
					.string()
					.optional()
					.describe(
						"Required when creating the rule. Can't be changed on an existing rule.",
					),
				rule_tag: z.string().optional(),
				params: z
					.strictObject({
						destination_collection: z.string().optional(),
						limit: z.number().int().optional(),
						capture_search_requests: z.boolean().optional(),
						meta_fields: z.array(z.string()).optional(),
						expand_query: z.boolean().optional(),
						counter_field: z.string().optional(),
						weight: z.number().int().optional(),
					})
					.optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'analytics.removeRule': z.strictObject({
		ruleName: ownKey.describe('The name of the analytics rule to delete'),
	}),
	'analytics.createEvent': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.describe('Name of the analytics rule this event corresponds to'),
			event_type: z
				.string()
				.describe('Type of event (e.g., click, conversion, query, visit)'),
			data: z
				.strictObject({
					user_id: identifier.optional(),
					doc_id: identifier.optional(),
					doc_ids: z.array(z.string()).optional(),
					q: z.string().optional(),
					analytics_tag: z.string().optional(),
				})
				.describe('Event payload'),
		}),
	}),
	'analytics.listEvents': z.strictObject({
		user_id: identifier,
		name: z.string().describe('Analytics rule name'),
		n: z.number().int().describe('Number of events to return (max 1000)'),
	}),
	'analytics.getStatus': z.strictObject({}),
	'analytics.flush': z.strictObject({}),
	'conversationModels.list': z.strictObject({}),
	'conversationModels.get': z.strictObject({
		modelId: ownKey.describe('The id of the conversation model to retrieve'),
	}),
	'conversationModels.create': z.strictObject({
		body: z
			.strictObject({
				model_name: z
					.string()
					.describe(
						'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
					),
				max_bytes: z
					.number()
					.int()
					.describe(
						"The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.",
					),
				history_collection: z
					.string()
					.describe(
						'Typesense collection that stores the historical conversations',
					),
				id: identifier
					.optional()
					.describe(
						'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
					),
				api_key: z.string().optional().describe("The LLM service's API Key"),
				account_id: identifier
					.optional()
					.describe(
						"LLM service's account ID (only applicable for Cloudflare)",
					),
				system_prompt: z
					.string()
					.optional()
					.describe(
						'The system prompt that contains special instructions to the LLM',
					),
				ttl: z
					.number()
					.int()
					.optional()
					.describe(
						'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)',
					),
				vllm_url: z.string().optional().describe('URL of vLLM service'),
				openai_url: z
					.string()
					.optional()
					.describe(
						'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
					),
				openai_path: z
					.string()
					.optional()
					.describe(
						'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
					),
				url: z
					.string()
					.optional()
					.describe(
						'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
					),
			})
			.refine(unmasked, {
				message:
					'A saved key shows as asterisks. Leave the field out, or send the real key.',
			}),
	}),
	'conversationModels.update': z.strictObject({
		modelId: ownKey.describe('The id of the conversation model to update'),
		body: z
			.strictObject({
				model_name: z
					.string()
					.optional()
					.describe(
						'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
					),
				api_key: z.string().optional().describe("The LLM service's API Key"),
				history_collection: z
					.string()
					.optional()
					.describe(
						'Typesense collection that stores the historical conversations',
					),
				account_id: identifier
					.optional()
					.describe(
						"LLM service's account ID (only applicable for Cloudflare)",
					),
				system_prompt: z
					.string()
					.optional()
					.describe(
						'The system prompt that contains special instructions to the LLM',
					),
				ttl: z
					.number()
					.int()
					.optional()
					.describe(
						'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)',
					),
				max_bytes: z
					.number()
					.int()
					.optional()
					.describe(
						"The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.",
					),
				vllm_url: z.string().optional().describe('URL of vLLM service'),
				openai_url: z
					.string()
					.optional()
					.describe(
						'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
					),
				openai_path: z
					.string()
					.optional()
					.describe(
						'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
					),
				url: z
					.string()
					.optional()
					.describe(
						'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
					),
			})
			.refine(unmasked, {
				message:
					'A saved key shows as asterisks. Leave the field out, or send the real key.',
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'conversationModels.remove': z.strictObject({
		modelId: ownKey.describe('The id of the conversation model to delete'),
	}),
	'searchModels.list': z.strictObject({}),
	'searchModels.get': z.strictObject({
		modelId: ownKey.describe('The ID of the NL search model to retrieve'),
	}),
	'searchModels.create': z.strictObject({
		body: z
			.strictObject({
				id: identifier
					.optional()
					.describe('Optional ID for the NL search model'),
				model_name: z
					.string()
					.optional()
					.describe('Name of the NL model to use'),
				api_key: z
					.string()
					.optional()
					.describe('API key for the NL model service'),
				api_url: z
					.string()
					.optional()
					.describe('Custom API URL for the NL model service'),
				url: z
					.string()
					.optional()
					.describe(
						'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
					),
				max_bytes: z
					.number()
					.int()
					.optional()
					.describe('Maximum number of bytes to process'),
				temperature: z
					.number()
					.optional()
					.describe('Temperature parameter for the NL model'),
				system_prompt: z
					.string()
					.optional()
					.describe('System prompt for the NL model'),
				top_p: z
					.number()
					.optional()
					.describe('Top-p parameter for the NL model (Google-specific)'),
				top_k: z
					.number()
					.int()
					.optional()
					.describe('Top-k parameter for the NL model (Google-specific)'),
				stop_sequences: z
					.array(z.string())
					.optional()
					.describe('Stop sequences for the NL model (Google-specific)'),
				api_version: z
					.string()
					.optional()
					.describe('API version for the NL model service'),
				project_id: identifier
					.optional()
					.describe('Project ID for GCP Vertex AI'),
				access_token: z
					.string()
					.optional()
					.describe('Access token for GCP Vertex AI'),
				refresh_token: z
					.string()
					.optional()
					.describe('Refresh token for GCP Vertex AI'),
				client_id: identifier
					.optional()
					.describe('Client ID for GCP Vertex AI'),
				client_secret: z
					.string()
					.optional()
					.describe('Client secret for GCP Vertex AI'),
				service_account: z
					.strictObject({
						client_email: z.string(),
						private_key: z.string(),
						token_uri: z
							.string()
							.optional()
							.describe('Default: `https://oauth2.googleapis.com/token`.'),
					})
					.optional()
					.describe(
						'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.',
					),
				region: z.string().optional().describe('Region for GCP Vertex AI'),
				max_output_tokens: z
					.number()
					.int()
					.optional()
					.describe('Maximum output tokens for GCP Vertex AI'),
				account_id: identifier
					.optional()
					.describe('Account ID for Cloudflare-specific models'),
			})
			.refine(unmasked, {
				message:
					'A saved key shows as asterisks. Leave the field out, or send the real key.',
			}),
	}),
	'searchModels.update': z.strictObject({
		modelId: ownKey.describe('The ID of the NL search model to update'),
		body: z
			.strictObject({
				model_name: z
					.string()
					.optional()
					.describe('Name of the NL model to use'),
				api_key: z
					.string()
					.optional()
					.describe('API key for the NL model service'),
				api_url: z
					.string()
					.optional()
					.describe('Custom API URL for the NL model service'),
				url: z
					.string()
					.optional()
					.describe(
						'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
					),
				max_bytes: z
					.number()
					.int()
					.optional()
					.describe('Maximum number of bytes to process'),
				temperature: z
					.number()
					.optional()
					.describe('Temperature parameter for the NL model'),
				system_prompt: z
					.string()
					.optional()
					.describe('System prompt for the NL model'),
				top_p: z
					.number()
					.optional()
					.describe('Top-p parameter for the NL model (Google-specific)'),
				top_k: z
					.number()
					.int()
					.optional()
					.describe('Top-k parameter for the NL model (Google-specific)'),
				stop_sequences: z
					.array(z.string())
					.optional()
					.describe('Stop sequences for the NL model (Google-specific)'),
				api_version: z
					.string()
					.optional()
					.describe('API version for the NL model service'),
				project_id: identifier
					.optional()
					.describe('Project ID for GCP Vertex AI'),
				access_token: z
					.string()
					.optional()
					.describe('Access token for GCP Vertex AI'),
				refresh_token: z
					.string()
					.optional()
					.describe('Refresh token for GCP Vertex AI'),
				client_id: identifier
					.optional()
					.describe('Client ID for GCP Vertex AI'),
				client_secret: z
					.string()
					.optional()
					.describe('Client secret for GCP Vertex AI'),
				service_account: z
					.strictObject({
						client_email: z.string(),
						private_key: z.string(),
						token_uri: z
							.string()
							.optional()
							.describe('Default: `https://oauth2.googleapis.com/token`.'),
					})
					.optional()
					.describe(
						'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.',
					),
				region: z.string().optional().describe('Region for GCP Vertex AI'),
				max_output_tokens: z
					.number()
					.int()
					.optional()
					.describe('Maximum output tokens for GCP Vertex AI'),
				account_id: identifier
					.optional()
					.describe('Account ID for Cloudflare-specific models'),
			})
			.refine(unmasked, {
				message:
					'A saved key shows as asterisks. Leave the field out, or send the real key.',
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'searchModels.remove': z.strictObject({
		modelId: ownKey.describe('The ID of the NL search model to delete'),
	}),
	'server.getHealth': z.strictObject({}),
	'server.getMetrics': z.strictObject({}),
	'server.getStats': z.strictObject({}),
	'server.getInfo': z.strictObject({}),
	'server.clearCache': z.strictObject({}),
	'server.compact': z.strictObject({}),
	'server.createSnapshot': z.strictObject({
		snapshot_path: z
			.string()
			.describe(
				'The directory on the server where the snapshot should be saved.',
			),
	}),
	'server.startElection': z.strictObject({}),
	'server.setSlowLog': z.strictObject({
		body: z.strictObject({ 'log-slow-requests-time-ms': z.number().int() }),
	}),
};
export const typesenseEndpointOutputSchemas = {
	'collections.list': z.array(collectionResponseRecord),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'collections.get': z.looseObject({
		num_documents: z.union([z.number(), z.string()]).nullish(),
		created_at: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		fields: z.array(fieldRecord).nullish(),
		default_sorting_field: z.string().nullish(),
		token_separators: z.array(z.string().nullable()).nullish(),
		synonym_sets: z.array(z.string().nullable()).nullish(),
		enable_nested_fields: z.boolean().nullish(),
		symbols_to_index: z.array(z.string().nullable()).nullish(),
		curation_sets: z.array(z.string().nullable()).nullish(),
		voice_query_model: voiceQueryModelCollectionConfigRecord.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'collections.create': z.looseObject({
		num_documents: z.union([z.number(), z.string()]).nullish(),
		created_at: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		fields: z.array(fieldRecord).nullish(),
		default_sorting_field: z.string().nullish(),
		token_separators: z.array(z.string().nullable()).nullish(),
		synonym_sets: z.array(z.string().nullable()).nullish(),
		enable_nested_fields: z.boolean().nullish(),
		symbols_to_index: z.array(z.string().nullable()).nullish(),
		curation_sets: z.array(z.string().nullable()).nullish(),
		voice_query_model: voiceQueryModelCollectionConfigRecord.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'collections.update': z.looseObject({
		fields: z.array(fieldRecord).nullish(),
		synonym_sets: z.array(z.string().nullable()).nullish(),
		curation_sets: z.array(z.string().nullable()).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'collections.remove': z.looseObject({
		num_documents: z.union([z.number(), z.string()]).nullish(),
		created_at: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		fields: z.array(fieldRecord).nullish(),
		default_sorting_field: z.string().nullish(),
		token_separators: z.array(z.string().nullable()).nullish(),
		synonym_sets: z.array(z.string().nullable()).nullish(),
		enable_nested_fields: z.boolean().nullish(),
		symbols_to_index: z.array(z.string().nullable()).nullish(),
		curation_sets: z.array(z.string().nullable()).nullish(),
		voice_query_model: voiceQueryModelCollectionConfigRecord.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'collections.listSchemaChanges': z.array(schemaChangeStatusRecord),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'documents.search': z
		.looseObject({
			facet_counts: z.array(facetCountsRecord).nullish(),
			found: z.union([z.number(), z.string()]).nullish(),
			found_docs: z.union([z.number(), z.string()]).nullish(),
			search_time_ms: z.union([z.number(), z.string()]).nullish(),
			out_of: z.union([z.number(), z.string()]).nullish(),
			search_cutoff: z.boolean().nullish(),
			page: z.union([z.number(), z.string()]).nullish(),
			grouped_hits: z.array(searchGroupedHitRecord).nullish(),
			hits: z.array(searchResultHitRecord).nullish(),
			request_params: searchRequestParamsRecord.nullish(),
			conversation: searchResultConversationRecord.nullish(),
			union_request_params: z.array(searchRequestParamsRecord).nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
		})
		.refine((reply) => Boolean(reply.hits || reply.grouped_hits), {
			message: 'No hits in the reply',
		}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'documents.searchMany': z.union([
		z.looseObject({
			results: z.array(multiSearchResultItemRecord),
			conversation: searchResultConversationRecord.nullish(),
		}),
		z
			.looseObject({
				facet_counts: z.array(facetCountsRecord).nullish(),
				found: z.union([z.number(), z.string()]).nullish(),
				found_docs: z.union([z.number(), z.string()]).nullish(),
				search_time_ms: z.union([z.number(), z.string()]).nullish(),
				out_of: z.union([z.number(), z.string()]).nullish(),
				search_cutoff: z.boolean().nullish(),
				page: z.union([z.number(), z.string()]).nullish(),
				grouped_hits: z.array(searchGroupedHitRecord).nullish(),
				hits: z.array(searchResultHitRecord).nullish(),
				request_params: searchRequestParamsRecord.nullish(),
				conversation: searchResultConversationRecord.nullish(),
				union_request_params: z.array(searchRequestParamsRecord).nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
			})
			.refine((reply) => Boolean(reply.hits || reply.grouped_hits), {
				message: 'No hits in the reply',
			}),
	]),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'documents.get': z.record(z.string(), z.json()),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'documents.export': z.array(z.record(z.string(), z.json())),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'documents.create': z.record(z.string(), z.json()),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'documents.update': z.record(z.string(), z.json()),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'documents.import': z.array(
		z.looseObject({
			success: z.boolean(),
			id: recordId.nullish(),
			error: z.string().nullish(),
			code: z.number().nullish(),
			document: z.json().nullish(),
		}),
	),
	'documents.updateMany': z.looseObject({ num_updated: z.number() }),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'documents.remove': z.record(z.string(), z.json()),
	'documents.removeMany': z.looseObject({ num_deleted: z.number() }),
	'aliases.list': z.looseObject({ aliases: z.array(collectionAliasRecord) }),
	'aliases.get': z.looseObject({
		name: z.string().nullish(),
		collection_name: z.string().nullish(),
	}),
	'aliases.save': z.looseObject({
		name: z.string().nullish(),
		collection_name: z.string().nullish(),
	}),
	'aliases.remove': z.looseObject({
		name: z.string().nullish(),
		collection_name: z.string().nullish(),
	}),
	'synonyms.list': z.array(synonymSetSchemaRecord),
	'synonyms.get': z.looseObject({
		name: z.string().nullish(),
		items: z.array(synonymItemSchemaRecord),
	}),
	'synonyms.save': z.looseObject({
		name: z.string().nullish(),
		items: z.array(synonymItemSchemaRecord),
	}),
	'synonyms.remove': z.looseObject({ name: z.string().nullish() }),
	'synonyms.listItems': z.array(synonymItemSchemaRecord),
	'synonyms.getItem': z.looseObject({
		synonyms: z.array(z.string().nullable()).nullish(),
		root: z.string().nullish(),
		locale: z.string().nullish(),
		symbols_to_index: z.array(z.string().nullable()).nullish(),
		id: recordId,
	}),
	'synonyms.saveItem': z.looseObject({
		synonyms: z.array(z.string().nullable()).nullish(),
		root: z.string().nullish(),
		locale: z.string().nullish(),
		symbols_to_index: z.array(z.string().nullable()).nullish(),
		id: recordId,
	}),
	'synonyms.removeItem': z.looseObject({ id: recordId }),
	'curations.list': z.array(curationSetSchemaRecord),
	'curations.get': z.looseObject({
		name: z.string().nullish(),
		items: z.array(curationItemCreateSchemaRecord),
		description: z.string().nullish(),
	}),
	'curations.save': z.looseObject({
		name: z.string().nullish(),
		items: z.array(curationItemCreateSchemaRecord),
		description: z.string().nullish(),
	}),
	'curations.remove': z.looseObject({ name: z.string().nullish() }),
	'curations.listItems': z.array(curationItemSchemaRecord),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'curations.getItem': z.looseObject({
		id: recordId,
		rule: curationRuleRecord.nullish(),
		includes: z.array(curationIncludeRecord).nullish(),
		excludes: z.array(curationExcludeRecord).nullish(),
		filter_by: z.string().nullish(),
		remove_matched_tokens: z.boolean().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		sort_by: z.string().nullish(),
		replace_query: z.string().nullish(),
		filter_curated_hits: z.boolean().nullish(),
		effective_from_ts: z.union([z.number(), z.string()]).nullish(),
		effective_to_ts: z.union([z.number(), z.string()]).nullish(),
		stop_processing: z.boolean().nullish(),
		diversity: z
			.looseObject({
				similarity_metric: z
					.array(
						z.looseObject({
							field: z.string().nullish(),
							method: z.string().nullish(),
							weight: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
	'curations.saveItem': z.looseObject({
		id: recordId,
		rule: curationRuleRecord.nullish(),
		includes: z.array(curationIncludeRecord).nullish(),
		excludes: z.array(curationExcludeRecord).nullish(),
		filter_by: z.string().nullish(),
		remove_matched_tokens: z.boolean().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		sort_by: z.string().nullish(),
		replace_query: z.string().nullish(),
		filter_curated_hits: z.boolean().nullish(),
		effective_from_ts: z.union([z.number(), z.string()]).nullish(),
		effective_to_ts: z.union([z.number(), z.string()]).nullish(),
		stop_processing: z.boolean().nullish(),
		diversity: z
			.looseObject({
				similarity_metric: z
					.array(
						z.looseObject({
							field: z.string().nullish(),
							method: z.string().nullish(),
							weight: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'curations.removeItem': z.looseObject({ id: recordId }),
	'stopwords.list': z.looseObject({
		stopwords: z.array(stopwordsSetSchemaRecord),
	}),
	'stopwords.get': z.looseObject({
		stopwords: stopwordsSetSchemaRecord.nullish(),
	}),
	'stopwords.save': z.looseObject({
		id: recordId,
		stopwords: z.array(z.string().nullable()),
		locale: z.string().nullish(),
	}),
	'stopwords.remove': z.looseObject({ id: recordId }),
	'presets.list': z.looseObject({ presets: z.array(presetSchemaRecord) }),
	'presets.get': z.looseObject({
		name: z.string().nullish(),
		value: z
			.union([searchParametersRecord, multiSearchSearchesParameterRecord])
			.nullish(),
	}),
	'presets.save': z.looseObject({
		name: z.string().nullish(),
		value: z
			.union([searchParametersRecord, multiSearchSearchesParameterRecord])
			.nullish(),
	}),
	'presets.remove': z.looseObject({ name: z.string().nullish() }),
	'stemming.list': z.looseObject({
		dictionaries: z.array(z.string().nullable()).nullish(),
	}),
	'stemming.get': z.looseObject({
		id: recordId,
		words: z
			.array(
				z.looseObject({
					word: z.string().nullish(),
					root: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'stemming.import': z.array(
		z.looseObject({
			word: z.string().nullish(),
			root: z.string().nullish(),
			success: z.boolean().nullish(),
			error: z.string().nullish(),
		}),
	),
	'keys.list': z.looseObject({ keys: z.array(apiKeyRecord) }),
	'keys.get': z.looseObject({
		id: recordId,
		value_prefix: z.string().nullish(),
		value: z.string().nullish(),
		description: z.string().nullish(),
		actions: z.array(z.string().nullable()).nullish(),
		collections: z.array(z.string().nullable()).nullish(),
		expires_at: z.union([z.number(), z.string()]).nullish(),
		autodelete: z.boolean().nullish(),
	}),
	'keys.create': z.looseObject({
		id: recordId,
		value_prefix: z.string().nullish(),
		value: z.string().nullish(),
		description: z.string().nullish(),
		actions: z.array(z.string().nullable()).nullish(),
		collections: z.array(z.string().nullable()).nullish(),
		expires_at: z.union([z.number(), z.string()]).nullish(),
		autodelete: z.boolean().nullish(),
	}),
	'keys.remove': z.looseObject({ id: recordId }),
	'analytics.listRules': z.array(analyticsRuleRecord),
	'analytics.getRule': z.looseObject({
		name: z.string().nullish(),
		type: z.string().nullish(),
		collection: z.string().nullish(),
		event_type: z.string().nullish(),
		rule_tag: z.string().nullish(),
		params: z
			.looseObject({
				destination_collection: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
				capture_search_requests: z.boolean().nullish(),
				meta_fields: z.array(z.string().nullable()).nullish(),
				expand_query: z.boolean().nullish(),
				counter_field: z.string().nullish(),
				weight: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'analytics.createRules': z.union([
		analyticsRuleRecord,
		z.array(
			z.union([
				analyticsRuleRecord,
				z.looseObject({ error: z.string().nullish() }),
			]),
		),
	]),
	'analytics.saveRule': z.looseObject({
		name: z.string().nullish(),
		type: z.string().nullish(),
		collection: z.string().nullish(),
		event_type: z.string().nullish(),
		rule_tag: z.string().nullish(),
		params: z
			.looseObject({
				destination_collection: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
				capture_search_requests: z.boolean().nullish(),
				meta_fields: z.array(z.string().nullable()).nullish(),
				expand_query: z.boolean().nullish(),
				counter_field: z.string().nullish(),
				weight: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'analytics.removeRule': z.looseObject({
		name: z.string().nullish(),
		type: z.string().nullish(),
		collection: z.string().nullish(),
		event_type: z.string().nullish(),
		rule_tag: z.string().nullish(),
		params: z
			.looseObject({
				destination_collection: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
				capture_search_requests: z.boolean().nullish(),
				meta_fields: z.array(z.string().nullable()).nullish(),
				expand_query: z.boolean().nullish(),
				counter_field: z.string().nullish(),
				weight: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'analytics.createEvent': z.looseObject({ ok: z.boolean().nullish() }),
	'analytics.listEvents': z.looseObject({
		events: z.array(
			z.looseObject({
				name: z.string().nullish(),
				event_type: z.string().nullish(),
				collection: z.string().nullish(),
				timestamp: z.union([z.number(), z.string()]).nullish(),
				user_id: anyId.nullish(),
				doc_id: anyId.nullish(),
				doc_ids: z.array(z.string().nullable()).nullish(),
				query: z.string().nullish(),
			}),
		),
	}),
	'analytics.getStatus': z.looseObject({
		popular_prefix_queries: z.union([z.number(), z.string()]).nullish(),
		nohits_prefix_queries: z.union([z.number(), z.string()]).nullish(),
		log_prefix_queries: z.union([z.number(), z.string()]).nullish(),
		query_log_events: z.union([z.number(), z.string()]).nullish(),
		query_counter_events: z.union([z.number(), z.string()]).nullish(),
		doc_log_events: z.union([z.number(), z.string()]).nullish(),
		doc_counter_events: z.union([z.number(), z.string()]).nullish(),
	}),
	'analytics.flush': z.looseObject({ ok: z.boolean().nullish() }),
	'conversationModels.list': z.array(conversationModelSchemaRecord),
	'conversationModels.get': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		history_collection: z.string().nullish(),
		api_key: z.string().nullish(),
		account_id: anyId.nullish(),
		system_prompt: z.string().nullish(),
		ttl: z.union([z.number(), z.string()]).nullish(),
		vllm_url: z.string().nullish(),
		openai_url: z.string().nullish(),
		openai_path: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'conversationModels.create': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		history_collection: z.string().nullish(),
		api_key: z.string().nullish(),
		account_id: anyId.nullish(),
		system_prompt: z.string().nullish(),
		ttl: z.union([z.number(), z.string()]).nullish(),
		vllm_url: z.string().nullish(),
		openai_url: z.string().nullish(),
		openai_path: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'conversationModels.update': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		history_collection: z.string().nullish(),
		api_key: z.string().nullish(),
		account_id: anyId.nullish(),
		system_prompt: z.string().nullish(),
		ttl: z.union([z.number(), z.string()]).nullish(),
		vllm_url: z.string().nullish(),
		openai_url: z.string().nullish(),
		openai_path: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'conversationModels.remove': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		history_collection: z.string().nullish(),
		api_key: z.string().nullish(),
		account_id: anyId.nullish(),
		system_prompt: z.string().nullish(),
		ttl: z.union([z.number(), z.string()]).nullish(),
		vllm_url: z.string().nullish(),
		openai_url: z.string().nullish(),
		openai_path: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'searchModels.list': z.array(nLSearchModelSchemaRecord),
	'searchModels.get': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		api_key: z.string().nullish(),
		api_url: z.string().nullish(),
		url: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		temperature: z.union([z.number(), z.string()]).nullish(),
		system_prompt: z.string().nullish(),
		top_p: z.union([z.number(), z.string()]).nullish(),
		top_k: z.union([z.number(), z.string()]).nullish(),
		stop_sequences: z.array(z.string().nullable()).nullish(),
		api_version: z.string().nullish(),
		project_id: anyId.nullish(),
		access_token: z.string().nullish(),
		refresh_token: z.string().nullish(),
		client_id: anyId.nullish(),
		client_secret: z.string().nullish(),
		service_account: z
			.looseObject({
				client_email: z.string().nullish(),
				private_key: z.string().nullish(),
				token_uri: z.string().nullish(),
			})
			.nullish(),
		region: z.string().nullish(),
		max_output_tokens: z.union([z.number(), z.string()]).nullish(),
		account_id: anyId.nullish(),
	}),
	'searchModels.create': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		api_key: z.string().nullish(),
		api_url: z.string().nullish(),
		url: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		temperature: z.union([z.number(), z.string()]).nullish(),
		system_prompt: z.string().nullish(),
		top_p: z.union([z.number(), z.string()]).nullish(),
		top_k: z.union([z.number(), z.string()]).nullish(),
		stop_sequences: z.array(z.string().nullable()).nullish(),
		api_version: z.string().nullish(),
		project_id: anyId.nullish(),
		access_token: z.string().nullish(),
		refresh_token: z.string().nullish(),
		client_id: anyId.nullish(),
		client_secret: z.string().nullish(),
		service_account: z
			.looseObject({
				client_email: z.string().nullish(),
				private_key: z.string().nullish(),
				token_uri: z.string().nullish(),
			})
			.nullish(),
		region: z.string().nullish(),
		max_output_tokens: z.union([z.number(), z.string()]).nullish(),
		account_id: anyId.nullish(),
	}),
	'searchModels.update': z.looseObject({
		id: recordId,
		model_name: z.string().nullish(),
		api_key: z.string().nullish(),
		api_url: z.string().nullish(),
		url: z.string().nullish(),
		max_bytes: z.union([z.number(), z.string()]).nullish(),
		temperature: z.union([z.number(), z.string()]).nullish(),
		system_prompt: z.string().nullish(),
		top_p: z.union([z.number(), z.string()]).nullish(),
		top_k: z.union([z.number(), z.string()]).nullish(),
		stop_sequences: z.array(z.string().nullable()).nullish(),
		api_version: z.string().nullish(),
		project_id: anyId.nullish(),
		access_token: z.string().nullish(),
		refresh_token: z.string().nullish(),
		client_id: anyId.nullish(),
		client_secret: z.string().nullish(),
		service_account: z
			.looseObject({
				client_email: z.string().nullish(),
				private_key: z.string().nullish(),
				token_uri: z.string().nullish(),
			})
			.nullish(),
		region: z.string().nullish(),
		max_output_tokens: z.union([z.number(), z.string()]).nullish(),
		account_id: anyId.nullish(),
	}),
	'searchModels.remove': z.looseObject({ id: recordId }),
	'server.getHealth': z.looseObject({ ok: z.boolean().nullish() }),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'server.getMetrics': z.record(z.string(), z.json()),
	// Open JSON in latency_ms, requests_per_second: the API leaves the shape to the customer or does not document it.
	'server.getStats': z.looseObject({
		delete_latency_ms: z.union([z.number(), z.string()]).nullish(),
		delete_requests_per_second: z.union([z.number(), z.string()]).nullish(),
		import_latency_ms: z.union([z.number(), z.string()]).nullish(),
		import_requests_per_second: z.union([z.number(), z.string()]).nullish(),
		latency_ms: z.record(z.string(), z.json()).nullish(),
		overloaded_requests_per_second: z.union([z.number(), z.string()]).nullish(),
		pending_write_batches: z.union([z.number(), z.string()]).nullish(),
		requests_per_second: z.record(z.string(), z.json()).nullish(),
		search_latency_ms: z.union([z.number(), z.string()]).nullish(),
		search_requests_per_second: z.union([z.number(), z.string()]).nullish(),
		total_requests_per_second: z.union([z.number(), z.string()]).nullish(),
		write_latency_ms: z.union([z.number(), z.string()]).nullish(),
		write_requests_per_second: z.union([z.number(), z.string()]).nullish(),
	}),
	'server.getInfo': z.looseObject({ version: z.string().nullish() }),
	'server.clearCache': z.looseObject({ success: z.boolean().nullish() }),
	'server.compact': z.looseObject({ success: z.boolean().nullish() }),
	'server.createSnapshot': z.looseObject({ success: z.boolean().nullish() }),
	'server.startElection': z.looseObject({ success: z.boolean().nullish() }),
	'server.setSlowLog': z.looseObject({ success: z.boolean().nullish() }),
};
