import type { z } from 'zod';
import type { Ask, Request } from '../client';
import { facets, found, page, tagOptions } from './schemas';

export const tagFilters = [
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
type TagFilter = (typeof tagFilters)[number];
export type Search = Partial<
	Record<TagFilter | 'text' | 'sort_by' | 'lc', string>
> & {
	barcodes?: string[];
	nutrients?: Record<string, string>;
	fields: string[];
	page?: number;
	page_size?: number;
};

/** Every barcode asked for fits on the page, or the rest would look like barcodes that nobody entered. */
const pageSize = (a: Search) =>
	a.page_size ?? Math.max(20, a.barcodes?.length ?? 0);

/**
 * The server's own search. It knows every filter, field and synonym, but it is
 * slow and often too busy. Only its older address looks for words. Both take
 * the same filters and send the same reply.
 */
function onServer(a: Search): Request {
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
			page_size: pageSize(a),
			lc: a.lc,
		},
	};
}

// ── The search index (search.openfoodfacts.org) ─────────────────────────────
// What it has of each filter, field and order, checked live on 2027-01-01.
const indexOrigin = 'https://search.openfoodfacts.org';

/** Its field for a filter, and the list that knows the tags and their synonyms. */
const indexTags: Partial<Record<TagFilter, [field: string, list: string]>> = {
	categories_tags: ['categories', 'categories'],
	labels_tags: ['labels', 'labels'],
	countries_tags: ['countries', 'countries'],
	ingredients_tags: ['ingredients_tags', 'ingredients'],
	ingredients_analysis_tags: ['ingredients_analysis', 'ingredients_analysis'],
	additives_tags: ['additives', 'additives'],
	allergens_tags: ['allergens', 'allergens'],
	traces_tags: ['traces', 'allergens'],
	origins_tags: ['origins', 'origins'],
	states_tags: ['states', 'states'],
};
/** Filters with names that people type as they like, and what stands before them. */
const indexNames: Partial<Record<TagFilter, [field: string, prefix: string]>> =
	{ brands_tags: ['brands', 'xx:'], stores_tags: ['stores', ''] };
/** Filters with a few fixed values, so none can be a synonym. */
const indexGrades: Partial<Record<TagFilter, [field: string, value: RegExp]>> =
	{
		nutrition_grades_tags: ['nutrition_grades', /^[a-e]$/],
		nova_groups_tags: ['nova_group', /^[1-4]$/],
	};
const indexNutrients = new Set([
	'energy-kcal',
	'energy-kj',
	'fat',
	'saturated-fat',
	'carbohydrates',
	'sugars',
	'proteins',
	'fiber',
	'salt',
	'sodium',
	'alcohol',
]);
const indexOrder: Record<string, string> = {
	popularity_key: '-popularity_key',
	last_modified_t: '-last_modified_t',
	created_t: '-created_t',
	completeness: '-completeness',
	scans_n: '-scans_n',
	unique_scans_n: '-unique_scans_n',
	nutriscore_score: 'nutriscore_score',
};
const spoken = new Set(['product_name', 'generic_name', 'ingredients_text']);
/** Our name for a field and its own. */
const indexFields = new Map<string, string>([
	...[
		...spoken,
		'code',
		'quantity',
		'product_quantity',
		'product_quantity_unit',
		'serving_size',
		'serving_quantity',
		'serving_quantity_unit',
		'brands',
		'stores',
		'ingredients_tags',
		'additives_n',
		'nutriscore_grade',
		'nutriscore_score',
		'nutrition_grades',
		'nova_group',
		'environmental_score_grade',
		'environmental_score_score',
		'nutriments',
		'nutrient_levels',
		'completeness',
		'created_t',
		'last_modified_t',
		'scans_n',
		'unique_scans_n',
		'popularity_key',
		'image_url',
		'image_small_url',
		'image_front_url',
		'image_front_small_url',
	].map((name) => [name, name] as const),
	['brands_tags', 'brands'],
	['categories_tags', 'categories'],
	['labels_tags', 'labels'],
	['countries_tags', 'countries'],
	['ingredients_analysis_tags', 'ingredients_analysis'],
	['additives_tags', 'additives'],
	['allergens_tags', 'allergens'],
	['traces_tags', 'traces'],
	['origins_tags', 'origins'],
	['states_tags', 'states'],
	['ecoscore_grade', 'environmental_score_grade'],
	['ecoscore_score', 'environmental_score_score'],
]);

const quoted = (value: string) => `"${value.replace(/["\\]/g, '\\$&')}"`;
/** A name the way tags are written: Dr. Oetker is dr-oetker. */
const slug = (name: string) =>
	name
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-|-$/g, '');

