import { z } from 'zod';
import type { Request } from '../client';
import { segment } from '../client';
import { operation } from './operation';
import {
	attributes,
	canonical,
	countries,
	local,
	nutrients,
	page,
	product,
	record,
	sources,
	suggestions,
	tag,
	weights,
} from './schemas';

const words = z.string().trim().min(1);
const names = words
	.regex(/^[^,]+$/, 'give each name on its own, without commas')
	.array()
	.min(1)
	.max(100);
const language = z
	.string()
	.regex(/^[a-z]{2}$/, 'use a two-letter language code such as fr');
const listName = z
	.string()
	.regex(/^[a-z0-9_]+$/, 'use a list name such as categories');
const filter = words.regex(
	/^[^&=]+$/,
	'use tags such as en:organic,-en:fair-trade',
);
const facts = [
	'code',
	'product_name',
	'generic_name',
	'brands_tags',
	'quantity',
	'serving_size',
	'product_type',
	'categories_tags',
	'labels_tags',
	'countries_tags',
	'ingredients_text',
	'allergens_tags',
	'traces_tags',
	'additives_tags',
	'ingredients_analysis_tags',
	'nutrition',
	'nutriscore_grade',
	'nutriscore_score',
	'nova_group',
	'environmental_score_grade',
	'packagings',
	'last_modified_t',
];
const few = [
	'code',
	'product_name',
	'brands',
	'quantity',
	'categories_tags',
	'nutriscore_grade',
	'nova_group',
	'ecoscore_grade',
	'nutriments',
];

/** Open Food Facts answers a tag that does not exist in the same way as one without products. */
const noProducts = (reply: {
	products: object[];
	count?: string | number | null;
}) => {
	if (reply.products.length) return undefined;
	return Number(reply.count) > 0
		? 'This page is after the last product. count says how many match.'
		: 'No food matches every input. A tag, barcode or nutrient that does not exist gives the same answer, so check each tag with taxonomies.findTags. A product where nobody entered the information does not match either. Try fewer inputs before you say that there is none.';
};
const noNames = (reply: { suggestions: string[] }) =>
	reply.suggestions.length
		? undefined
		: 'No name in this language contains the text. Set lc to the language of the text, or try a shorter part of it.';

const tagFilters = [
	'categories_tags',
	'brands_tags',
	'labels_tags',
	'countries_tags',
	'ingredients_tags',
	'ingredients_analysis_tags',
	'additives_tags',
	'allergens_tags',
	'traces_tags',
	'nutrition_grades_tags',
	'nova_groups_tags',
	'stores_tags',
	'origins_tags',
	'manufacturing_places_tags',
	'packaging_tags',
	'emb_codes_tags',
	'states_tags',
] as const;
type Search = Partial<
	Record<(typeof tagFilters)[number] | 'text' | 'sort_by' | 'lc', string>
> & {
	barcodes?: string[];
	nutrients?: Record<string, string>;
	fields: string[];
	page?: number;
	page_size?: number;
};
/** Only the older address looks for words. Both take the same filters and send the same reply. */
function find(a: Search): Request {
	const query: Request['query'] = {
		...(a.text ? { search_terms: a.text, action: 'process', json: 1 } : {}),
		code: a.barcodes?.join(','),
	};
	for (const name of tagFilters) query[name] = a[name];
	for (const [id, range] of Object.entries(a.nutrients ?? {}))
		query[`${id}_100g`] = range;
	return {
		path: a.text ? '/cgi/search.pl' : '/api/v2/search',
		query: {
			...query,
			fields: a.fields.join(','),
			sort_by: a.sort_by,
			page: a.page,
			page_size: a.page_size ?? 20,
			lc: a.lc,
		},
	};
}

