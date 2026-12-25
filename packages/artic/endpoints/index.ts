import { z } from 'zod';
import { operation } from './operation';
import {
	Agent,
	Artwork,
	CategoryTerm,
	Exhibition,
	Gallery,
	Image,
	Manifest,
	Place,
	pageOf,
	recordOf,
	Sound,
	Term,
	Text,
} from './schemas';

const words = z.string().trim().min(1);
const fieldsOfArtwork = [
	'id',
	'title',
	'alt_titles',
	'thumbnail',
	'main_reference_number',
	'date_start',
	'date_end',
	'date_display',
	'date_qualifier_title',
	'date_qualifier_id',
	'artist_display',
	'place_of_origin',
	'description',
	'short_description',
	'dimensions',
	'dimensions_detail',
	'medium_display',
	'inscriptions',
	'credit_line',
	'catalogue_display',
	'publication_history',
	'exhibition_history',
	'provenance_text',
	'edition',
	'publishing_verification_level',
	'fiscal_year',
	'is_public_domain',
	'is_zoomable',
	'max_zoom_window_size',
	'copyright_notice',
	'has_multimedia_resources',
	'has_educational_resources',
	'has_advanced_imaging',
	'colorfulness',
	'color',
	'latitude',
	'longitude',
	'latlon',
	'is_on_view',
	'on_loan_display',
	'gallery_title',
	'gallery_id',
	'nomisma_id',
	'artwork_type_title',
	'artwork_type_id',
	'department_title',
	'department_id',
	'artist_id',
	'artist_title',
	'alt_artist_ids',
	'artist_ids',
	'artist_titles',
	'category_ids',
	'category_titles',
	'term_titles',
	'style_id',
	'style_title',
	'alt_style_ids',
	'style_ids',
	'style_titles',
	'classification_id',
	'classification_title',
	'alt_classification_ids',
	'classification_ids',
	'classification_titles',
	'subject_id',
	'alt_subject_ids',
	'subject_ids',
	'subject_titles',
	'material_id',
	'alt_material_ids',
	'material_ids',
	'material_titles',
	'technique_id',
	'alt_technique_ids',
	'technique_ids',
	'technique_titles',
	'theme_titles',
	'image_id',
	'alt_image_ids',
	'document_ids',
	'sound_ids',
	'video_ids',
	'text_ids',
	'section_ids',
	'section_titles',
	'site_ids',
	'catalog_based_search_keyword_titles',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfAgent = [
	'id',
	'title',
	'sort_title',
	'alt_titles',
	'is_artist',
	'agent_type_id',
	'agent_type_title',
	'birth_date',
	'death_date',
	'description',
	'ulan_id',
	'vocab_ids',
	'wikidata_id',
	'archives',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfPlace = [
	'id',
	'title',
	'latitude',
	'longitude',
	'tgn_id',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfGallery = [
	'id',
	'title',
	'latitude',
	'longitude',
	'tgn_id',
	'is_closed',
	'number',
	'floor',
	'latlon',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfExhibition = [
	'id',
	'title',
	'is_featured',
	'position',
	'is_published',
	'short_description',
	'web_url',
	'image_url',
	'status',
	'aic_start_at',
	'aic_end_at',
	'gallery_id',
	'gallery_title',
	'artwork_ids',
	'artwork_titles',
	'artist_ids',
	'site_ids',
	'image_id',
	'alt_image_ids',
	'document_ids',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfCategoryTerm = [
	'id',
	'title',
	'subtype',
	'parent_id',
	'usage_count',
	'aat_id',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfImage = [
	'id',
	'title',
	'display_title',
	'type',
	'alt_text',
	'content',
	'is_multimedia_resource',
	'is_educational_resource',
	'is_teacher_resource',
	'credit_line',
	'iiif_url',
	'width',
	'height',
	'colorfulness',
	'color',
	'artwork_ids',
	'artwork_titles',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfSound = [
	'id',
	'title',
	'web_url',
	'transcript',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
const fieldsOfText = [
	'id',
	'title',
	'display_title',
	'type',
	'alt_text',
	'content',
	'is_multimedia_resource',
	'is_educational_resource',
	'is_teacher_resource',
	'credit_line',
	'artwork_ids',
	'artwork_titles',
	'source_updated_at',
	'updated_at',
	'timestamp',
] as const;
type ArtworkFilters = Partial<
	Record<
		| 'artist'
		| 'type'
		| 'department'
		| 'place'
		| 'style'
		| 'subject'
		| 'material',
		string
	> &
		Record<'artist_id' | 'from_year' | 'to_year', number> &
		Record<'public_domain' | 'on_view' | 'has_image', boolean>
>;
const phrases = {
	artist: 'artist_titles',
	type: 'artwork_type_title',
	department: 'department_title',
	place: 'place_of_origin',
	style: 'style_titles',
	subject: 'subject_titles',
	material: 'material_titles',
} as const;
/** The filters in the query language of Elasticsearch, which the museum's search reads. */
function artworkFilter(a: ArtworkFilters) {
	const filter: object[] = [];
	for (const [name, field] of Object.entries(phrases)) {
		const value = a[name as keyof typeof phrases];
		if (value) filter.push({ match_phrase: { [field]: value } });
	}
	if (a.artist_id !== undefined)
		filter.push({ term: { artist_ids: a.artist_id } });
	if (a.from_year !== undefined)
		filter.push({ range: { date_start: { gte: a.from_year } } });
	if (a.to_year !== undefined)
		filter.push({ range: { date_end: { lte: a.to_year } } });
	if (a.public_domain !== undefined)
		filter.push({ term: { is_public_domain: a.public_domain } });
	if (a.on_view !== undefined) filter.push({ term: { is_on_view: a.on_view } });
	if (a.has_image) filter.push({ exists: { field: 'image_id' } });
	return filter.length ? { bool: { filter } } : undefined;
}
const openedBetween = (gte?: string, lte?: string) =>
	gte || lte
		? { bool: { filter: [{ range: { aic_start_at: { gte, lte } } }] } }
		: undefined;

const operations = {
	'artworks.search': operation(
		'Search artworks by words and filters.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				artist: words
					.optional()
					.describe('Name of the artist, such as Claude Monet.'),
				artist_id: z
					.number()
					.int()
					.optional()
					.describe('ID of the artist, from artists.search.'),
				type: words
					.optional()
					.describe('Kind of work, such as Painting, Print or Photograph.'),
				department: words
					.optional()
					.describe('Department, such as Arts of Asia.'),
				place: words.optional().describe('Place of origin, such as Japan.'),
				style: words.optional().describe('Style, such as Impressionism.'),
				subject: words.optional().describe('Subject, such as landscapes.'),
				material: words.optional().describe('Material, such as oil paint.'),
				from_year: z
					.number()
					.int()
					.optional()
					.describe('Made in this year or later. Years BCE are negative.'),
				to_year: z
					.number()
					.int()
					.optional()
					.describe('Made in this year or earlier.'),
				public_domain: z
					.boolean()
					.optional()
					.describe('Whether the work is free of copyright.'),
				on_view: z
					.boolean()
					.optional()
					.describe('Whether it hangs in the museum now.'),
				has_image: z
					.literal(true)
					.optional()
					.describe('Only works with an image.'),
				sort: z
					.enum(['oldest', 'newest'])
					.optional()
					.describe(
						'Sort by the date of the work. Left out, the best matches come first.',
					),
				fields: z
					.enum(fieldsOfArtwork)
					.array()
					.min(1)
					.default([
						'id',
						'title',
						'artist_display',
						'date_display',
						'place_of_origin',
						'medium_display',
						'dimensions',
						'department_title',
						'artwork_type_title',
						'is_public_domain',
						'is_on_view',
						'gallery_title',
						'image_id',
					])
					.describe(
						'Only these fields. Left out, the most useful ones come back.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Artwork),
		({ text, fields, limit, page, sort, ...filters }) => ({
			path: '/artworks/search',
			query: {
				params: JSON.stringify({
					q: text,
					query: artworkFilter(filters),
					sort: sort && [{ date_start: sort === 'oldest' ? 'asc' : 'desc' }],
					fields,
					limit,
					page,
				}),
			},
		}),
	),
	'artworks.get': operation(
		'Read one artwork. It has everything the museum publishes about it: history, provenance, artists, styles and image.',
		z.strictObject({
			id: z.number().int().describe('ID of the artwork, from artworks.search.'),
			fields: z
				.enum(fieldsOfArtwork)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Artwork),
		({ id, fields }) => ({
			path: `/artworks/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'artworks.list': operation(
		'List artworks, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z
				.number()
				.int()
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe('Only these.'),
			fields: z
				.enum(fieldsOfArtwork)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Artwork),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/artworks',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'artworks.getManifest': operation(
		'Read the IIIF manifest of an artwork, which image viewers open.',
		z.strictObject({
			id: z.number().int().describe('ID of the artwork, from artworks.search.'),
		}),
		Manifest,
		({ id }) => ({ path: `/artworks/${id}/manifest.json` }),
	),
	'artists.search': operation(
		'Search artists, makers and cultures.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfAgent)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Agent),
		({ text, fields, limit, page }) => ({
			path: '/agents/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'artists.get': operation(
		'Read one artist.',
		z.strictObject({
			id: z.number().int().describe('ID of the artist, from artists.search.'),
			fields: z
				.enum(fieldsOfAgent)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Agent),
		({ id, fields }) => ({
			path: `/agents/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'artists.list': operation(
		'List artists, makers and cultures, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z
				.number()
				.int()
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe('Only these.'),
			fields: z
				.enum(fieldsOfAgent)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Agent),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/agents',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'places.search': operation(
		'Search places that artworks come from.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfPlace)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Place),
		({ text, fields, limit, page }) => ({
			path: '/places/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'places.get': operation(
		'Read one place.',
		z.strictObject({
			id: z.number().int().describe('ID of the place, from places.search.'),
			fields: z
				.enum(fieldsOfPlace)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Place),
		({ id, fields }) => ({
			path: `/places/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'places.list': operation(
		'List places that artworks come from, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z
				.number()
				.int()
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe('Only these.'),
			fields: z
				.enum(fieldsOfPlace)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Place),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/places',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'galleries.search': operation(
		'Search galleries in the museum.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfGallery)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Gallery),
		({ text, fields, limit, page }) => ({
			path: '/galleries/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'galleries.get': operation(
		'Read one gallery.',
		z.strictObject({
			id: z
				.number()
				.int()
				.describe('ID of the gallery, from galleries.search.'),
			fields: z
				.enum(fieldsOfGallery)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Gallery),
		({ id, fields }) => ({
			path: `/galleries/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'galleries.list': operation(
		'List galleries in the museum, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z
				.number()
				.int()
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe('Only these.'),
			fields: z
				.enum(fieldsOfGallery)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Gallery),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/galleries',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'exhibitions.search': operation(
		'Search exhibitions since 1883 by words and filters.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				from: z.iso.date().optional().describe('Opened on or after this date.'),
				to: z.iso.date().optional().describe('Opened on or before this date.'),
				fields: z
					.enum(fieldsOfExhibition)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Exhibition),
		({ text, fields, limit, page, from, to }) => ({
			path: '/exhibitions/search',
			query: {
				params: JSON.stringify({
					q: text,
					query: openedBetween(from, to),
					fields,
					limit,
					page,
				}),
			},
		}),
	),
	'exhibitions.get': operation(
		'Read one exhibition.',
		z.strictObject({
			id: z
				.number()
				.int()
				.describe('ID of the exhibition, from exhibitions.search.'),
			fields: z
				.enum(fieldsOfExhibition)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Exhibition),
		({ id, fields }) => ({
			path: `/exhibitions/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'exhibitions.list': operation(
		'List exhibitions since 1883, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z
				.number()
				.int()
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe('Only these.'),
			fields: z
				.enum(fieldsOfExhibition)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Exhibition),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/exhibitions',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'categories.search': operation(
		'Search categories, such as styles, subjects, materials and departments.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfCategoryTerm)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(CategoryTerm),
		({ text, fields, limit, page }) => ({
			path: '/category-terms/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'categories.get': operation(
		'Read one category.',
		z.strictObject({
			id: z
				.string()
				.trim()
				.regex(/^[A-Z]{2}-\d+$/, 'use an ID such as PC-1')
				.describe('ID of the category, from categories.search.'),
			fields: z
				.enum(fieldsOfCategoryTerm)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(CategoryTerm),
		({ id, fields }) => ({
			path: `/category-terms/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'categories.list': operation(
		'List categories, such as styles, subjects, materials and departments, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z
				.string()
				.trim()
				.regex(/^[A-Z]{2}-\d+$/, 'use an ID such as PC-1')
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe('Only these.'),
			fields: z
				.enum(fieldsOfCategoryTerm)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(CategoryTerm),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/category-terms',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'images.search': operation(
		'Search images of artworks.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfImage)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Image),
		({ text, fields, limit, page }) => ({
			path: '/images/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'images.get': operation(
		'Read one image.',
		z.strictObject({
			id: z.guid().describe('ID of the image, from images.search.'),
			fields: z
				.enum(fieldsOfImage)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Image),
		({ id, fields }) => ({
			path: `/images/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'images.list': operation(
		'List images of artworks, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z.guid().array().min(1).max(100).optional().describe('Only these.'),
			fields: z
				.enum(fieldsOfImage)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Image),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/images',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'sounds.search': operation(
		'Search audio recordings about artworks.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfSound)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Sound),
		({ text, fields, limit, page }) => ({
			path: '/sounds/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'sounds.get': operation(
		'Read one sound.',
		z.strictObject({
			id: z.guid().describe('ID of the sound, from sounds.search.'),
			fields: z
				.enum(fieldsOfSound)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Sound),
		({ id, fields }) => ({
			path: `/sounds/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'sounds.list': operation(
		'List audio recordings about artworks, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z.guid().array().min(1).max(100).optional().describe('Only these.'),
			fields: z
				.enum(fieldsOfSound)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Sound),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/sounds',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'texts.search': operation(
		'Search texts about artworks.',
		z
			.strictObject({
				text: words
					.optional()
					.describe('Words to look for. The best matches come first.'),
				fields: z
					.enum(fieldsOfText)
					.array()
					.min(1)
					.optional()
					.describe('Only these fields.'),
				limit: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Results a page, up to 100. The default is 12, or 10 in a search.',
					),
				page: z.number().int().min(1).optional().describe('Page, from 1.'),
			})
			.refine(
				({ limit = 10, page = 1 }) => limit * page <= 1000,
				'a search shows its first 1000 results only, so add filters',
			),
		pageOf(Text),
		({ text, fields, limit, page }) => ({
			path: '/texts/search',
			query: { params: JSON.stringify({ q: text, fields, limit, page }) },
		}),
	),
	'texts.get': operation(
		'Read one text.',
		z.strictObject({
			id: z.guid().describe('ID of the text, from texts.search.'),
			fields: z
				.enum(fieldsOfText)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
		}),
		recordOf(Text),
		({ id, fields }) => ({
			path: `/texts/${id}`,
			query: { fields: fields?.join() },
		}),
	),
	'texts.list': operation(
		'List texts about artworks, the last changed first, or read several by ID.',
		z.strictObject({
			ids: z.guid().array().min(1).max(100).optional().describe('Only these.'),
			fields: z
				.enum(fieldsOfText)
				.array()
				.min(1)
				.optional()
				.describe('Only these fields.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Text),
		({ ids, fields, limit = ids?.length, page }) => ({
			path: '/texts',
			query: { ids: ids?.join(), fields: fields?.join(), limit, page },
		}),
	),
	'reference.list': operation(
		'List the terms the museum uses, such as kinds of artwork or roles of artists.',
		z.strictObject({
			list: z
				.enum([
					'artwork-types',
					'agent-types',
					'agent-roles',
					'artwork-place-qualifiers',
					'artwork-date-qualifiers',
				])
				.describe('Which list.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results a page, up to 100. The default is 12, or 10 in a search.',
				),
			page: z.number().int().min(1).optional().describe('Page, from 1.'),
		}),
		pageOf(Term),
		({ list, ...query }) => ({ path: `/${list}`, query }),
	),
};

export const articEndpoints = {
	artworks: {
		search: operations['artworks.search'].endpoint,
		get: operations['artworks.get'].endpoint,
		list: operations['artworks.list'].endpoint,
		getManifest: operations['artworks.getManifest'].endpoint,
	},
	artists: {
		search: operations['artists.search'].endpoint,
		get: operations['artists.get'].endpoint,
		list: operations['artists.list'].endpoint,
	},
	places: {
		search: operations['places.search'].endpoint,
		get: operations['places.get'].endpoint,
		list: operations['places.list'].endpoint,
	},
	galleries: {
		search: operations['galleries.search'].endpoint,
		get: operations['galleries.get'].endpoint,
		list: operations['galleries.list'].endpoint,
	},
	exhibitions: {
		search: operations['exhibitions.search'].endpoint,
		get: operations['exhibitions.get'].endpoint,
		list: operations['exhibitions.list'].endpoint,
	},
	categories: {
		search: operations['categories.search'].endpoint,
		get: operations['categories.get'].endpoint,
		list: operations['categories.list'].endpoint,
	},
	images: {
		search: operations['images.search'].endpoint,
		get: operations['images.get'].endpoint,
		list: operations['images.list'].endpoint,
	},
	sounds: {
		search: operations['sounds.search'].endpoint,
		get: operations['sounds.get'].endpoint,
		list: operations['sounds.list'].endpoint,
	},
	texts: {
		search: operations['texts.search'].endpoint,
		get: operations['texts.get'].endpoint,
		list: operations['texts.list'].endpoint,
	},
	reference: {
		list: operations['reference.list'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type ArticEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type ArticEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const articEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const articEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const articEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const articEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