const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);
/** The ways to write a name with capitals: super u, Super u, Super U and SUPER U. */
const cases = (words: string[], between: string) => [
	words.join(between),
	capital(words.join(between)),
	// Trader Joe's, not Trader Joe'S.
	words
		.map((word) => (word === 's' ? word : capital(word)))
		.join(between),
	words.join(between).toUpperCase(),
];
/**
 * Every spelling of a brand or shop, or undefined when the index does not say.
 * It finds only the exact one and keeps them apart: on 2027-01-01 it had 596
 * products of ferrero and 1,313 of Ferrero. So this asks which ones it has,
 * with signs and letters that can have an accent left open, as in C?t?*d*?r.
 * It lists only the 12 with the most products, so the usual ones are added.
 */
async function spellings(
	[field, prefix]: [field: string, prefix: string],
	name: string,
	ask: Ask,
) {
	const tag = slug(name);
	const words = tag.split('-');
	const open = words.map((word) => word.replace(/(?!^c)[aceinouy]/g, '?'));
	const reply = facets.safeParse(
		await ask({
			origin: indexOrigin,
			path: '/search',
			query: {
				q: `${field}:(${cases(open, '*')
					.map((text) => prefix.replace(':', '\\:') + text)
					.join(' OR ')})`,
				facets: field,
				fields: 'code',
				page_size: 1,
			},
		}).catch(() => undefined),
	);
	if (!tag || !reply.success) return undefined;
	const listed = (reply.data.facets[field]?.items ?? [])
		.map(({ key }) => key)
		.filter((key) => slug(key.slice(prefix.length)) === tag);
	const usual = [name, ...cases(words, '-'), ...cases(words, ' ')];
	return [...new Set([...usual.map((text) => prefix + text), ...listed])];
}

/**
 * The real tag behind a name or a synonym: en:peanuts for en:peanut. The index
 * finds only real tags and does not say when one is not. Left out, a synonym
 * would bring back what the caller wants to avoid.
 */
async function realTag(list: string, tag: string, language: string, ask: Ask) {
	const [, lang = language, name = ''] =
		/^(?:([a-z]{2,3}):)?(.+)$/.exec(tag) ?? [];
	const reply = tagOptions.safeParse(
		await ask({
			origin: indexOrigin,
			path: '/autocomplete',
			query: { q: name, taxonomy_names: list, langs: lang, size: 20 },
		}).catch(() => undefined),
	);
	const options = reply.data?.options ?? [];
	const match =
		options.find(({ id }) => id === `${lang}:${name}`) ??
		options.find(({ text }) => slug(text) === slug(name));
	return match?.id;
}

/** One filter in the index's query language, or undefined when only the server can answer it. */
async function tagClause(name: TagFilter, a: Search, ask: Ask) {
	const parts = (a[name] ?? '').split(',').map((part) => part.trim());
	const clauses = await Promise.all(
		parts.map(async (part) => {
			const without = part.startsWith('-');
			const values = part.slice(without ? 1 : 0).split('|');
			const clause = (field: string, tags: (string | undefined)[]) =>
				tags.every((tag) => tag !== undefined)
					? `${without ? 'NOT ' : ''}${field}:(${tags.map(quoted).join(' OR ')})`
					: undefined;
			const grade = indexGrades[name];
			if (grade) {
				const [field, value] = grade;
				return clause(
					field,
					values.map((v) => (value.test(v) ? v : undefined)),
				);
			}
			const listed = indexTags[name];
			if (listed) {
				const [field, list] = listed;
				return clause(
					field,
					await Promise.all(
						values.map((v) => realTag(list, v, a.lc ?? 'en', ask)),
					),
				);
			}
			// A spelling that it does not list would stay in, so leaving one out is for the server.
			const named = indexNames[name];
			if (!named || without) return undefined;
			const found = await Promise.all(
				values.map((v) => spellings(named, v.replace(/^xx:/, ''), ask)),
			);
			return clause(
				named[0],
				found.flatMap((all) => all ?? [undefined]),
			);
		}),
	);
	return clauses.includes(undefined) ? undefined : clauses.join(' ');
}

function nutrientClause([id, range]: [string, string]) {
	if (!indexNutrients.has(id)) return undefined;
	return range
		.split(',')
		.map((bound) => {
			const [, sign = '', amount = ''] = /^([<>]?=?)(.+)$/.exec(bound) ?? [];
			const limits: Record<string, string> = {
				'<': `{* TO ${amount}}`,
				'<=': `[* TO ${amount}]`,
				'>': `{${amount} TO *}`,
				'>=': `[${amount} TO *]`,
			};
			return `nutriments.${id}_100g:${limits[sign] ?? `[${amount} TO ${amount}]`}`;
		})
		.join(' ');
}