const operations = {
	'products.get': operation(
		'Read one product by its barcode: name, brand, ingredients, allergens, nutrition and scores. When you ask for allergens_tags, traces_tags or additives_tags, an empty or missing one means that none is recorded, not that there is none. A field you did not ask for is left out too. In nutrition, aggregated_set is for 100 g or 100 ml, with the unit at each amount. The input_sets are what was entered, each for the amount in its own per, which can be a serving. The source estimate means worked out from the ingredients. In nutriscore_score lower is better.',
		z.strictObject({
			barcode: z
				.string()
				.trim()
				.regex(/^\d{4,24}$/, 'use the digits of a barcode')
				.describe('Digits of the barcode, such as 3017620422003.'),
			fields: z
				.string()
				.regex(/^[\w.:-]+$/, 'use a field name such as product_name')
				.array()
				.min(1)
				.max(100)
				.default(facts)
				.describe(
					'Fields to return. The main facts without it. Use all for every stored field (large), and add attribute_groups or knowledge_panels for the texts the website shows. This reads version 3.6 of the API, where nutrition replaces nutriments.',
				),
			product_type: z
				.enum(['food', 'beauty', 'petfood', 'product', 'all'])
				.optional()
				.describe(
					'Set all to also find barcodes of beauty, pet food and other products, which are kept in sister databases. Only foods without it, so a barcode that is not found may be one of those. The sister databases get your contact address too.',
				),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
			cc: z
				.string()
				.regex(/^[a-z]{2}$/, 'use a two-letter country code such as fr')
				.optional()
				.describe(
					'Two-letter country, such as fr. It changes the scores and panels for some products. Open Food Facts guesses it from the IP address without it.',
				),
			tags_lc: language
				.optional()
				.describe('Two-letter language for the names of packaging parts.'),
			knowledge_panels_included: names
				.optional()
				.describe(
					'With the field knowledge_panels: only these panels, such as health_card or environment_card.',
				),
		}),
		product,
		(a) => ({
			path: `/api/v3.6/product/${segment(a.barcode)}`,
			query: {
				fields: a.fields.join(','),
				product_type: a.product_type,
				lc: a.lc,
				cc: a.cc,
				tags_lc: a.tags_lc,
				knowledge_panels_included: a.knowledge_panels_included?.join(','),
			},
			sisters: a.product_type !== undefined && a.product_type !== 'food',
		}),
	),
	'products.search': operation(
		'Search products by words in the name or brand, and by category, brand, label, country, ingredient, allergen, score or nutrition. It covers foods only, and only what people entered: a product without the information you filter by is missing from the results, unless you leave something out. An empty reply has a note with what to check.',
		z.strictObject({
			text: words
				.optional()
				.describe(
					'Words to look for in the name, brand, category and origin. Every word has to match.',
				),
			barcodes: z
				.string()
				.regex(/^\d{4,24}$/, 'use the digits of a barcode')
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Up to 100 barcodes, to read several products in one call. Those that are not found are missing from the reply without an error, so compare.',
				),
			categories_tags: filter
				.optional()
				.describe(
					'Filter by a category, such as en:chocolates. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			brands_tags: filter
				.optional()
				.describe(
					'Filter by a brand, such as ferrero. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			labels_tags: filter
				.optional()
				.describe(
					'Filter by a label, such as en:organic. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			countries_tags: filter
				.optional()
				.describe(
					'Filter by a country where it is sold, such as en:france. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			ingredients_tags: filter
				.optional()
				.describe(
					'Filter by an ingredient, such as en:palm-oil. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products whose ingredients nobody entered. It does not mean free from.',
				),
			ingredients_analysis_tags: filter
				.optional()
				.describe(
					'Filter by en:vegan, en:vegetarian or en:palm-oil-free. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products whose ingredients nobody entered. It does not mean free from.',
				),
			additives_tags: filter
				.optional()
				.describe(
					'Filter by an additive, such as en:e330. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products whose ingredients nobody entered. It does not mean free from.',
				),
			allergens_tags: filter
				.optional()
				.describe(
					'Filter by an allergen, such as en:milk. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products whose allergens nobody entered. It does not mean free from.',
				),
			traces_tags: filter
				.optional()
				.describe(
					'Filter by a possible trace, such as en:nuts. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products whose traces nobody entered. It does not mean free from.',
				),
			nutrition_grades_tags: filter
				.optional()
				.describe(
					'Filter by a Nutri-Score letter, a to e. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			nova_groups_tags: filter
				.optional()
				.describe(
					'Filter by a NOVA group of processing, 1 to 4. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			stores_tags: filter
				.optional()
				.describe(
					'Filter by a shop, such as lidl. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			origins_tags: filter
				.optional()
				.describe(
					'Filter by where the ingredients come from, such as en:italy. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			manufacturing_places_tags: filter
				.optional()
				.describe(
					'Filter by where it was made. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			packaging_tags: filter
				.optional()
				.describe(
					'Filter by a packaging term, such as en:glass. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			emb_codes_tags: filter
				.optional()
				.describe(
					'Filter by a packager code printed on the pack. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			states_tags: filter
				.optional()
				.describe(
					'Filter by the state of the record, such as en:complete. A comma means AND, a pipe means OR, a leading minus leaves out. Leaving out also returns products where nobody entered it.',
				),
			nutrients: z
				.record(
					z.string().regex(/^[a-z0-9-]+$/, 'use an ID from nutrients.list'),
					z
						.string()
						.regex(
							/^(?:[<>]=?)?\d+(?:\.\d+)?(?:,[<>]=?\d+(?:\.\d+)?)?$/,
							'write <5, >=10 or >8,<10',
						),
				)
				.optional()
				.describe(
					'Amounts for 100 g or 100 ml by nutrient ID, such as { "sugars": "<5", "proteins": ">=10" }. Weights are in grams, also for salt and vitamins, energy-kj in kJ and energy-kcal in kcal. A nutrient ID that does not exist finds nothing.',
				),
			fields: z
				.string()
				.regex(/^[\w.:-]+$/, 'use a field name such as product_name')
				.array()
				.min(1)
				.max(100)
				.default(few)
				.describe(
					'Fields to return for each product. A short set without it. Open Food Facts asks to keep this small. This reads version 2 of the API, where nutrition is in nutriments: use the values that end in _100g (for 100 g or 100 ml) or _serving, in grams, kJ or kcal. A name with _unit is the unit that was typed in, not that of these values.',
				),
			sort_by: z
				.enum([
					'popularity_key',
					'product_name',
					'last_modified_t',
					'created_t',
					'completeness',
					'scans_n',
					'unique_scans_n',
					'nutriscore_score',
					'nova_score',
					'nothing',
				])
				.optional()
				.describe(
					'Order. The most popular first without it. The scores put the best first, dates the newest. Dates in replies are in seconds since 1970.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.max(10)
				.optional()
				.describe(
					'Page, from 1. Without an account Open Food Facts stops at page 10.',
				),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Products on a page, up to 100. 20 without it.'),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		page,
		find,
		noProducts,
	),
	'tags.getPanels': operation(
		'Read what Open Food Facts explains about one additive, category or packager code, such as what E330 is and whether it is vegan. A tag that does not exist gives the same reply as one without a text: no knowledge_panels. Check it with taxonomies.findTags.',
		z.strictObject({
			tag_type: listName.describe(
				'Kind of tag, such as additives, categories or emb_codes.',
			),
			tag: words.describe('Tag ID or name, such as e330 or en:yogurts.'),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
			cc: z
				.string()
				.regex(/^[a-z]{2}$/, 'use a two-letter country code such as fr')
				.optional()
				.describe(
					'Two-letter country, such as fr. It changes the scores and panels for some products. Open Food Facts guesses it from the IP address without it.',
				),
			related_categories: z
				.boolean()
				.optional()
				.describe(
					'For a category: also list its parents and subcategories with their number of products.',
				),
		}),
		tag,
		(a) => ({
			path: `/api/v3/tag/${segment(a.tag_type)}/${segment(a.tag)}`,
			query: {
				lc: a.lc,
				cc: a.cc,
				activate_knowledge_panel_related_categories: a.related_categories,
			},
		}),
	),
	'taxonomies.suggest': operation(
		'Find the names in one of the lists, such as categories or labels, that contain a text. A synonym counts too, so a name can come back that does not contain it: tart with lc fr finds Flammekueches, also called Tarte flambée. get_synonyms shows which one matched. It looks in the language of lc only, English without it: fraise finds nothing without lc fr.',
		z.strictObject({
			list: listName.describe(
				'List to use, such as categories, labels, ingredients, additives, allergens, countries, packaging_shapes or packaging_materials.',
			),
			text: words
				.optional()
				.describe('Text to look for. Names that start with it come first.'),
			categories: names
				.optional()
				.describe(
					'For packaging: put first what products of these categories use.',
				),
			shape: words
				.optional()
				.describe(
					'For packaging_materials: put first what this shape is made of, such as en:bottle.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(400)
				.optional()
				.describe('How many names, up to 400. 25 without it.'),
			get_synonyms: z
				.literal(1)
				.optional()
				.describe('Set 1 to also return the synonym that matched each name.'),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
			cc: z
				.string()
				.regex(/^[a-z]{2}$/, 'use a two-letter country code such as fr')
				.optional()
				.describe(
					'Two-letter country, such as fr. It changes the scores and panels for some products. Open Food Facts guesses it from the IP address without it.',
				),
		}),
		suggestions,
		(a) => ({
			path: '/api/v3/taxonomy_suggestions',
			query: {
				tagtype: a.list,
				string: a.text,
				categories: a.categories?.join(','),
				shape: a.shape,
				limit: a.limit,
				get_synonyms: a.get_synonyms,
				lc: a.lc,
				cc: a.cc,
			},
		}),
		noNames,
	),
	'taxonomies.findTags': operation(
		'Turn names in one language into the tag IDs that products.search takes, such as petits pois into en:garden-peas. exists_in_taxonomy false means that the list does not have the name, so the tag is only your text.',
		z.strictObject({
			list: listName.describe(
				'List to use, such as categories, labels, ingredients, additives, allergens, countries, packaging_shapes or packaging_materials.',
			),
			names: names.describe(
				'Names to look up, in the language of lc or with a prefix such as en:pineapple.',
			),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		canonical,
		(a) => ({
			path: '/api/v3/taxonomy_canonicalize_tags',
			query: { tagtype: a.list, local_tags_list: a.names.join(','), lc: a.lc },
		}),
	),
	'taxonomies.translateTags': operation(
		'Turn tag IDs into names in one language, such as en:garden-peas into petits pois. A tag that the list does not have comes back as its own text.',
		z.strictObject({
			list: listName.describe(
				'List to use, such as categories, labels, ingredients, additives, allergens, countries, packaging_shapes or packaging_materials.',
			),
			tags: names.describe('Tag IDs, such as en:banana.'),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		local,
		(a) => ({
			path: '/api/v3/taxonomy_display_tags',
			query: {
				tagtype: a.list,
				canonical_tags_list: a.tags.join(','),
				lc: a.lc,
			},
		}),
	),
	'nutrients.list': operation(
		'List the nutrients with their IDs, names and units. The IDs work in the nutrients filter of products.search, where weights are always in grams. unit is the one used on packs.',
		z.strictObject({
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
			cc: z
				.string()
				.regex(/^[a-z]{2}$/, 'use a two-letter country code such as fr')
				.optional()
				.describe(
					'Two-letter country, such as fr. It changes the scores and panels for some products. Open Food Facts guesses it from the IP address without it.',
				),
		}),
		nutrients,
		(query) => ({ path: '/cgi/nutrients.pl', query }),
	),
	'attributes.list': operation(
		'List the qualities a product is rated on, such as Nutri-Score, salt, additives or allergens.',
		z.strictObject({
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		attributes,
		(query) => ({ path: '/api/v3.4/attribute_groups', query }),
	),
	'attributes.listWeights': operation(
		'List how much a quality can count when products are ranked for one person, from not important to mandatory.',
		z.strictObject({
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		weights,
		(query) => ({ path: '/api/v3/preferences', query }),
	),
	'panels.listSources': operation(
		'List the outside services that add their own panels to products.',
		z.strictObject({
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		sources,
		(query) => ({ path: '/api/v3/external_sources', query }),
	),
	'countries.list': operation(
		'List the countries with their two-letter codes. An empty reply to text means that no name in the language of lc contains it.',
		z.strictObject({
			text: z
				.string()
				.regex(
					/^[\p{L}\p{M} .,'()-]+$/u,
					"use part of a country name, with a straight apostrophe as in Côte d'Ivoire",
				)
				.optional()
				.describe('Only countries with this text in their name.'),
			lc: language
				.optional()
				.describe(
					'Two-letter language of names and texts, such as fr. English without it.',
				),
		}),
		countries,
		(a) => ({ path: '/cgi/countries.pl', query: { term: a.text, lc: a.lc } }),
	),
};

export const openfoodfactsEndpoints = {
	products: {
		get: operations['products.get'].endpoint,
		search: operations['products.search'].endpoint,
	},
	tags: {
		getPanels: operations['tags.getPanels'].endpoint,
	},
	taxonomies: {
		suggest: operations['taxonomies.suggest'].endpoint,
		findTags: operations['taxonomies.findTags'].endpoint,
		translateTags: operations['taxonomies.translateTags'].endpoint,
	},
	nutrients: {
		list: operations['nutrients.list'].endpoint,
	},
	attributes: {
		list: operations['attributes.list'].endpoint,
		listWeights: operations['attributes.listWeights'].endpoint,
	},
	panels: {
		listSources: operations['panels.listSources'].endpoint,
	},
	countries: {
		list: operations['countries.list'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type OpenFoodFactsEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type OpenFoodFactsEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const openfoodfactsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const openfoodfactsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const openfoodfactsEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const openfoodfactsEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
