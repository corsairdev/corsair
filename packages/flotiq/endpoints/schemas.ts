import { z } from 'zod';

const protectedName =
	/(?:^|[._-])(?:password|api[-_]?key|access[-_]?token|client[-_]?secret|secret|authorization)(?:$|[._-])/i;
export const typeName = z
	.string()
	.min(1)
	.regex(/^[A-Za-z][A-Za-z0-9_]*$/);
export const id = z
	.string()
	.min(1)
	.regex(/^[A-Za-z0-9_.,:=!?#$%&()`'’{}" -]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Use a content ID, not a path segment',
	);
const fieldName = z
	.string()
	.min(1)
	.regex(/^[A-Za-z0-9_.-]+$/)
	.refine(
		(field) => !protectedName.test(field),
		'Credential fields are unavailable as filters',
	);
const searchField = z
	.string()
	.regex(/^[A-Za-z0-9_.-]+(?:\^\d+(?:\.\d+)?)?$/)
	.refine(
		(field) => fieldName.safeParse(field.split('^')[0]).success,
		'Provide a supported content field',
	);
const jsonObject = z.record(z.string(), z.json());
export const payload = jsonObject.refine(
	(value) => Object.keys(value).length > 0,
	'Provide at least one content field',
);
const perPage = {
	page: z.int().min(1).optional(),
	limit: z.int().min(1).max(1000).optional(),
};
const sort = {
	order_by: fieldName.optional(),
	order_direction: z.enum(['asc', 'desc']).optional(),
};
const filters = z.record(fieldName, z.json());
export const hydrate = z
	.union([z.literal(0), z.literal(1), z.literal(2)])
	.optional();
export const mode = z.enum(['public', 'preview']).optional();
export const list = z.strictObject({
	...perPage,
	...sort,
	name: typeName,
	hydrate,
	mode,
	filters: filters.optional(),
	empty_first: z.boolean().optional(),
});
export const listTypes = z.strictObject({
	...perPage,
	order_by: z.enum(['name', 'id', 'createdAt', 'updatedAt']).optional(),
	order_direction: sort.order_direction,
	name: z.string().optional(),
	names: z.array(typeName).optional(),
	label: z.string().optional(),
});
export const object = z.looseObject({ id: z.string() });
export const type = z.looseObject({
	name: z.string(),
	label: z.string().nullish(),
	schemaDefinition: jsonObject.nullish(),
	metaDefinition: jsonObject.nullish(),
	draftPublic: z.boolean().nullish(),
});
export const listOf = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		data: z.array(item),
		count: z.number().nullish(),
		total_count: z.number().nullish(),
		total_pages: z.number().nullish(),
		current_page: z.number().nullish(),
	});
export const searchInput = z.strictObject({
	...perPage,
	...sort,
	mode,
	hydrate,
	q: z.string().min(1),
	content_type: z.array(typeName).optional(),
	aggregate_by: z.array(fieldName).optional(),
	aggregate_by_numeric: z.array(fieldName).optional(),
	fields: z.array(searchField).optional(),
	filters: z.record(fieldName, z.string()).optional(),
	post_filters: z.record(fieldName, z.string()).optional(),
	geo_filters: z
		.record(
			fieldName,
			z.tuple([
				z.literal('geo_distance'),
				z.string().regex(/^\d+(?:\.\d+)?(?:km|m|mi|ft|yd|cm|mm|nmi)$/),
				z.number().min(-90).max(90),
				z.number().min(-180).max(180),
			]),
		)
		.optional(),
	random_seed: z.int().optional(),
	query_mode: z.enum(['default', 'exact', 'fuzzy']).optional(),
	order_missing: z.enum(['_first', '_last']).optional(),
	decay_old: z.boolean().optional(),
});
export const searchResults = listOf(
	z.looseObject({
		item: object,
		score: z.number().nullish(),
		itemType: z.string().nullish(),
	}),
);
export const definition = z.strictObject({
	name: typeName,
	label: z.string().min(1),
	draftPublic: z.boolean().optional(),
	schemaDefinition: payload,
	metaDefinition: payload,
});
export const batchResult = z.union([
	z.array(object),
	z.looseObject({
		data: z.array(object).optional(),
		success: z.boolean().optional(),
		errors: z.unknown().optional(),
	}),
]);
export const ids = z.array(id).min(1).max(100);
