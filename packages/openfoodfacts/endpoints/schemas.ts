import { z } from 'zod';

// Volunteers and importers fill these in, so a number can arrive as text and any field can be missing.
const text = z.string().nullish();
const amount = z.union([z.number(), z.string()]).nullish();
const tagList = z.string().array().nullish();
// Nested parts with a very large or changing set of fields, passed on as they come.
const parts = z.record(z.string(), z.unknown()).nullish();
const partList = z.record(z.string(), z.unknown()).array().nullish();
const amounts = z
	.record(
		z.string(),
		z.looseObject({ value: amount, unit: text, modifier: text, source: text }),
	)
	.nullish();
const ingredient = z.looseObject({
	id: text,
	text,
	percent_estimate: amount,
	vegan: text,
	vegetarian: text,
	ingredients: partList,
});
const name = z.looseObject({ id: text, name: text, lc_name: text }).nullish();
const problems = z
	.looseObject({
		message: name,
		field: z.looseObject({ id: text, value: amount }).nullish(),
		impact: name,
	})
	.array()
	.nullish();
const answer = {
	status: z.string(),
	result: name,
	errors: problems,
	warnings: problems,
};
const panel = z.looseObject({
	type: text,
	level: text,
	evaluation: text,
	title_element: z
		.looseObject({ title: text, subtitle: text, grade: text })
		.nullish(),
	elements: partList,
	topics: tagList,
});
const attribute = z.looseObject({
	id: text,
	name: text,
	setting_name: text,
	setting_note: text,
	default: text,
	values: tagList,
	title: text,
	description_short: text,
	match: amount,
	status: text,
	grade: text,
});
const attributeGroups = z
	.looseObject({
		id: text,
		name: text,
		attributes: attribute.array().nullish(),
	})
	.array();
export const record = z.looseObject({
	code: text,
	product_name: text,
	generic_name: text,
	product_type: text,
	brands: text,
	brands_tags: tagList,
	quantity: text,
	product_quantity: amount,
	serving_size: text,
	serving_quantity: amount,
	categories: text,
	categories_tags: tagList,
	labels: text,
	labels_tags: tagList,
	countries: text,
	countries_tags: tagList,
	stores: text,
	stores_tags: tagList,
	origins: text,
	origins_tags: tagList,
	ingredients_text: text,
	ingredients: ingredient.array().nullish(),
	ingredients_tags: tagList,
	ingredients_analysis_tags: tagList,
	allergens_tags: tagList,
	traces_tags: tagList,
	additives_tags: tagList,
	additives_n: amount,
	nutriscore_grade: text,
	nutriscore_score: amount,
	nutrition_grades: text,
	nova_group: amount,
	environmental_score_grade: text,
	environmental_score_score: amount,
	ecoscore_grade: text,
	ecoscore_score: amount,
	nutrition: z
		.looseObject({
			aggregated_set: z
				.looseObject({ per: text, preparation: text, nutrients: amounts })
				.nullish(),
			input_sets: partList,
		})
		.nullish(),
	nutriments: z
		.record(z.string(), z.union([z.number(), z.string(), z.null()]))
		.nullish(),
	nutrient_levels: z.record(z.string(), z.string()).nullish(),
	packagings: partList,
	images: parts,
	image_url: text,
	image_front_url: text,
	url: text,
	completeness: amount,
	created_t: amount,
	last_modified_t: amount,
	attribute_groups: attributeGroups.nullish(),
	knowledge_panels: z.record(z.string(), panel).nullish(),
});
const nutrient = z.looseObject({
	id: z.string(),
	name: text,
	unit: text,
	important: z.boolean().nullish(),
	display_in_edit_form: z.boolean().nullish(),
});
const nutrientGroup = nutrient.extend({
	nutrients: nutrient
		.extend({ nutrients: nutrient.array().nullish() })
		.array()
		.nullish(),
});
const source = z.looseObject({
	id: z.string(),
	name: text,
	description: text,
	icon_url: text,
	knowledge_panel_url: text,
	provider_name: text,
	provider_website: text,
	privacy_policy_url: text,
	section: text,
	section_title: text,
	scope: text,
	user_in_scope: z.boolean().nullish(),
	filters: z
		.looseObject({
			categories: tagList,
			countries: tagList,
			languages: tagList,
			product_types: tagList,
		})
		.nullish(),
});

export const product = z.looseObject({
	...answer,
	code: text,
	product: record,
});
export const page = z.looseObject({
	note: text,
	count: amount,
	page: amount,
	page_size: amount,
	page_count: amount,
	skip: amount,
	products: record.array(),
});
/** The reply of the search index. Its products have other field names (search.ts). */
export const found = z.looseObject({
	count: z.number(),
	is_count_exact: z.boolean().nullish(),
	/** A search that ran out of time has only some of the products. */
	timed_out: z.literal(false).nullish(),
	page: amount,
	page_size: amount,
	hits: z.looseObject({ code: z.string() }).array(),
});
/** The values of a field among the products of a search, from the search index. */
export const facets = z.looseObject({
	facets: z.record(
		z.string(),
		z.looseObject({ items: z.looseObject({ key: z.string() }).array() }),
	),
});
/** Tags and their synonyms that start with a text, from the search index. */
export const tagOptions = z.looseObject({
	options: z.looseObject({ id: z.string(), text: z.string() }).array(),
});
export const tag = z.looseObject({
	...answer,
	tagtype: text,
	tagid: text,
	tag: z.looseObject({
		tagid: text,
		tagtype: text,
		knowledge_panels: z.record(z.string(), panel).nullish(),
	}),
});
export const suggestions = z.looseObject({
	note: text,
	...answer,
	suggestions: z.string().array(),
	matched_synonyms: z.record(z.string(), z.string()).nullish(),
});
export const canonical = z.looseObject({
	...answer,
	canonical_tags_list: text,
	canonical_tags: z
		.looseObject({ tag: text, exists_in_taxonomy: z.boolean().nullish() })
		.array(),
});
export const local = z.looseObject({ ...answer, local_tags_list: z.string() });
export const nutrients = z.looseObject({ nutrients: nutrientGroup.array() });
export const attributes = z.looseObject({
	...answer,
	attribute_groups: attributeGroups,
});
export const weights = z.looseObject({
	...answer,
	preferences: z
		.looseObject({
			id: z.string(),
			name: text,
			factor: amount,
			minimum_match: amount,
		})
		.array(),
});
export const sources = z.looseObject({
	...answer,
	external_sources: source.array(),
});
export const countries = z.record(z.string(), z.string());