/** The words of a text, without the signs and words that are commands in the query language. */
const textClause = (text: string) =>
	text
		.replace(/[+!(){}[\]^"~*?:\\/|<>=]|&&/g, ' ')
		.split(/\s+/)
		.map((word) => word.replace(/^-+/, ''))
		.filter(Boolean)
		.map((word) =>
			/^(?:AND|OR|NOT|TO)$/.test(word) ? word.toLowerCase() : word,
		)
		.join(' ') || undefined;

/** A barcode as the index has it: the 12 digits of an American one are 13 there. */
function stored(barcode: string) {
	const digits = barcode.replace(/^0+/, '');
	return digits.padStart(digits.length > 8 ? 13 : 8, '0');
}

/** The same search for the index, or undefined when it can't answer all of it. */
async function inIndex(a: Search, ask: Ask): Promise<Request | undefined> {
	const best = a.sort_by === 'nothing' && a.text !== undefined;
	const order = indexOrder[a.sort_by ?? 'popularity_key'];
	if (
		!(order || best) ||
		!a.fields.every((name) => indexFields.has(name) || name === 'url')
	)
		return undefined;
	const clauses = [
		...(a.text ? [textClause(a.text)] : []),
		...(a.barcodes
			? [`code:(${a.barcodes.map(stored).map(quoted).join(' OR ')})`]
			: []),
		...Object.entries(a.nutrients ?? {}).map(nutrientClause),
	];
	if (clauses.includes(undefined)) return undefined;
	const tags = await Promise.all(
		tagFilters
			.filter((name) => a[name] !== undefined)
			.map((name) => tagClause(name, a, ask)),
	);
	if (tags.includes(undefined)) return undefined;
	const translated = `_${a.lc ?? 'en'}`;
	const fields = new Set(['code']);
	for (const name of a.fields) {
		const own = indexFields.get(name);
		if (own) fields.add(own);
		if (spoken.has(name)) fields.add(`${name}_en`).add(name + translated);
	}
	return {
		origin: indexOrigin,
		path: '/search',
		query: {
			q: [...clauses, ...tags].join(' ') || undefined,
			// Words are looked up in these. main is the language of each product.
			langs: [...new Set([a.lc ?? 'en', 'en', 'main'])].join(','),
			fields: [...fields].join(','),
			sort_by: best ? undefined : order,
			page: a.page,
			page_size: pageSize(a),
		},
		read: (reply) =>
			page.parse(asPage(found.parse(reply), a.fields, translated)),
		// A brand or shop it does not find can have another spelling.
		sure: !tagFilters.some((name) => a[name] && indexNames[name]),
	};
}

type Hit = z.output<typeof found>['hits'][number];
function fieldOf(hit: Hit, name: string, translated: string) {
	if (name === 'url')
		return `https://world.openfoodfacts.org/product/${hit.code}`;
	const own = hit[indexFields.get(name) ?? name];
	// Without a name in the language asked for: the product's own, then the English one.
	if (spoken.has(name))
		return hit[name + translated] || own || hit[`${name}_en`];
	if (!Array.isArray(own)) return own;
	// Brands have no language. The server leaves out the sign for that.
	if (name === 'brands_tags' || name === 'brands' || name === 'stores') {
		const names = own.map((item) => String(item).replace(/^xx:/, ''));
		return name === 'brands_tags' ? names : names.join(', ');
	}
	return own;
}

/** The index's reply in the shape of the server's. */
function asPage(
	reply: z.output<typeof found>,
	fields: string[],
	translated: string,
) {
	return {
		count: reply.count,
		page: reply.page,
		page_size: reply.page_size,
		page_count: reply.hits.length,
		...(reply.is_count_exact === false
			? {
					note: `More than ${reply.count} products match. It counts no further.`,
				}
			: {}),
		products: reply.hits.map((hit) =>
			Object.fromEntries(
				fields
					.map((name) => [name, fieldOf(hit, name, translated)] as const)
					.filter(([, value]) => value !== undefined && value !== null),
			),
		),
	};
}

/** The index first, when it can answer all of it. The server when it can't, when it fails, and when it may not know a name. */
export async function search(a: Search, ask: Ask): Promise<Request> {
	const index = await inIndex(a, ask);
	return index ? { ...index, otherwise: onServer(a) } : onServer(a);
}
