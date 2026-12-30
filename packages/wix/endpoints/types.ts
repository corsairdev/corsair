import { z } from 'zod';
import {
	WixBookingCategory,
	WixBrand,
	WixCampaign,
	WixContact,
	WixCoupon,
	WixCurrency,
	WixCustomField,
	WixExtendedBooking,
	WixForm,
	WixFormSubmission,
	WixGroupRequest,
	WixInventoryItem,
	WixLocation,
	WixManualTaxMapping,
	WixModerationRule,
	WixOrder,
	WixOrderUpdate,
	WixProduct,
	WixSiteFolder,
	WixTaxGroup,
} from '../schema/database';

// ── shared primitives ──────────────────────────────────────────────────────

const SiteScopeFields = {
	siteId: z.string().optional(),
	accountId: z.string().optional(),
} as const;

const PagingSchema = z
	.object({
		limit: z.number().int().min(0).max(1000).optional(),
		offset: z.number().int().min(0).optional(),
	})
	.loose();

const SortItemSchema = z
	.object({
		fieldName: z.string(),
		order: z.enum(['ASC', 'DESC']).optional(),
	})
	.loose();

/**
 * Any JSON-encodable value. Wix request bodies are JSON, so nested patch and
 * filter operands are validated recursively as JSON — garbage such as
 * `undefined` values, functions, or class instances fails locally with a
 * deterministic error instead of reaching Wix.
 */
export type WixJson =
	| string
	| number
	| boolean
	| null
	| WixJson[]
	| { [key: string]: WixJson };
const WixJsonValueSchema: z.ZodType<WixJson> = z.lazy(() =>
	z.union([
		z.string(),
		z.number(),
		z.boolean(),
		z.null(),
		z.array(WixJsonValueSchema),
		z.record(z.string(), WixJsonValueSchema),
	]),
) as z.ZodType<WixJson>; // z.lazy cannot infer the recursive json union

// Wix's docs and its replies differ on numbers: contacts answers `revision` as
// a number, documented as text. A reply that differs only in that is a good
// one, and refusing it would report a write that worked as failed.
const WixReplyTextSchema = z.union([z.string(), z.number().transform(String)]);
const WixReplyNumberSchema = z.union([z.number(), z.string()]);

/**
 * Wix query-language filter. The Wix API Query Language supports two forms
 * per field path: scalar equality shorthand (`{ "status": "DONE" }`) and
 * explicit operator objects (`{ "status": { "$eq": "DONE" } }`). Logical
 * operators hold arrays (`$and`/`$or`) or a nested filter (`$not`). Only the
 * operators documented by the Wix API Query Language are accepted, and each
 * operator's operand is shape-checked (e.g. `$in` requires a non-empty array
 * of scalars, `$exists` requires a boolean) so JSON-valid but semantically
 * malformed filters fail local validation before reaching Wix.
 */
export type WixFilter = {
	[fieldPath: string]:
		| string
		| number
		| boolean
		| null
		| { [operator: string]: WixJson }
		| WixFilter;
};

// type predicates start from unknown because callers pass unvalidated
// json; the wix filter grammar is recursive and cannot take a tighter input
function isWixFilterScalar(value: unknown): boolean {
	return (
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean' ||
		value === null
	);
}

// operand is unvalidated json; operator-specific shapes are checked below
function isWixFilterOperand(operator: string, value: unknown): boolean {
	switch (operator) {
		case '$eq':
		case '$ne':
		case '$gt':
		case '$gte':
		case '$lt':
		case '$lte':
			return isWixFilterScalar(value);
		case '$in':
		case '$nin':
		case '$hasSome':
		case '$hasAll':
			return (
				Array.isArray(value) &&
				value.length > 0 &&
				value.every(isWixFilterScalar)
			);
		case '$startsWith':
		case '$endsWith':
		case '$contains':
			return typeof value === 'string';
		case '$matchItems':
			return Array.isArray(value) && value.every(isWixFilter);
		case '$urlized':
			// Documented operand: a single string that Wix URLizes before
			// comparing (e.g. 'ada-lovelace').
			return typeof value === 'string' && value.length > 0;
		case '$exists':
			return typeof value === 'boolean';
		default:
			return false;
	}
}

const WixLogicalArrayOperators = new Set(['$and', '$or']);
const WixLogicalSingleOperators = new Set(['$not']);

// filter trees are unvalidated json; the grammar is recursive so the
// input cannot be narrower than unknown before this predicate runs
function isWixFilter(value: unknown): boolean {
	if (isWixFilterScalar(value)) {
		return true;
	}
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return false;
	}
	// object check above already excluded null/arrays; Object.entries
	// needs a record and a dedicated recursive filter type is unwieldy
	const entries = Object.entries(value as Record<string, unknown>);
	if (entries.length === 0) {
		return true;
	}
	for (const [key, operand] of entries) {
		if (key.startsWith('$')) {
			if (WixLogicalArrayOperators.has(key)) {
				if (
					!Array.isArray(operand) ||
					operand.length === 0 ||
					// Logical operands must be nested filter objects — a bare
					// scalar is not a filter expression.
					!operand.every(
						(el) =>
							typeof el === 'object' &&
							el !== null &&
							!Array.isArray(el) &&
							isWixFilter(el),
					)
				) {
					return false;
				}
			} else if (WixLogicalSingleOperators.has(key)) {
				if (
					typeof operand !== 'object' ||
					operand === null ||
					Array.isArray(operand) ||
					!isWixFilter(operand)
				) {
					return false;
				}
			} else if (isWixFilterOperand(key, operand)) {
				// Documented comparison/string/list operator — valid operand shape.
				continue;
			} else {
				// Unknown `$` operator or shape-invalid operand.
				return false;
			}
		} else if (!isWixFilter(operand)) {
			return false;
		}
	}
	return true;
}

const WixFilterSchema: z.ZodType<WixFilter> = z.lazy(() =>
	z.record(z.string(), WixJsonValueSchema).refine(isWixFilter, {
		message:
			'Not a valid Wix query-language filter: field paths must map to scalar equality shorthands or documented operators ($eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $hasSome, $hasAll, $matchItems, $startsWith, $endsWith, $contains, $urlized, $exists) with shape-valid operands; logical operators ($and, $or, $not) nest filters.',
	}),
) as z.ZodType<WixFilter>; // z.lazy cannot infer the recursive filter type

// Whether part of a filter is empty: `{}`, `{ $and: [{}] }`, `{ name: {} }`.
// An empty part matches every record, and usually means a value went missing on
// the way here. It says nothing about what a complete filter matches. Runs
// after isWixFilter, on the same unvalidated json.
function hasEmptyPart(filter: unknown): boolean {
	if (typeof filter !== 'object' || filter === null) return false;
	const parts = Object.values(filter);
	return parts.length === 0 || parts.some(hasEmptyPart);
}

function isNonEmptyWixFilter(value: unknown): boolean {
	return (
		isWixFilter(value) && !isWixFilterScalar(value) && !hasEmptyPart(value)
	);
}

const NonEmptyWixFilterSchema: z.ZodType<WixFilter> = z.lazy(() =>
	z.record(z.string(), WixJsonValueSchema).refine(isNonEmptyWixFilter, {
		message:
			'A change by filter needs a predicate in every part of its filter. An empty part matches every record',
	}),
) as z.ZodType<WixFilter>; // z.lazy cannot infer the recursive filter type

/**
 * Proto-style field mask used by Wix update endpoints.
 */
const FieldMaskSchema = z.looseObject({
	paths: z.array(z.string()).min(1),
});

const CursorPagingSchema = z
	.looseObject({
		limit: z.number().int().min(0).optional(),
		cursor: z.string().optional(),
	})
	.describe(
		"Instead of `paging`, for lists whose reply has `cursors`. For the next page, send the reply's `cursors.next` as `cursor`, without `filter` and `sort`.",
	);

const QueryOptionFields = {
	filter: WixFilterSchema.optional(),
	sort: z.array(SortItemSchema).optional(),
	paging: PagingSchema.optional(),
	cursorPaging: CursorPagingSchema.optional(),
	limit: z.number().int().min(0).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
	fields: z.array(z.string()).optional(),
	fieldsets: z.array(z.string()).optional(),
	search: z.string().optional(),
} as const;

const PagingMetadataSchema = z
	.object({
		count: z.number().optional(),
		offset: z.number().optional(),
		total: z.number().optional(),
		tooManyToCount: z.boolean().optional(),
	})
	.loose();

const BulkActionMetadataSchema = z
	.object({
		totalSuccesses: z.number().optional(),
		totalFailures: z.number().optional(),
		undetailedFailures: z.number().optional(),
	})
	.loose();

/**
 * Generic fallback for bulk-operation `results[]` and deprecated aliases.
 * These are operation outcomes, not domain resources: the only stable
 * contract across all 166 operations is an optional string `id`/`revision`
 * plus JSON-encodable values. Domain queries use dedicated typed schemas
 * below; this stays intentionally narrow so new Wix fields never break
 * existing callers. The two dead v1 endpoints (`sessions`, `catalogs`,
 * live-verified 404) also stay here rather than inventing shapes.
 * Do not widen this to guess resource fields — add a dedicated verified
 * entity instead.
 */
const WixItemSchema = z
	.looseObject({
		id: z.string().optional(),
		revision: z.string().optional(),
	})
	.refine((item) => Object.values(item).every(isWixJson), {
		message: 'Wix item contains a non-JSON value',
	});

// walks unvalidated values to reject non-json (functions, class instances);
// unknown is the only honest input type for that check
function isWixJson(value: unknown): boolean {
	if (
		value === null ||
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean'
	) {
		return true;
	}
	if (Array.isArray(value)) {
		return value.every(isWixJson);
	}
	if (typeof value === 'object' && value !== null) {
		return Object.values(value).every(isWixJson);
	}
	return false;
}

/**
 * Typed entity schemas keep their field-level checks (e.g. `order.status`
 * must be a string) while retaining the recursive JSON-encodability
 * guarantee every item array provides.
 */
function typedItemSchema(schema: z.ZodTypeAny): z.ZodTypeAny {
	return schema.refine(
		// refine receives the parsed item; we only walk its values, and the
		// concrete entity schemas differ so a record is the shared shape
		(item) => Object.values(item as Record<string, unknown>).every(isWixJson),
		{
			message: 'Wix item contains a non-JSON value',
		},
	);
}

const WixContactItemSchema = typedItemSchema(WixContact);
const WixProductItemSchema = typedItemSchema(WixProduct);
const WixOrderItemSchema = typedItemSchema(WixOrder);
const WixOrderUpdateItemSchema = typedItemSchema(WixOrderUpdate);
const WixInventoryItemSchema = typedItemSchema(WixInventoryItem);
const WixCouponItemSchema = typedItemSchema(WixCoupon);
const WixBookingCategoryItemSchema = typedItemSchema(WixBookingCategory);
const WixSiteFolderItemSchema = typedItemSchema(WixSiteFolder);
const WixCampaignItemSchema = typedItemSchema(WixCampaign);
const WixFormItemSchema = typedItemSchema(WixForm);
const WixFormSubmissionItemSchema = typedItemSchema(WixFormSubmission);
const WixLocationItemSchema = typedItemSchema(WixLocation);
const WixModerationRuleItemSchema = typedItemSchema(WixModerationRule);
const WixTaxGroupItemSchema = typedItemSchema(WixTaxGroup);
const WixExtendedBookingItemSchema = typedItemSchema(WixExtendedBooking);
const WixManualTaxMappingItemSchema = typedItemSchema(WixManualTaxMapping);
const WixCustomFieldItemSchema = typedItemSchema(WixCustomField);
const WixGroupRequestItemSchema = typedItemSchema(WixGroupRequest);
const WixCurrencyItemSchema = typedItemSchema(WixCurrency);
const WixBrandItemSchema = typedItemSchema(WixBrand);

function queryResponse(
	itemsField: string,
	itemSchema: z.ZodTypeAny = WixItemSchema,
) {
	return z.looseObject({
		[itemsField]: z.array(itemSchema).optional(),
		pagingMetadata: PagingMetadataSchema.optional(),
	});
}

// ── contacts ───────────────────────────────────────────────────────────────

const QueryContactsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryContactsInput = z.infer<typeof QueryContactsInputSchema>;
const QueryContactsResponseSchema = z.looseObject({
	contacts: z.array(WixContactItemSchema).optional(),
	pagingMetadata: PagingMetadataSchema.optional(),
});
export type QueryContactsResponse = z.infer<typeof QueryContactsResponseSchema>;

const ListContactsInputSchema = z.looseObject({
	...SiteScopeFields,
	paging: PagingSchema.optional(),
	sort: SortItemSchema.optional(),
	limit: z.number().int().min(0).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
	fieldsets: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
});
export type ListContactsInput = z.infer<typeof ListContactsInputSchema>;
const ListContactsResponseSchema = queryResponse(
	'contacts',
	WixContactItemSchema,
);
export type ListContactsResponse = z.infer<typeof ListContactsResponseSchema>;

const BulkUpdateContactsInputSchema = z.looseObject({
	...SiteScopeFields,
	info: WixItemSchema.optional(),
	filter: WixFilterSchema.optional(),
	search: z.string().optional(),
	fieldMask: FieldMaskSchema.optional(),
});
export type BulkUpdateContactsInput = z.infer<
	typeof BulkUpdateContactsInputSchema
>;
const BulkUpdateContactsResponseSchema = z.looseObject({
	results: z.array(WixItemSchema).optional(),
	bulkActionMetadata: BulkActionMetadataSchema.optional(),
});
export type BulkUpdateContactsResponse = z.infer<
	typeof BulkUpdateContactsResponseSchema
>;

const AddContactLabelsInputSchema = z.looseObject({
	...SiteScopeFields,
	contactId: z.string(),
	labelKeys: z.array(z.string()).min(1),
});
export type AddContactLabelsInput = z.infer<typeof AddContactLabelsInputSchema>;
const AddContactLabelsResponseSchema = z.looseObject({
	id: z.string().optional(),
	revision: z.string().optional(),
});
export type AddContactLabelsResponse = z.infer<
	typeof AddContactLabelsResponseSchema
>;

const UnlabelContactInputSchema = z.looseObject({
	...SiteScopeFields,
	contactId: z.string(),
	labelKeys: z.array(z.string()).min(1),
});
export type UnlabelContactInput = z.infer<typeof UnlabelContactInputSchema>;
const UnlabelContactResponseSchema = z.looseObject({
	id: z.string().optional(),
	revision: z.string().optional(),
});
export type UnlabelContactResponse = z.infer<
	typeof UnlabelContactResponseSchema
>;

const ListContactsFacetsInputSchema = z.looseObject({
	...SiteScopeFields,
	paging: PagingSchema.optional(),
	limit: z.number().int().min(0).optional(),
	offset: z.number().int().min(0).optional(),
	language: z.string().optional(),
});
export type ListContactsFacetsInput = z.infer<
	typeof ListContactsFacetsInputSchema
>;
const ListContactsFacetsResponseSchema = z.looseObject({
	facets: z.array(WixItemSchema).optional(),
});
export type ListContactsFacetsResponse = z.infer<
	typeof ListContactsFacetsResponseSchema
>;

const QueryContactsFacetsInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: WixFilterSchema.optional(),
	paging: PagingSchema.optional(),
	language: z.string().optional(),
});
export type QueryContactsFacetsInput = z.infer<
	typeof QueryContactsFacetsInputSchema
>;
const QueryContactsFacetsResponseSchema = z.looseObject({
	facets: z.array(WixItemSchema).optional(),
});
export type QueryContactsFacetsResponse = z.infer<
	typeof QueryContactsFacetsResponseSchema
>;

// ── stores ─────────────────────────────────────────────────────────────────

const SearchProductsInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: WixFilterSchema.optional(),
	sort: z.array(SortItemSchema).optional(),
	paging: PagingSchema.optional(),
	cursorPaging: CursorPagingSchema.optional(),
	limit: z.number().int().min(0).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
	fields: z.array(z.string()).optional(),
	search: z
		.union([
			z.string(),
			z.looseObject({
				search: z.looseObject({ expression: z.string().optional() }).optional(),
				expression: z.string().optional(),
				filter: WixFilterSchema.optional(),
				sort: z.array(SortItemSchema).optional(),
				paging: PagingSchema.optional(),
			}),
		])
		.optional(),
});
export type SearchProductsInput = z.infer<typeof SearchProductsInputSchema>;
const SearchProductsResponseSchema = queryResponse(
	'products',
	WixProductItemSchema,
);
export type SearchProductsResponse = z.infer<
	typeof SearchProductsResponseSchema
>;

const QueryInventoryItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryInventoryItemsInput = z.infer<
	typeof QueryInventoryItemsInputSchema
>;
const QueryInventoryItemsResponseSchema = queryResponse(
	'inventoryItems',
	WixInventoryItemSchema,
);
export type QueryInventoryItemsResponse = z.infer<
	typeof QueryInventoryItemsResponseSchema
>;

const BulkDeleteProductsInputSchema = z.looseObject({
	...SiteScopeFields,
	productIds: z.array(z.string()).describe('IDs of products to delete'),
});
export type BulkDeleteProductsInput = z.infer<
	typeof BulkDeleteProductsInputSchema
>;
const BulkDeleteProductsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteProductsResponse = z.infer<
	typeof BulkDeleteProductsResponseSchema
>;

const BulkDeleteInventoryItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	inventoryItemIds: z
		.array(z.string())
		.describe('IDs of inventory items to delete'),
});
export type BulkDeleteInventoryItemsInput = z.infer<
	typeof BulkDeleteInventoryItemsInputSchema
>;
const BulkDeleteInventoryItemsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteInventoryItemsResponse = z.infer<
	typeof BulkDeleteInventoryItemsResponseSchema
>;

const BulkDeleteBrandsInputSchema = z.looseObject({
	...SiteScopeFields,
	brandIds: z.array(z.string()).describe('IDs of brands to delete'),
});
export type BulkDeleteBrandsInput = z.infer<typeof BulkDeleteBrandsInputSchema>;
const BulkDeleteBrandsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteBrandsResponse = z.infer<
	typeof BulkDeleteBrandsResponseSchema
>;

const BulkGetOrCreateBrandsInputSchema = z.looseObject({
	...SiteScopeFields,
	brandNames: z.array(z.string()).describe('Brand names to retrieve or create'),
	fields: z
		.array(z.string())
		.optional()
		.describe(
			"Fields to include in the response. Supported values: 'ASSIGNED_PRODUCTS_COUNT'. One of: ASSIGNED_PRODUCTS_COUNT",
		),
});
export type BulkGetOrCreateBrandsInput = z.infer<
	typeof BulkGetOrCreateBrandsInputSchema
>;
const BulkGetOrCreateBrandsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						assignedProductsCount: WixReplyNumberSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkGetOrCreateBrandsResponse = z.infer<
	typeof BulkGetOrCreateBrandsResponseSchema
>;

const BulkUpdateProductsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	product: z
		.looseObject({
			physicalProperties: z
				.looseObject({
					pricePerUnit: z
						.looseObject({
							quantity: z
								.number()
								.optional()
								.describe(
									"Quantity. For example, to define price per per 100 grams, set this field to '100'",
								),
							measurementUnit: z
								.string()
								.optional()
								.describe(
									'Measurement unit. For example, to define price per 100 grams, set this field to "G". One of: UNSPECIFIED, ML, CL, L, CBM, MG, G, KG, MM, CM, M, SQM, OZ, LB, FLOZ, PT, QT, GAL, IN, FT, YD, SQFT',
								),
						})
						.optional()
						.describe('Price per unit settings'),
					fulfillerId: z.string().optional().describe('Fulfiller GUID'),
					deliveryProfileId: z
						.string()
						.optional()
						.describe('GUID of the delivery profile the product uses'),
				})
				.optional()
				.describe('Physical properties'),
			name: z.string().optional().describe('Product name. Translatable'),
			slug: z.string().optional().describe('Product slug'),
			description: z
				.looseObject({ nodes: z.array(z.looseObject({})).optional() })
				.optional()
				.describe(
					'A Wix rich content document (Ricos): its nodes hold the paragraphs, images and so on',
				),
			plainDescription: z
				.string()
				.optional()
				.describe('Product description in HTML'),
			visible: z
				.boolean()
				.optional()
				.describe(
					"Whether the product is visible to site visitors. Default: 'true'",
				),
			visibleInPos: z
				.boolean()
				.optional()
				.describe(
					"Whether the product is visible in POS (point of sale). Default: 'true'",
				),
			media: z
				.looseObject({
					itemsInfo: z
						.looseObject({
							items: z
								.array(z.looseObject({}))
								.optional()
								.describe('All media items associated with this product'),
						})
						.optional()
						.describe('All media items'),
				})
				.optional()
				.describe(
					'Product media items. For a detailed explanation of product media, see About Product Media',
				),
			seoData: z
				.looseObject({
					tags: z
						.array(
							z.looseObject({
								type: z.string().optional().describe('Legacy'),
								props: z.looseObject({}).optional().describe('Legacy'),
								meta: z.looseObject({}).optional().describe('Legacy'),
								children: z.string().optional().describe('Legacy'),
								custom: z
									.boolean()
									.optional()
									.describe('Whether the tag is a custom tag — i.e'),
								disabled: z
									.boolean()
									.optional()
									.describe(
										'Whether the tag is excluded from the rendered <head>',
									),
							}),
						)
						.optional()
						.describe('The tags rendered into <head>, in no particular order'),
					settings: z
						.looseObject({
							preventAutoRedirect: z
								.boolean()
								.optional()
								.describe(
									"Whether to suppress the automatic redirect from this page's previous URL to its current one after a slug change",
								),
							keywords: z
								.array(z.looseObject({}))
								.optional()
								.describe('Keyword terms the user is targeting for this page'),
						})
						.optional()
						.describe('Page-level SEO settings that are not themselves tags'),
				})
				.optional()
				.describe('Product SEO data'),
			taxGroupId: z
				.string()
				.optional()
				.describe(
					'Tax group GUID. Used to apply specific tax rates to products',
				),
			options: z
				.array(
					z.looseObject({
						choicesSettings: z
							.looseObject({
								choices: z
									.array(z.looseObject({}))
									.optional()
									.describe('List of available choices for the option'),
							})
							.optional()
							.describe('Choices settings'),
						id: z
							.string()
							.optional()
							.describe(
								"GUID of a customization with 'customizationType: PRODUCT_OPTION'",
							),
						name: z.string().optional().describe('Option name'),
						optionRenderType: z
							.string()
							.optional()
							.describe(
								'Option render type. One of: TEXT_CHOICES, SWATCH_CHOICES',
							),
					}),
				)
				.optional()
				.describe('Product options, such as "Size" or "Color"'),
			modifiers: z
				.array(
					z.looseObject({
						freeTextSettings: z
							.looseObject({
								minCharCount: z
									.number()
									.optional()
									.describe('Minimum number of characters'),
								maxCharCount: z
									.number()
									.optional()
									.describe('Maximum number of characters'),
								defaultAddedPrice: z
									.string()
									.optional()
									.describe(
										"Default amount to be added to the product's price",
									),
								title: z
									.string()
									.optional()
									.describe('Title of the text to be input by the customer'),
							})
							.optional()
							.describe('Free text modifier settings'),
						choicesSettings: z
							.looseObject({
								choices: z
									.array(z.looseObject({}))
									.optional()
									.describe('List of modifier choices'),
							})
							.optional()
							.describe('Choice settings'),
						id: z
							.string()
							.optional()
							.describe(
								"GUID of a customization with 'customizationType: MODIFIER'",
							),
						name: z.string().optional().describe('Modifier title'),
						modifierRenderType: z
							.string()
							.optional()
							.describe(
								'Modifier render type. One of: FREE_TEXT, TEXT_CHOICES, SWATCH_CHOICES',
							),
						mandatory: z
							.boolean()
							.optional()
							.describe('Whether customer input is required for this modifier'),
					}),
				)
				.optional()
				.describe('Product modifiers'),
			brand: z
				.looseObject({
					id: z.string().optional().describe('Brand GUID'),
					name: z.string().optional().describe('Brand name'),
				})
				.optional()
				.describe('Product brand'),
			infoSections: z
				.array(
					z.looseObject({
						id: z.string().optional().describe('Info section GUID'),
						uniqueName: z
							.string()
							.optional()
							.describe('Info section unique name'),
						plainDescription: z
							.string()
							.optional()
							.describe('Info section description in HTML'),
					}),
				)
				.optional()
				.describe('Product info section'),
			ribbon: z
				.looseObject({
					id: z.string().optional().describe('Ribbon GUID'),
					name: z.string().optional().describe('Ribbon name'),
				})
				.optional()
				.describe('Primary ribbon displayed on the product'),
			mainCategoryId: z
				.string()
				.optional()
				.describe(
					"The GUID of the product's primary direct category, which defines the product's breadcrumbs path",
				),
			productType: z
				.string()
				.optional()
				.describe(
					"Product type: 'PHYSICAL' for tangible goods that require shipping, 'DIGITAL' for downloadable content, or 'FIXED_BUNDLE' for a bundle whose products t. One of: PHYSICAL, DIGITAL",
				),
			variantsInfo: z
				.looseObject({
					variants: z
						.array(
							z.looseObject({
								physicalProperties: z
									.looseObject({})
									.optional()
									.describe(
										"Physical properties. Must be passed when 'productType: PHYSICAL'",
									),
								digitalProperties: z
									.looseObject({})
									.optional()
									.describe('Digital properties'),
								id: z.string().optional().describe('Variant GUID'),
								visible: z
									.boolean()
									.optional()
									.describe(
										"Whether the variant is visible to site visitors. Default: 'true'",
									),
								sku: z
									.string()
									.optional()
									.describe('Variant SKU (stock keeping unit)'),
								barcode: z.string().optional().describe('Variant barcode'),
								choices: z
									.array(z.looseObject({}))
									.optional()
									.describe('List of choices that define this variant'),
								price: z.looseObject({}).optional().describe('Variant price'),
								revenueDetails: z
									.looseObject({})
									.optional()
									.describe('Variant revenue details'),
							}),
						)
						.optional()
						.describe('List of related variants'),
				})
				.optional()
				.describe('Product variants'),
			purchaseEligibility: z
				.looseObject({
					userCriteria: z
						.string()
						.optional()
						.describe(
							'Criteria a buyer must meet to purchase the product. One of: MEMBERS_ONLY',
						),
				})
				.optional()
				.describe('Purchase eligibility settings for the product'),
			additionalRibbons: z
				.array(WixJsonValueSchema)
				.optional()
				.describe(
					"Additional ribbons displayed on the product, beyond the primary 'ribbon'",
				),
			extendedFields: z
				.looseObject({
					namespaces: z
						.looseObject({})
						.optional()
						.describe('Extended field data'),
				})
				.optional()
				.describe('Custom extended fields for the product object'),
			tags: z
				.looseObject({
					privateTags: z
						.looseObject({
							tagIds: z
								.array(z.string())
								.optional()
								.describe('List of tag GUIDs'),
						})
						.optional()
						.describe(
							'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
						),
					publicTags: WixJsonValueSchema.optional().describe(
						'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
					),
				})
				.optional()
				.describe(
					'Tags assigned to the product, organized into public and private tags',
				),
			subscriptionDetails: z
				.looseObject({
					subscriptions: z
						.array(
							z.looseObject({
								autoRenewal: z
									.boolean()
									.optional()
									.describe(
										'Whether subscription is renewed automatically at the end of each period',
									),
								billingCycles: z
									.number()
									.optional()
									.describe(
										'Number of billing cycles before subscription ends',
									),
								id: z.string().optional().describe('Subscription GUID'),
								title: z.string().optional().describe('Subscription title'),
								description: z
									.string()
									.optional()
									.describe('Subscription description'),
								visible: z
									.boolean()
									.optional()
									.describe(
										"Whether the subscription is visible to site visitors. Default: 'true'",
									),
								frequency: z
									.string()
									.optional()
									.describe(
										'Frequency of recurring payment. One of: UNDEFINED, DAY, WEEK, MONTH, YEAR',
									),
								interval: z
									.number()
									.optional()
									.describe('Interval of recurring payment'),
								discount: z
									.looseObject({})
									.optional()
									.describe(
										"Discount info (optional). For example, a $20 discount would be 'amount: 20', 'type: AMOUNT'",
									),
							}),
						)
						.optional()
						.describe('Subscriptions'),
					allowOneTimePurchases: z
						.boolean()
						.optional()
						.describe(
							"Whether to allow one-time purchases in addition to subscription-based purchases. Default: 'false'",
						),
				})
				.optional()
				.describe('Product subscriptions'),
		})
		.describe('A product in a Wix Stores catalog'),
	search: z
		.looseObject({
			mode: z
				.string()
				.optional()
				.describe(
					"Defines how separate search terms in 'expression' are combined. One of: OR, AND",
				),
			expression: z.string().optional().describe('Search term or expression'),
			fields: z.array(z.string()).optional().describe('Fields to search in'),
			fuzzy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enable the search function to use an algorithm to automatically find results that are close to the search expression, such as typos and dec',
				),
		})
		.optional(),
});
export type BulkUpdateProductsByFilterInput = z.infer<
	typeof BulkUpdateProductsByFilterInputSchema
>;
const BulkUpdateProductsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkUpdateProductsByFilterResponse = z.infer<
	typeof BulkUpdateProductsByFilterResponseSchema
>;

const BulkUpdateInventoryItemsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	inventoryItem: z
		.looseObject({
			inStock: z
				.boolean()
				.optional()
				.describe(
					'Indicates that inventory is tracked by status rather than quantity',
				),
			quantity: z
				.number()
				.optional()
				.describe('Indicates that inventory is tracked by quantity'),
			variantId: z.string().optional().describe('Variant GUID'),
			locationId: z
				.string()
				.optional()
				.describe(
					"Stores location GUID. If not specified when creating an inventory item, the store's default location is used",
				),
			productId: z.string().optional().describe('Product GUID'),
			preorderInfo: z
				.looseObject({
					enabled: z
						.boolean()
						.optional()
						.describe('Whether preorder is enabled for this inventory item'),
					message: z
						.string()
						.optional()
						.describe(
							'Message displayed to customers when the item is out of stock and preorder is enabled',
						),
					limit: z
						.number()
						.optional()
						.describe(
							'Maximum number of items that can be preordered after stock reaches zero',
						),
				})
				.optional()
				.describe('Item preorder info'),
			extendedFields: z
				.looseObject({
					namespaces: z
						.looseObject({})
						.optional()
						.describe('Extended field data'),
				})
				.optional()
				.describe('Custom field data for the inventory item object'),
		})
		.describe('Inventory Item'),
	search: z
		.looseObject({
			mode: z
				.string()
				.optional()
				.describe(
					"Search mode. Defines the search logic for combining multiple terms in the 'expression'. One of: OR, AND",
				),
			expression: z.string().optional().describe('Search term or expression'),
			fields: z.array(z.string()).optional().describe('Fields to search in'),
			fuzzy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enable the search function to use an algorithm to automatically find results that are close to the search expression, such as typos and dec',
				),
		})
		.optional(),
});
export type BulkUpdateInventoryItemsByFilterInput = z.infer<
	typeof BulkUpdateInventoryItemsByFilterInputSchema
>;
const BulkUpdateInventoryItemsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkUpdateInventoryItemsByFilterResponse = z.infer<
	typeof BulkUpdateInventoryItemsByFilterResponseSchema
>;

const BulkUpdateCustomizationsInputSchema = z.looseObject({
	...SiteScopeFields,
	customizations: z
		.array(
			z.looseObject({
				customization: z
					.looseObject({
						modifierSettings: z
							.looseObject({
								defaultMandatory: z
									.boolean()
									.optional()
									.describe(
										'Whether customer input is required for this modifier by default',
									),
							})
							.optional()
							.describe(
								"Modifier-specific settings. Only supported when 'customizationType' is 'MODIFIER'",
							),
						freeTextInput: z
							.looseObject({
								minCharCount: z
									.number()
									.optional()
									.describe('Minimum text character length'),
								maxCharCount: z
									.number()
									.optional()
									.describe('Maximum text character length'),
								title: z
									.string()
									.optional()
									.describe(
										'Title to display to customer for their free-text input',
									),
							})
							.optional()
							.describe('Free text input settings'),
						choicesSettings: z
							.looseObject({
								choices: z
									.array(z.looseObject({}))
									.optional()
									.describe('List of choices'),
							})
							.optional()
							.describe('Choices settings'),
						name: z
							.string()
							.describe(
								'Customization name for options (for example, \'"color"\', \'"size"\') and modifiers (for example, \'"greeting card"\')',
							),
						customizationType: z
							.string()
							.optional()
							.describe('Customization type. One of: PRODUCT_OPTION, MODIFIER'),
						customizationRenderType: z
							.string()
							.optional()
							.describe(
								'Customization render type. Defines how the customization will be displayed in the storefront. One of: FREE_TEXT, TEXT_CHOICES, SWATCH_CHOICES',
							),
					})
					.optional()
					.describe('Customization to update'),
			}),
		)
		.describe('List of customizations to update'),
	fields: z
		.array(z.string())
		.optional()
		.describe(
			"Fields to include in the response. Supported values: 'ASSIGNED_PRODUCTS_COUNT'. One of: ASSIGNED_PRODUCTS_COUNT, CHOICE_DISPLAY_IMAGE",
		),
	returnEntity: z
		.boolean()
		.optional()
		.describe(
			"Whether to return the full customization entities in the response. Default: 'false'",
		),
});
export type BulkUpdateCustomizationsInput = z.infer<
	typeof BulkUpdateCustomizationsInputSchema
>;
const BulkUpdateCustomizationsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				customization: z
					.looseObject({
						modifierSettings: WixJsonValueSchema.nullish(),
						freeTextInput: WixJsonValueSchema.nullish(),
						choicesSettings: WixJsonValueSchema.nullish(),
						id: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						key: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						customizationType: WixReplyTextSchema.nullish(),
						customizationRenderType: WixReplyTextSchema.nullish(),
						assignedProductsCount: WixReplyNumberSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkUpdateCustomizationsResponse = z.infer<
	typeof BulkUpdateCustomizationsResponseSchema
>;

const BulkCreateProductsWithInventoryInputSchema = z.looseObject({
	...SiteScopeFields,
	fields: z
		.array(z.string())
		.optional()
		.describe(
			'Fields to include in the response. One of: URL, CURRENCY, INFO_SECTION, MERCHANT_DATA, PLAIN_DESCRIPTION, INFO_SECTION_PLAIN_DESCRIPTION, SUBSCRIPTION_PRICES_INFO, BREADCRUMBS_INFO, WEIGHT_MEASUREMENT_UNIT_INFO, VARIANT_OPTION_CHOICE_NAMES and others',
		),
	products: z
		.array(
			z.looseObject({
				physicalProperties: z
					.looseObject({
						pricePerUnit: z
							.looseObject({
								quantity: z
									.number()
									.optional()
									.describe(
										"Quantity. For example, to define price per per 100 grams, set this field to '100'",
									),
								measurementUnit: z
									.string()
									.describe(
										'Measurement unit. For example, to define price per 100 grams, set this field to "G". One of: UNSPECIFIED, ML, CL, L, CBM, MG, G, KG, MM, CM, M, SQM, OZ, LB, FLOZ, PT, QT, GAL, IN, FT, YD, SQFT',
									),
							})
							.optional()
							.describe('Price per unit settings'),
						fulfillerId: z.string().optional().describe('Fulfiller GUID'),
						deliveryProfileId: z
							.string()
							.optional()
							.describe('GUID of the delivery profile the product uses'),
					})
					.optional()
					.describe(
						"Physical properties. Required when 'productType: PHYSICAL'",
					),
				name: z.string().describe('Product name. Translatable'),
				slug: z
					.string()
					.optional()
					.describe(
						'Product slug. If not provided, the slug is autogenerated based on the product name',
					),
				plainDescription: z
					.string()
					.optional()
					.describe('Product description in HTML'),
				visible: z
					.boolean()
					.optional()
					.describe(
						"Whether the product is visible to site visitors. Default: 'true'",
					),
				visibleInPos: z
					.boolean()
					.optional()
					.describe(
						"Whether the product is visible in POS (point of sale). Default: 'true'",
					),
				media: z
					.looseObject({
						itemsInfo: z
							.looseObject({
								items: z
									.array(z.looseObject({}))
									.optional()
									.describe('All media items associated with this product'),
							})
							.optional()
							.describe('All media items'),
					})
					.optional()
					.describe('Product media items'),
				seoData: z
					.looseObject({
						tags: z
							.array(
								z.looseObject({
									type: z.string().optional().describe('Legacy'),
									props: z.looseObject({}).optional().describe('Legacy'),
									meta: z.looseObject({}).optional().describe('Legacy'),
									children: z.string().optional().describe('Legacy'),
									custom: z
										.boolean()
										.optional()
										.describe('Whether the tag is a custom tag — i.e'),
									disabled: z
										.boolean()
										.optional()
										.describe(
											'Whether the tag is excluded from the rendered <head>',
										),
								}),
							)
							.optional()
							.describe(
								'The tags rendered into <head>, in no particular order',
							),
						settings: z
							.looseObject({
								preventAutoRedirect: z
									.boolean()
									.optional()
									.describe(
										"Whether to suppress the automatic redirect from this page's previous URL to its current one after a slug change",
									),
								keywords: z
									.array(z.looseObject({}))
									.optional()
									.describe(
										'Keyword terms the user is targeting for this page',
									),
							})
							.optional()
							.describe('Page-level SEO settings that are not themselves tags'),
					})
					.optional()
					.describe('Product SEO data'),
				taxGroupId: z
					.string()
					.optional()
					.describe(
						'Tax group GUID. Used to apply specific tax rates to products',
					),
				options: z
					.array(
						z.looseObject({
							choicesSettings: z
								.looseObject({
									choices: z
										.array(z.looseObject({}))
										.optional()
										.describe('List of available choices for the option'),
								})
								.optional()
								.describe('Choices settings'),
							id: z
								.string()
								.optional()
								.describe(
									"GUID of a customization with 'customizationType: PRODUCT_OPTION'",
								),
							name: z.string().optional().describe('Option name'),
							optionRenderType: z
								.string()
								.optional()
								.describe(
									'Option render type. One of: TEXT_CHOICES, SWATCH_CHOICES',
								),
						}),
					)
					.optional()
					.describe('Product options, such as "Size" or "Color"'),
				modifiers: z
					.array(
						z.looseObject({
							freeTextSettings: z
								.looseObject({
									minCharCount: z
										.number()
										.optional()
										.describe('Minimum number of characters'),
									maxCharCount: z
										.number()
										.optional()
										.describe('Maximum number of characters'),
									defaultAddedPrice: z
										.string()
										.optional()
										.describe(
											"Default amount to be added to the product's price",
										),
									title: z
										.string()
										.optional()
										.describe('Title of the text to be input by the customer'),
								})
								.optional()
								.describe('Free text modifier settings'),
							choicesSettings: z
								.looseObject({
									choices: z
										.array(z.looseObject({}))
										.optional()
										.describe('List of modifier choices'),
								})
								.optional()
								.describe('Choice settings'),
							id: z
								.string()
								.optional()
								.describe(
									"GUID of a customization with 'customizationType: MODIFIER'",
								),
							name: z.string().optional().describe('Modifier title'),
							modifierRenderType: z
								.string()
								.optional()
								.describe(
									'Modifier render type. One of: FREE_TEXT, TEXT_CHOICES, SWATCH_CHOICES',
								),
							mandatory: z
								.boolean()
								.optional()
								.describe(
									'Whether customer input is required for this modifier',
								),
						}),
					)
					.optional()
					.describe('Product modifiers'),
				brand: z
					.looseObject({
						id: z.string().optional().describe('Brand GUID'),
						name: z.string().optional().describe('Brand name'),
					})
					.optional()
					.describe('Product brand'),
				infoSections: z
					.array(
						z.looseObject({
							id: z.string().optional().describe('Info section GUID'),
							uniqueName: z
								.string()
								.optional()
								.describe('Info section unique name'),
							plainDescription: z
								.string()
								.optional()
								.describe('Info section description in HTML'),
						}),
					)
					.optional()
					.describe('Product info section'),
				ribbon: z
					.looseObject({
						id: z.string().optional().describe('Ribbon GUID'),
						name: z.string().optional().describe('Ribbon name'),
					})
					.optional()
					.describe('Primary product ribbon displayed on the product'),
				additionalRibbons: z
					.array(WixJsonValueSchema)
					.optional()
					.describe(
						"Additional ribbons displayed on the product, beyond the primary 'ribbon'",
					),
				mainCategoryId: z
					.string()
					.optional()
					.describe(
						"The GUID of the product's primary direct category, which defines the product's breadcrumbs path",
					),
				productType: z
					.string()
					.describe(
						"Product type: 'PHYSICAL' for tangible goods that require shipping, 'DIGITAL' for downloadable content, or 'FIXED_BUNDLE' for a bundle whose products t. One of: PHYSICAL, DIGITAL",
					),
				variantsInfo: z
					.looseObject({
						variants: z
							.array(
								z.looseObject({
									physicalProperties: z
										.looseObject({})
										.optional()
										.describe(
											"Physical properties. Must be passed when 'productType: PHYSICAL'",
										),
									digitalProperties: z
										.looseObject({})
										.optional()
										.describe('Digital properties'),
									id: z.string().optional().describe('Variant GUID'),
									visible: z
										.boolean()
										.optional()
										.describe(
											"Whether the variant is visible to site visitors. Default: 'true'",
										),
									sku: z
										.string()
										.optional()
										.describe('Variant SKU (stock keeping unit)'),
									barcode: z.string().optional().describe('Variant barcode'),
									price: z.looseObject({}).optional().describe('Variant price'),
									revenueDetails: z
										.looseObject({})
										.optional()
										.describe('Variant revenue details'),
									inventoryItem: z
										.looseObject({})
										.optional()
										.describe(
											'Inventory item of the variant on the default location',
										),
									choices: z
										.array(z.looseObject({}))
										.optional()
										.describe('List of choices'),
								}),
							)
							.optional()
							.describe('List of related variants'),
					})
					.describe('Product variants'),
				subscriptionDetails: z
					.looseObject({
						subscriptions: z
							.array(
								z.looseObject({
									autoRenewal: z
										.boolean()
										.optional()
										.describe(
											'Whether subscription is renewed automatically at the end of each period',
										),
									billingCycles: z
										.number()
										.optional()
										.describe(
											'Number of billing cycles before subscription ends',
										),
									id: z.string().optional().describe('Subscription GUID'),
									title: z.string().optional().describe('Subscription title'),
									description: z
										.string()
										.optional()
										.describe('Subscription description'),
									visible: z
										.boolean()
										.optional()
										.describe(
											"Whether the subscription is visible to site visitors. Default: 'true'",
										),
									frequency: z
										.string()
										.optional()
										.describe(
											'Frequency of recurring payment. One of: UNDEFINED, DAY, WEEK, MONTH, YEAR',
										),
									interval: z
										.number()
										.optional()
										.describe('Interval of recurring payment'),
									discount: z
										.looseObject({})
										.optional()
										.describe(
											"Discount info (optional). For example, a $20 discount would be 'amount: 20', 'type: AMOUNT'",
										),
								}),
							)
							.describe('Subscriptions'),
						allowOneTimePurchases: z
							.boolean()
							.optional()
							.describe(
								"Whether to allow one-time purchases in addition to subscription-based purchases. Default: 'false'",
							),
					})
					.optional()
					.describe('Product subscriptions'),
				purchaseEligibility: z
					.looseObject({
						userCriteria: z
							.string()
							.optional()
							.describe(
								'Criteria a buyer must meet to purchase the product. One of: MEMBERS_ONLY',
							),
					})
					.optional()
					.describe('Purchase eligibility settings for the product'),
				extendedFields: z
					.looseObject({
						namespaces: z
							.looseObject({})
							.optional()
							.describe('Extended field data'),
					})
					.optional()
					.describe('Custom extended fields for the product object'),
				tags: z
					.looseObject({
						privateTags: z
							.looseObject({
								tagIds: z
									.array(z.string())
									.optional()
									.describe('List of tag GUIDs'),
							})
							.optional()
							.describe(
								'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
							),
						publicTags: WixJsonValueSchema.optional().describe(
							'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
						),
					})
					.optional()
					.describe('Tags'),
			}),
		)
		.describe('List of products to create with inventory'),
	returnEntity: z
		.boolean()
		.optional()
		.describe(
			"Whether to return the full product entities in the response. Default: 'false'",
		),
});
export type BulkCreateProductsWithInventoryInput = z.infer<
	typeof BulkCreateProductsWithInventoryInputSchema
>;
const BulkCreateProductsWithInventoryResponseSchema = z.looseObject({
	productResults: z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						itemMetadata: WixJsonValueSchema.nullish(),
						item: WixJsonValueSchema.nullish(),
					}),
				)
				.nullish(),
			bulkActionMetadata: z
				.looseObject({
					totalSuccesses: WixReplyNumberSchema.nullish(),
					totalFailures: WixReplyNumberSchema.nullish(),
					undetailedFailures: WixReplyNumberSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	inventoryResults: z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						itemMetadata: WixJsonValueSchema.nullish(),
						item: WixJsonValueSchema.nullish(),
					}),
				)
				.nullish(),
			bulkActionMetadata: WixJsonValueSchema.nullish(),
			error: WixJsonValueSchema.nullish(),
		})
		.nullish(),
});
export type BulkCreateProductsWithInventoryResponse = z.infer<
	typeof BulkCreateProductsWithInventoryResponseSchema
>;

const BulkRemoveInfoSectionsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	infoSectionIds: z
		.array(z.string())
		.describe('IDs of info sections to remove'),
	search: z
		.looseObject({
			mode: z
				.string()
				.optional()
				.describe(
					"Defines how separate search terms in 'expression' are combined. One of: OR, AND",
				),
			expression: z.string().optional().describe('Search term or expression'),
			fields: z.array(z.string()).optional().describe('Fields to search in'),
			fuzzy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enable the search function to use an algorithm to automatically find results that are close to the search expression, such as typos and dec',
				),
		})
		.optional(),
});
export type BulkRemoveInfoSectionsByFilterInput = z.infer<
	typeof BulkRemoveInfoSectionsByFilterInputSchema
>;
const BulkRemoveInfoSectionsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkRemoveInfoSectionsByFilterResponse = z.infer<
	typeof BulkRemoveInfoSectionsByFilterResponseSchema
>;

const DeleteCustomizationInputSchema = z.looseObject({
	...SiteScopeFields,
	customizationId: z.string(),
});
export type DeleteCustomizationInput = z.infer<
	typeof DeleteCustomizationInputSchema
>;
const DeleteCustomizationResponseSchema = z.looseObject({});
export type DeleteCustomizationResponse = z.infer<
	typeof DeleteCustomizationResponseSchema
>;

const DeleteInfoSectionInputSchema = z.looseObject({
	...SiteScopeFields,
	infoSectionId: z.string(),
});
export type DeleteInfoSectionInput = z.infer<
	typeof DeleteInfoSectionInputSchema
>;
const DeleteInfoSectionResponseSchema = z.looseObject({});
export type DeleteInfoSectionResponse = z.infer<
	typeof DeleteInfoSectionResponseSchema
>;

const DeleteProductOptionsInputSchema = z.looseObject({
	...SiteScopeFields,
	id: z.string(),
});
export type DeleteProductOptionsInput = z.infer<
	typeof DeleteProductOptionsInputSchema
>;
const DeleteProductOptionsResponseSchema = z.looseObject({});
export type DeleteProductOptionsResponse = z.infer<
	typeof DeleteProductOptionsResponseSchema
>;

const SetCustomizationChoicesInputSchema = z.looseObject({
	...SiteScopeFields,
	customizationId: z.string(),
	choices: z
		.array(
			z.looseObject({
				colorCode: z
					.string()
					.optional()
					.describe('Color code in HEX format, as described by MDN'),
				choiceType: z
					.string()
					.optional()
					.describe('Choice type. One of: CHOICE_TEXT, ONE_COLOR'),
				name: z.string().optional().describe('Choice name'),
				displayImage: z
					.looseObject({
						id: z.string().optional().describe('WixMedia image GUID'),
						url: z.string().optional().describe('Image URL'),
						altText: z.string().optional().describe('Image alt text'),
					})
					.optional()
					.describe(
						"Optional image displayed alongside a 'ONE_COLOR' choice in the storefront",
					),
				primaryChoiceIds: z
					.array(z.string())
					.optional()
					.describe('IDs of the primary choices this choice is grouped under'),
			}),
		)
		.describe('Choices to set'),
	fields: z
		.array(z.string())
		.optional()
		.describe(
			"Fields to include in the response. Supported values: 'ASSIGNED_PRODUCTS_COUNT'. One of: ASSIGNED_PRODUCTS_COUNT, CHOICE_DISPLAY_IMAGE",
		),
});
export type SetCustomizationChoicesInput = z.infer<
	typeof SetCustomizationChoicesInputSchema
>;
const SetCustomizationChoicesResponseSchema = z.looseObject({
	customization: z
		.looseObject({
			modifierSettings: z
				.looseObject({ defaultMandatory: z.boolean().nullish() })
				.nullish(),
			freeTextInput: z
				.looseObject({
					minCharCount: WixReplyNumberSchema.nullish(),
					maxCharCount: WixReplyNumberSchema.nullish(),
					title: WixReplyTextSchema.nullish(),
					key: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			choicesSettings: z
				.looseObject({ choices: z.array(WixJsonValueSchema).nullish() })
				.nullish(),
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			key: WixReplyTextSchema.nullish(),
			name: WixReplyTextSchema.nullish(),
			customizationType: WixReplyTextSchema.nullish(),
			customizationRenderType: WixReplyTextSchema.nullish(),
			assignedProductsCount: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type SetCustomizationChoicesResponse = z.infer<
	typeof SetCustomizationChoicesResponseSchema
>;

const UpdateInventoryVariantsInputSchema = z.looseObject({
	...SiteScopeFields,
	inventoryItems: z
		.array(
			z.looseObject({
				inventoryItem: z
					.looseObject({
						inStock: z
							.boolean()
							.optional()
							.describe(
								'Indicates that inventory is tracked by status rather than quantity',
							),
						quantity: z
							.number()
							.optional()
							.describe('Indicates that inventory is tracked by quantity'),
						variantId: z.string().optional().describe('Variant GUID'),
						locationId: z
							.string()
							.optional()
							.describe(
								"Stores location GUID. If not specified when creating an inventory item, the store's default location is used",
							),
						productId: z.string().optional().describe('Product GUID'),
						preorderInfo: z
							.looseObject({
								enabled: z
									.boolean()
									.optional()
									.describe(
										'Whether preorder is enabled for this inventory item',
									),
								message: z
									.string()
									.optional()
									.describe(
										'Message displayed to customers when the item is out of stock and preorder is enabled',
									),
								limit: z
									.number()
									.optional()
									.describe(
										'Maximum number of items that can be preordered after stock reaches zero',
									),
							})
							.optional()
							.describe('Item preorder info'),
						extendedFields: z
							.looseObject({
								namespaces: z
									.looseObject({})
									.optional()
									.describe('Extended field data'),
							})
							.optional()
							.describe('Custom field data for the inventory item object'),
					})
					.optional()
					.describe('Inventory item to update'),
			}),
		)
		.describe('Inventory items to update'),
	reason: z
		.string()
		.optional()
		.describe(
			'The reason for the inventory change. One of: ORDER, MANUAL, REVERT_INVENTORY_CHANGE',
		),
	returnEntity: z
		.boolean()
		.optional()
		.describe(
			"Whether to return the full inventory item entities in the response. Default: 'false'",
		),
});
export type UpdateInventoryVariantsInput = z.infer<
	typeof UpdateInventoryVariantsInputSchema
>;
const UpdateInventoryVariantsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						inStock: z.boolean().nullish(),
						quantity: WixReplyNumberSchema.nullish(),
						id: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						variantId: WixReplyTextSchema.nullish(),
						locationId: WixReplyTextSchema.nullish(),
						productId: WixReplyTextSchema.nullish(),
						trackQuantity: z.boolean().nullish(),
						availabilityStatus: WixReplyTextSchema.nullish(),
						preorderInfo: WixJsonValueSchema.nullish(),
						product: WixJsonValueSchema.nullish(),
						extendedFields: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type UpdateInventoryVariantsResponse = z.infer<
	typeof UpdateInventoryVariantsResponseSchema
>;

const GetCollectionBySlugInputSchema = z.looseObject({
	...SiteScopeFields,
	slug: z.string(),
});
export type GetCollectionBySlugInput = z.infer<
	typeof GetCollectionBySlugInputSchema
>;
const GetCollectionBySlugResponseSchema = z.looseObject({
	collection: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			name: WixReplyTextSchema.nullish(),
			media: z
				.looseObject({
					mainMedia: WixJsonValueSchema.nullish(),
					items: z.array(WixJsonValueSchema).nullish(),
				})
				.nullish(),
			numberOfProducts: WixReplyNumberSchema.nullish(),
			description: WixReplyTextSchema.nullish(),
			slug: WixReplyTextSchema.nullish(),
			visible: z.boolean().nullish(),
		})
		.nullish(),
});
export type GetCollectionBySlugResponse = z.infer<
	typeof GetCollectionBySlugResponseSchema
>;

const ListCurrenciesInputSchema = z.looseObject({ ...SiteScopeFields });
export type ListCurrenciesInput = z.infer<typeof ListCurrenciesInputSchema>;
const ListCurrenciesResponseSchema = z.looseObject({
	currencies: z
		.array(
			z.looseObject({
				code: WixReplyTextSchema.nullish(),
				symbol: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
});
export type ListCurrenciesResponse = z.infer<
	typeof ListCurrenciesResponseSchema
>;

const QueryCouponsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryCouponsInput = z.infer<typeof QueryCouponsInputSchema>;
const QueryCouponsResponseSchema = z.looseObject({
	coupons: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				specification: z
					.looseObject({
						scope: WixJsonValueSchema.nullish(),
						minimumSubtotal: WixReplyNumberSchema.nullish(),
						moneyOffAmount: WixReplyNumberSchema.nullish(),
						percentOffRate: WixReplyNumberSchema.nullish(),
						freeShipping: z.boolean().nullish(),
						fixedPriceAmount: WixReplyNumberSchema.nullish(),
						buyXGetY: WixJsonValueSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						code: WixReplyTextSchema.nullish(),
						startTime: WixReplyTextSchema.nullish(),
						expirationTime: WixReplyTextSchema.nullish(),
						usageLimit: WixReplyNumberSchema.nullish(),
						limitPerCustomer: WixReplyNumberSchema.nullish(),
						limitedToOneItem: z.boolean().nullish(),
						appliesToSubscriptions: z.boolean().nullish(),
						discountedCycleCount: WixReplyNumberSchema.nullish(),
						active: z.boolean().nullish(),
						type: WixReplyTextSchema.nullish(),
						tags: z.array(WixReplyTextSchema).nullish(),
					})
					.nullish(),
				dateCreated: WixReplyTextSchema.nullish(),
				expired: z.boolean().nullish(),
				numberOfUsages: WixReplyNumberSchema.nullish(),
				displayData: z
					.looseObject({
						name: WixReplyTextSchema.nullish(),
						mediaItem: WixJsonValueSchema.nullish(),
						formattedPrice: WixReplyTextSchema.nullish(),
					})
					.nullish(),
				appId: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
	totalResults: WixReplyNumberSchema.nullish(),
});
export type QueryCouponsResponse = z.infer<typeof QueryCouponsResponseSchema>;

const DeleteBackInStockNotificationInputSchema = z.looseObject({
	...SiteScopeFields,
	id: z.string(),
});
export type DeleteBackInStockNotificationInput = z.infer<
	typeof DeleteBackInStockNotificationInputSchema
>;
const DeleteBackInStockNotificationResponseSchema = z.looseObject({});
export type DeleteBackInStockNotificationResponse = z.infer<
	typeof DeleteBackInStockNotificationResponseSchema
>;

// ── orders ─────────────────────────────────────────────────────────────────

const QueryEcomOrdersInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryEcomOrdersInput = z.infer<typeof QueryEcomOrdersInputSchema>;
const QueryEcomOrdersResponseSchema = queryResponse(
	'orders',
	WixOrderItemSchema,
);
export type QueryEcomOrdersResponse = z.infer<
	typeof QueryEcomOrdersResponseSchema
>;

const BulkUpdateOrdersInputSchema = z.looseObject({
	...SiteScopeFields,
	// Update contract (`WixOrderUpdate`), not the read contract: the route
	// documents field removal via `null`, which read schemas reject.
	orders: z
		.array(z.looseObject({ order: WixOrderUpdateItemSchema }))
		.min(1)
		.max(100),
});
export type BulkUpdateOrdersInput = z.infer<typeof BulkUpdateOrdersInputSchema>;
const BulkUpdateOrdersResponseSchema = z.looseObject({
	results: z.array(WixItemSchema).optional(),
	bulkActionMetadata: BulkActionMetadataSchema.optional(),
});
export type BulkUpdateOrdersResponse = z.infer<
	typeof BulkUpdateOrdersResponseSchema
>;

const BulkUpdateOrderTagsInputSchema = z.looseObject({
	...SiteScopeFields,
	assignTags: z
		.looseObject({
			privateTags: z
				.looseObject({
					tagIds: z.array(z.string()).optional().describe('List of tag GUIDs'),
				})
				.optional()
				.describe(
					'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
				),
			tags: WixJsonValueSchema.optional().describe(
				'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
			),
		})
		.optional()
		.describe('Common object for tags'),
	orderIds: z.array(z.string()).describe('IDs of orders to update tags for'),
	unassignTags: z
		.looseObject({
			privateTags: WixJsonValueSchema.optional().describe(
				'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
			),
			tags: WixJsonValueSchema.optional().describe(
				'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
			),
		})
		.optional()
		.describe('Common object for tags'),
});
export type BulkUpdateOrderTagsInput = z.infer<
	typeof BulkUpdateOrderTagsInputSchema
>;
const BulkUpdateOrderTagsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkUpdateOrderTagsResponse = z.infer<
	typeof BulkUpdateOrderTagsResponseSchema
>;

const RemoveTipFromOrderInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: z
		.string()
		.optional()
		.describe('GUID of the order from which to remove the tip'),
});
export type RemoveTipFromOrderInput = z.infer<
	typeof RemoveTipFromOrderInputSchema
>;
const RemoveTipFromOrderResponseSchema = z.looseObject({
	orderInfo: z
		.looseObject({
			orderId: WixReplyTextSchema.nullish(),
			additionalFeeId: WixReplyTextSchema.nullish(),
			additionalFeePrice: z
				.looseObject({
					amount: WixReplyTextSchema.nullish(),
					formattedAmount: WixReplyTextSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type RemoveTipFromOrderResponse = z.infer<
	typeof RemoveTipFromOrderResponseSchema
>;

const BulkDeleteAbandonedCheckoutsInputSchema = z.looseObject({
	...SiteScopeFields,
	abandonedCheckoutIds: z
		.array(z.string())
		.describe('Abandoned checkout GUIDs to be deleted'),
});
export type BulkDeleteAbandonedCheckoutsInput = z.infer<
	typeof BulkDeleteAbandonedCheckoutsInputSchema
>;
const BulkDeleteAbandonedCheckoutsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteAbandonedCheckoutsResponse = z.infer<
	typeof BulkDeleteAbandonedCheckoutsResponseSchema
>;

const ListInvoicesByOrderIdsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderIds: z.array(z.string()).min(1),
});
export type ListInvoicesByOrderIdsInput = z.infer<
	typeof ListInvoicesByOrderIdsInputSchema
>;
const ListInvoicesByOrderIdsResponseSchema = z.looseObject({
	invoicesForOrder: z.array(WixItemSchema).optional(),
});
export type ListInvoicesByOrderIdsResponse = z.infer<
	typeof ListInvoicesByOrderIdsResponseSchema
>;

// A shipment as Wix sends it back. Wix leaves out what was not given.
const FulfillmentReplySchema = z.looseObject({
	id: WixReplyTextSchema.nullish(),
	createdDate: WixReplyTextSchema.nullish(),
	status: WixReplyTextSchema.nullish(),
	completed: z.boolean().nullish(),
	lineItems: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				quantity: WixReplyNumberSchema.nullish(),
			}),
		)
		.nullish(),
	trackingInfo: z
		.looseObject({
			trackingNumber: WixReplyTextSchema.nullish(),
			shippingProvider: WixReplyTextSchema.nullish(),
			trackingLink: WixReplyTextSchema.nullish(),
		})
		.nullish(),
});
const OrderWithFulfillmentsSchema = z.looseObject({
	orderId: WixReplyTextSchema.nullish(),
	fulfillments: z.array(FulfillmentReplySchema).nullish(),
});
const FulfillmentOrderIdSchema = z
	.string()
	.min(1)
	.describe("The order's ID from orders.query, not its number");
const ShippingProviderSchema = z
	.string()
	.min(1)
	.max(100)
	.describe(
		'fedex, ups, usps, dhl, canadaPost or hermes, and Wix makes the tracking link. For any other carrier, write its name and set trackingLink',
	);
const TrackingNumberSchema = z.string().min(1).max(100);
const TrackingLinkSchema = z
	.url()
	.max(2048)
	.optional()
	.describe('Page where the buyer can follow the parcel');
const FulfillmentStateFields = {
	status: z
		.enum(['Pending', 'Accepted', 'Ready', 'In_Delivery', 'Fulfilled'])
		.optional()
		.describe('How far the shipment is'),
	completed: z
		.boolean()
		.optional()
		.describe(
			"false keeps these items out of the order's fulfillmentStatus. Left out, they count as fulfilled",
		),
} as const;
const FulfillmentQuantitySchema = z.number().int().min(1).max(100000);

const NewFulfillmentSchema = z.looseObject({
	lineItems: z
		.array(
			z.looseObject({
				id: z.string().describe("The ID of one of the order's lineItems"),
				quantity: FulfillmentQuantitySchema.optional().describe(
					'How many ship now. Left out, all that have not shipped yet',
				),
			}),
		)
		.min(1)
		.max(300)
		.describe('The items in this shipment'),
	trackingInfo: z
		.looseObject({
			trackingNumber: TrackingNumberSchema,
			shippingProvider: ShippingProviderSchema,
			trackingLink: TrackingLinkSchema,
		})
		.optional(),
	...FulfillmentStateFields,
});
const CreateOrderFulfillmentInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	fulfillment: NewFulfillmentSchema,
});
export type CreateOrderFulfillmentInput = z.infer<
	typeof CreateOrderFulfillmentInputSchema
>;
const CreateOrderFulfillmentResponseSchema = z.looseObject({
	fulfillmentId: WixReplyTextSchema.nullish(),
	orderWithFulfillments: OrderWithFulfillmentsSchema.nullish(),
});
export type CreateOrderFulfillmentResponse = z.infer<
	typeof CreateOrderFulfillmentResponseSchema
>;

const UpdateOrderFulfillmentInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	fulfillment: z.looseObject({
		id: z.string().min(1).describe('The shipment to change'),
		lineItems: z
			.array(
				z.looseObject({
					id: z.string(),
					quantity: FulfillmentQuantitySchema,
				}),
			)
			.min(1)
			.max(300)
			.optional()
			.describe('Cannot be changed once the shipment is completed'),
		trackingInfo: z
			.looseObject({
				trackingNumber: TrackingNumberSchema.optional(),
				shippingProvider: ShippingProviderSchema.optional(),
				trackingLink: TrackingLinkSchema,
			})
			.optional(),
		...FulfillmentStateFields,
	}),
});
export type UpdateOrderFulfillmentInput = z.infer<
	typeof UpdateOrderFulfillmentInputSchema
>;
const UpdateOrderFulfillmentResponseSchema = z.looseObject({
	orderWithFulfillments: OrderWithFulfillmentsSchema.nullish(),
});
export type UpdateOrderFulfillmentResponse = z.infer<
	typeof UpdateOrderFulfillmentResponseSchema
>;

const ListOrderFulfillmentsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
});
export type ListOrderFulfillmentsInput = z.infer<
	typeof ListOrderFulfillmentsInputSchema
>;
const ListOrderFulfillmentsResponseSchema = z.looseObject({
	orderWithFulfillments: OrderWithFulfillmentsSchema.nullish(),
});
export type ListOrderFulfillmentsResponse = z.infer<
	typeof ListOrderFulfillmentsResponseSchema
>;

const WixAmountSchema = z.looseObject({
	amount: z
		.string()
		.regex(/^\d+(\.\d+)?$/)
		.describe("A number as text, in the order's currency: 23.00"),
});
const WixReplyAmountSchema = z.looseObject({
	amount: WixReplyTextSchema.nullish(),
	formattedAmount: WixReplyTextSchema.nullish(),
});
const OrderAddressSchema = z.looseObject({
	address: z
		.looseObject({
			country: z.string().optional().describe('Two letters: US'),
			subdivision: z.string().optional().describe('State or province: US-NY'),
			city: z.string().optional(),
			postalCode: z.string().optional(),
			addressLine: z.string().optional(),
			addressLine2: z.string().optional(),
		})
		.optional(),
	contactDetails: z
		.looseObject({
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			phone: z.string().optional(),
			company: z.string().optional(),
		})
		.optional(),
});
const PaymentStatusSchema = z.enum([
	'APPROVED',
	'PENDING',
	'PENDING_MERCHANT',
	'CANCELED',
	'DECLINED',
	'REFUNDED',
	'PARTIALLY_REFUNDED',
	'AUTHORIZED',
	'VOIDED',
]);
const RefundItemsSchema = z
	.looseObject({
		lineItems: z
			.array(
				z.looseObject({
					lineItemId: z
						.string()
						.describe("The ID of one of the order's lineItems"),
					quantity: z.number().int().min(1),
				}),
			)
			.optional(),
		shipping: z
			.looseObject({ amount: WixAmountSchema.optional() })
			.optional()
			.describe('Left without an amount, all of the shipping cost'),
		additionalFees: z
			.array(
				z.looseObject({
					additionalFeeId: z.string(),
					amount: WixAmountSchema.optional(),
				}),
			)
			.optional(),
	})
	.describe('What the refund is for');
const PaymentReplySchema = z.looseObject({
	id: WixReplyTextSchema.nullish(),
	amount: WixReplyAmountSchema.nullish(),
	status: WixReplyTextSchema.nullish(),
	createdDate: WixReplyTextSchema.nullish(),
	refundDisabled: z.boolean().nullish(),
});
// The parts of an order an agent looks for. Wix sends many more, and all of them are kept.
const OrderReplySchema = z.looseObject({
	id: WixReplyTextSchema.nullish(),
	number: WixReplyTextSchema.nullish(),
	status: WixReplyTextSchema.nullish(),
	paymentStatus: WixReplyTextSchema.nullish(),
	fulfillmentStatus: WixReplyTextSchema.nullish(),
	currency: WixReplyTextSchema.nullish(),
	createdDate: WixReplyTextSchema.nullish(),
	buyerInfo: WixJsonValueSchema.nullish(),
	lineItems: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				quantity: WixReplyNumberSchema.nullish(),
				productName: WixJsonValueSchema.nullish(),
				catalogReference: WixJsonValueSchema.nullish(),
				physicalProperties: WixJsonValueSchema.nullish(),
			}),
		)
		.nullish(),
	priceSummary: WixJsonValueSchema.nullish(),
	shippingInfo: WixJsonValueSchema.nullish(),
	recipientInfo: WixJsonValueSchema.nullish(),
});
const BulkResultSchema = z.looseObject({
	itemMetadata: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			originalIndex: WixReplyNumberSchema.nullish(),
			success: z.boolean().nullish(),
			error: WixJsonValueSchema.nullish(),
		})
		.nullish(),
});
const ProductPriceSchema = z.looseObject({
	actualPrice: WixAmountSchema.describe('What the buyer pays'),
	compareAtPrice: WixAmountSchema.optional().describe(
		'The crossed-out price before a discount',
	),
});
const ProductVariantSchema = z.looseObject({
	sku: z.string().optional(),
	barcode: z.string().optional(),
	visible: z.boolean().optional(),
	price: ProductPriceSchema.optional(),
	choices: z
		.array(
			z.looseObject({
				optionChoiceNames: z
					.looseObject({
						optionName: z.string(),
						choiceName: z.string(),
						renderType: z.enum(['TEXT_CHOICES', 'SWATCH_CHOICES']).optional(),
					})
					.optional(),
			}),
		)
		.optional()
		.describe('Which choice of each option this variant is'),
});
const ProductDetailFields = {
	visible: z
		.boolean()
		.optional()
		.describe('Whether the product shows in the store'),
	plainDescription: z.string().optional().describe('The description as HTML'),
	media: z
		.looseObject({
			itemsInfo: z
				.looseObject({
					items: z.array(
						z.looseObject({
							id: z.string().optional(),
							url: z.string().optional(),
						}),
					),
				})
				.optional(),
		})
		.optional()
		.describe('Images, each a Wix media ID or an address'),
	options: z
		.array(
			z.looseObject({
				name: z.string().optional(),
				optionRenderType: z.enum(['TEXT_CHOICES', 'SWATCH_CHOICES']).optional(),
				choicesSettings: z
					.looseObject({
						choices: z.array(
							z.looseObject({
								name: z.string().optional(),
								choiceType: z.enum(['CHOICE_TEXT', 'ONE_COLOR']).optional(),
								colorCode: z.string().optional(),
							}),
						),
					})
					.optional(),
			}),
		)
		.optional()
		.describe('What a buyer chooses, such as size'),
	brand: z
		.looseObject({ id: z.string().optional(), name: z.string().optional() })
		.optional(),
	ribbon: z
		.looseObject({ id: z.string().optional(), name: z.string().optional() })
		.optional(),
} as const;
const ProductFieldsSchema = z
	.array(z.string())
	.optional()
	.describe(
		'More to return, such as URL, CURRENCY, PLAIN_DESCRIPTION, MEDIA_ITEMS_INFO or VARIANT_OPTION_CHOICE_NAMES',
	);
const ProductReplySchema = z.looseObject({
	id: WixReplyTextSchema.nullish(),
	revision: WixReplyTextSchema.nullish(),
	name: WixReplyTextSchema.nullish(),
	slug: WixReplyTextSchema.nullish(),
	visible: z.boolean().nullish(),
	productType: WixReplyTextSchema.nullish(),
	variantsInfo: z
		.looseObject({
			variants: z
				.array(
					z.looseObject({
						id: WixReplyTextSchema.nullish(),
						sku: WixReplyTextSchema.nullish(),
						price: WixJsonValueSchema.nullish(),
						inventoryStatus: WixJsonValueSchema.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	options: z.array(WixJsonValueSchema).nullish(),
});
const InventoryChangeSchema = z.looseObject({
	id: z.string().min(1).describe('From queryInventory'),
	revision: z.string().describe('The current revision, from queryInventory'),
	quantity: z
		.number()
		.int()
		.optional()
		.describe('The number in stock, for an item that is counted'),
	inStock: z.boolean().optional().describe('For an item that is not counted'),
});
const InventoryReasonSchema = z
	.enum(['MANUAL', 'ORDER', 'REVERT_INVENTORY_CHANGE'])
	.optional();
const InventoryReplySchema = z.looseObject({
	id: WixReplyTextSchema.nullish(),
	revision: WixReplyTextSchema.nullish(),
	variantId: WixReplyTextSchema.nullish(),
	productId: WixReplyTextSchema.nullish(),
	quantity: WixReplyNumberSchema.nullish(),
	inStock: z.boolean().nullish(),
});

const GetOrderInputSchema = z.looseObject({
	...SiteScopeFields,
	id: FulfillmentOrderIdSchema,
});
export type GetOrderInput = z.infer<typeof GetOrderInputSchema>;
const GetOrderResponseSchema = z.looseObject({
	order: OrderReplySchema.nullish(),
});
export type GetOrderResponse = z.infer<typeof GetOrderResponseSchema>;

const UpdateOrderInputSchema = z.looseObject({
	...SiteScopeFields,
	order: z
		.looseObject({
			id: FulfillmentOrderIdSchema,
			buyerInfo: z.looseObject({ email: z.string().optional() }).optional(),
			billingInfo: OrderAddressSchema.extend({
				address: OrderAddressSchema.shape.address
					.nullable()
					.describe('null removes it'),
			}).optional(),
			recipientInfo: OrderAddressSchema.extend({
				address: OrderAddressSchema.shape.address
					.nullable()
					.describe('null removes it'),
			}).optional(),
			shippingInfo: z
				.looseObject({
					logistics: z
						.looseObject({ shippingDestination: OrderAddressSchema.optional() })
						.optional(),
				})
				.optional()
				.describe('shippingDestination is where the order is delivered'),
			archived: z
				.boolean()
				.optional()
				.describe('true hides the order from the main list in the dashboard'),
			seenByAHuman: z.boolean().optional(),
		})
		.describe('The ID and the fields to change'),
});
export type UpdateOrderInput = z.infer<typeof UpdateOrderInputSchema>;
const UpdateOrderResponseSchema = z.looseObject({
	order: OrderReplySchema.nullish(),
});
export type UpdateOrderResponse = z.infer<typeof UpdateOrderResponseSchema>;

const CancelOrderInputSchema = z.looseObject({
	...SiteScopeFields,
	id: FulfillmentOrderIdSchema,
	sendOrderCanceledEmail: z
		.boolean()
		.optional()
		.describe('Whether to email the buyer'),
	customMessage: z.string().optional().describe('A note for that email'),
	restockAllItems: z
		.boolean()
		.optional()
		.describe('Whether to put the items back in stock'),
});
export type CancelOrderInput = z.infer<typeof CancelOrderInputSchema>;
const CancelOrderResponseSchema = z.looseObject({
	order: OrderReplySchema.nullish(),
});
export type CancelOrderResponse = z.infer<typeof CancelOrderResponseSchema>;

const AddOrderActivitiesInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	orderActivities: z
		.array(
			z.looseObject({
				activityType: z
					.literal('MERCHANT_COMMENT')
					.describe('The only type Wix lets an app add'),
				merchantComment: z.looseObject({ message: z.string().min(1) }),
			}),
		)
		.min(1)
		.max(300),
});
export type AddOrderActivitiesInput = z.infer<
	typeof AddOrderActivitiesInputSchema
>;
const AddOrderActivitiesResponseSchema = z.looseObject({
	activityIds: z.array(z.string()).nullish(),
	order: OrderReplySchema.nullish(),
});
export type AddOrderActivitiesResponse = z.infer<
	typeof AddOrderActivitiesResponseSchema
>;

const DeleteOrderFulfillmentInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	fulfillmentId: z.string().min(1).describe('From listFulfillments'),
});
export type DeleteOrderFulfillmentInput = z.infer<
	typeof DeleteOrderFulfillmentInputSchema
>;
const DeleteOrderFulfillmentResponseSchema = z.looseObject({
	orderWithFulfillments: OrderWithFulfillmentsSchema.nullish(),
});
export type DeleteOrderFulfillmentResponse = z.infer<
	typeof DeleteOrderFulfillmentResponseSchema
>;

const BulkCreateOrderFulfillmentsInputSchema = z.looseObject({
	...SiteScopeFields,
	ordersWithFulfillments: z
		.array(
			z.looseObject({
				orderId: FulfillmentOrderIdSchema,
				fulfillments: z.array(NewFulfillmentSchema).min(1),
			}),
		)
		.min(1)
		.max(100)
		.describe('Each order once'),
});
export type BulkCreateOrderFulfillmentsInput = z.infer<
	typeof BulkCreateOrderFulfillmentsInputSchema
>;
const BulkCreateOrderFulfillmentsResponseSchema = z.looseObject({
	results: z.array(BulkResultSchema).nullish(),
	bulkActionMetadata: BulkActionMetadataSchema.nullish(),
});
export type BulkCreateOrderFulfillmentsResponse = z.infer<
	typeof BulkCreateOrderFulfillmentsResponseSchema
>;

const ListFulfillmentsByOrderIdsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderIds: z.array(z.string()).min(1),
});
export type ListFulfillmentsByOrderIdsInput = z.infer<
	typeof ListFulfillmentsByOrderIdsInputSchema
>;
const ListFulfillmentsByOrderIdsResponseSchema = z.looseObject({
	ordersWithFulfillments: z.array(OrderWithFulfillmentsSchema).nullish(),
});
export type ListFulfillmentsByOrderIdsResponse = z.infer<
	typeof ListFulfillmentsByOrderIdsResponseSchema
>;

const ListOrderTransactionsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
});
export type ListOrderTransactionsInput = z.infer<
	typeof ListOrderTransactionsInputSchema
>;
const ListOrderTransactionsResponseSchema = z.looseObject({
	orderTransactions: z
		.looseObject({
			orderId: WixReplyTextSchema.nullish(),
			payments: z.array(PaymentReplySchema).nullish(),
			refunds: z.array(WixItemSchema).nullish(),
		})
		.nullish(),
});
export type ListOrderTransactionsResponse = z.infer<
	typeof ListOrderTransactionsResponseSchema
>;

const ListTransactionsByOrderIdsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderIds: z.array(z.string()).min(1),
});
export type ListTransactionsByOrderIdsInput = z.infer<
	typeof ListTransactionsByOrderIdsInputSchema
>;
const ListTransactionsByOrderIdsResponseSchema = z.looseObject({
	orderTransactions: z
		.array(
			z.looseObject({
				orderId: WixReplyTextSchema.nullish(),
				payments: z.array(PaymentReplySchema).nullish(),
				refunds: z.array(WixItemSchema).nullish(),
			}),
		)
		.nullish(),
});
export type ListTransactionsByOrderIdsResponse = z.infer<
	typeof ListTransactionsByOrderIdsResponseSchema
>;

const AddOrderPaymentsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	payments: z
		.array(
			z.looseObject({
				amount: WixAmountSchema,
				status: PaymentStatusSchema.optional().describe(
					'APPROVED for money you already have',
				),
				createdDate: z
					.string()
					.optional()
					.describe('When it was paid, as an ISO date and time'),
				refundDisabled: z.boolean().optional(),
				regularPaymentDetails: z
					.looseObject({
						offlinePayment: z
							.boolean()
							.optional()
							.describe('true for cash, a check or a bank transfer'),
						providerTransactionId: z
							.string()
							.optional()
							.describe("The payment's ID where it was taken, such as Stripe"),
						paymentMethodName: z
							.looseObject({
								buyerLanguageName: z
									.string()
									.optional()
									.describe('Such as Cash or Bank transfer'),
							})
							.optional(),
					})
					.optional(),
			}),
		)
		.min(1)
		.max(50),
});
export type AddOrderPaymentsInput = z.infer<typeof AddOrderPaymentsInputSchema>;
const AddOrderPaymentsResponseSchema = z.looseObject({
	paymentsIds: z.array(z.string()).nullish(),
	orderTransactions: WixJsonValueSchema.nullish(),
});
export type AddOrderPaymentsResponse = z.infer<
	typeof AddOrderPaymentsResponseSchema
>;

const UpdateOrderPaymentStatusInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	paymentId: z.string().min(1).describe('From listTransactions'),
	status: PaymentStatusSchema,
});
export type UpdateOrderPaymentStatusInput = z.infer<
	typeof UpdateOrderPaymentStatusInputSchema
>;
const UpdateOrderPaymentStatusResponseSchema = z.looseObject({
	orderTransactions: WixJsonValueSchema.nullish(),
});
export type UpdateOrderPaymentStatusResponse = z.infer<
	typeof UpdateOrderPaymentStatusResponseSchema
>;

const GetOrderRefundabilityInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
});
export type GetOrderRefundabilityInput = z.infer<
	typeof GetOrderRefundabilityInputSchema
>;
const GetOrderRefundabilityResponseSchema = z.looseObject({
	payments: z
		.array(
			z.looseObject({
				payment: z
					.looseObject({
						paymentId: WixReplyTextSchema.nullish(),
						paymentMethod: WixReplyTextSchema.nullish(),
						monetary: z
							.looseObject({
								paid: WixReplyAmountSchema.nullish(),
								refunded: WixReplyAmountSchema.nullish(),
								maxRefund: WixReplyAmountSchema.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				refundable: z.boolean().nullish(),
				manuallyRefundable: WixJsonValueSchema.nullish(),
				nonRefundable: WixJsonValueSchema.nullish(),
			}),
		)
		.nullish(),
	lineItems: z.array(WixJsonValueSchema).nullish(),
});
export type GetOrderRefundabilityResponse = z.infer<
	typeof GetOrderRefundabilityResponseSchema
>;

const CalculateOrderRefundInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	refundItems: RefundItemsSchema,
});
export type CalculateOrderRefundInput = z.infer<
	typeof CalculateOrderRefundInputSchema
>;
const CalculateOrderRefundResponseSchema = z.looseObject({
	summary: z.looseObject({ total: WixReplyAmountSchema.nullish() }).nullish(),
	available: z.boolean().nullish(),
	notAvailable: WixJsonValueSchema.nullish(),
	calculatedRefundItems: WixJsonValueSchema.nullish(),
});
export type CalculateOrderRefundResponse = z.infer<
	typeof CalculateOrderRefundResponseSchema
>;

const RefundOrderPaymentsInputSchema = z.looseObject({
	...SiteScopeFields,
	orderId: FulfillmentOrderIdSchema,
	paymentRefunds: z
		.array(
			z.looseObject({
				paymentId: z
					.string()
					.min(1)
					.describe('From listTransactions or getRefundability'),
				amount: WixAmountSchema.optional().describe(
					'How much to refund. Only a gift card or a membership payment goes without',
				),
				externalRefund: z
					.boolean()
					.optional()
					.describe(
						'true only records a refund you already made elsewhere. No money moves',
					),
			}),
		)
		.min(1),
	refundItems: RefundItemsSchema.optional(),
	customerReason: z.string().optional(),
	sideEffects: z
		.looseObject({
			restock: z
				.looseObject({
					lineItems: z.array(
						z.looseObject({
							lineItemId: z.string(),
							quantity: z.number().int().min(1),
						}),
					),
				})
				.optional()
				.describe('Items to put back in stock'),
			notifications: z
				.looseObject({
					sendCustomerEmail: z.boolean().optional(),
					customMessage: z.string().optional(),
				})
				.optional()
				.describe('Whether to email the buyer about the refund'),
		})
		.optional(),
});
export type RefundOrderPaymentsInput = z.infer<
	typeof RefundOrderPaymentsInputSchema
>;
const RefundOrderPaymentsResponseSchema = z.looseObject({
	refund: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			transactions: z
				.array(
					z.looseObject({
						paymentId: WixReplyTextSchema.nullish(),
						amount: WixReplyAmountSchema.nullish(),
						refundStatus: WixReplyTextSchema.nullish(),
						externalRefund: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export type RefundOrderPaymentsResponse = z.infer<
	typeof RefundOrderPaymentsResponseSchema
>;

const GetStoreProductInputSchema = z.looseObject({
	...SiteScopeFields,
	productId: z.string().min(1),
	fields: ProductFieldsSchema,
});
export type GetStoreProductInput = z.infer<typeof GetStoreProductInputSchema>;
const GetStoreProductResponseSchema = z.looseObject({
	product: ProductReplySchema.nullish(),
});
export type GetStoreProductResponse = z.infer<
	typeof GetStoreProductResponseSchema
>;

const CreateStoreProductInputSchema = z.looseObject({
	...SiteScopeFields,
	product: z.looseObject({
		name: z.string().min(1),
		productType: z.enum(['PHYSICAL', 'DIGITAL']),
		physicalProperties: z
			.looseObject({})
			.optional()
			.describe('Wix wants this for a PHYSICAL product, {} is enough'),
		...ProductDetailFields,
		variantsInfo: z
			.looseObject({
				variants: z
					.array(ProductVariantSchema.extend({ price: ProductPriceSchema }))
					.min(1),
			})
			.describe('A product without options has one variant'),
	}),
	fields: ProductFieldsSchema,
});
export type CreateStoreProductInput = z.infer<
	typeof CreateStoreProductInputSchema
>;
const CreateStoreProductResponseSchema = z.looseObject({
	product: ProductReplySchema.nullish(),
});
export type CreateStoreProductResponse = z.infer<
	typeof CreateStoreProductResponseSchema
>;

const UpdateStoreProductInputSchema = z.looseObject({
	...SiteScopeFields,
	product: z.looseObject({
		id: z.string().min(1),
		revision: z.string().describe('The current revision, from getProduct'),
		name: z.string().min(1).optional(),
		...ProductDetailFields,
		variantsInfo: z
			.looseObject({
				variants: z
					.array(
						ProductVariantSchema.extend({
							id: z
								.string()
								.optional()
								.describe('Without it Wix makes a new variant'),
						}),
					)
					.min(1),
			})
			.optional()
			.describe(
				'All variants, not only the changed ones, together with options',
			),
	}),
	fields: ProductFieldsSchema,
});
export type UpdateStoreProductInput = z.infer<
	typeof UpdateStoreProductInputSchema
>;
const UpdateStoreProductResponseSchema = z.looseObject({
	product: ProductReplySchema.nullish(),
});
export type UpdateStoreProductResponse = z.infer<
	typeof UpdateStoreProductResponseSchema
>;

const DeleteStoreProductInputSchema = z.looseObject({
	...SiteScopeFields,
	productId: z.string().min(1),
});
export type DeleteStoreProductInput = z.infer<
	typeof DeleteStoreProductInputSchema
>;
const DeleteStoreProductResponseSchema = z.looseObject({});
export type DeleteStoreProductResponse = z.infer<
	typeof DeleteStoreProductResponseSchema
>;

const UpdateInventoryItemInputSchema = z.looseObject({
	...SiteScopeFields,
	inventoryItem: InventoryChangeSchema,
	reason: InventoryReasonSchema,
});
export type UpdateInventoryItemInput = z.infer<
	typeof UpdateInventoryItemInputSchema
>;
const UpdateInventoryItemResponseSchema = z.looseObject({
	inventoryItem: InventoryReplySchema.nullish(),
});
export type UpdateInventoryItemResponse = z.infer<
	typeof UpdateInventoryItemResponseSchema
>;

const BulkUpdateInventoryItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	inventoryItems: z
		.array(z.looseObject({ inventoryItem: InventoryChangeSchema }))
		.min(1)
		.max(1000),
	reason: InventoryReasonSchema,
	returnEntity: z.boolean().optional(),
});
export type BulkUpdateInventoryItemsInput = z.infer<
	typeof BulkUpdateInventoryItemsInputSchema
>;
const BulkUpdateInventoryItemsResponseSchema = z.looseObject({
	results: z.array(BulkResultSchema).nullish(),
	bulkActionMetadata: BulkActionMetadataSchema.nullish(),
});
export type BulkUpdateInventoryItemsResponse = z.infer<
	typeof BulkUpdateInventoryItemsResponseSchema
>;

const BulkIncrementInventoryItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	incrementData: z
		.array(
			z.looseObject({
				inventoryItemId: z.string().min(1),
				incrementBy: z.number().int().min(1),
			}),
		)
		.min(1),
	reason: InventoryReasonSchema,
	returnEntity: z.boolean().optional(),
});
export type BulkIncrementInventoryItemsInput = z.infer<
	typeof BulkIncrementInventoryItemsInputSchema
>;
const BulkIncrementInventoryItemsResponseSchema = z.looseObject({
	results: z.array(BulkResultSchema).nullish(),
	bulkActionMetadata: BulkActionMetadataSchema.nullish(),
});
export type BulkIncrementInventoryItemsResponse = z.infer<
	typeof BulkIncrementInventoryItemsResponseSchema
>;

const BulkDecrementInventoryItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	decrementData: z
		.array(
			z.looseObject({
				inventoryItemId: z.string().min(1),
				decrementBy: z.number().int().min(1),
			}),
		)
		.min(1),
	restrictInventory: z
		.boolean()
		.optional()
		.describe('true refuses to go below zero. false allows it'),
	reason: InventoryReasonSchema,
	returnEntity: z.boolean().optional(),
});
export type BulkDecrementInventoryItemsInput = z.infer<
	typeof BulkDecrementInventoryItemsInputSchema
>;
const BulkDecrementInventoryItemsResponseSchema = z.looseObject({
	results: z.array(BulkResultSchema).nullish(),
	bulkActionMetadata: BulkActionMetadataSchema.nullish(),
});
export type BulkDecrementInventoryItemsResponse = z.infer<
	typeof BulkDecrementInventoryItemsResponseSchema
>;

// ── bookings ───────────────────────────────────────────────────────────────

const QueryBookingsCategoriesInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryBookingsCategoriesInput = z.infer<
	typeof QueryBookingsCategoriesInputSchema
>;
const QueryBookingsCategoriesResponseSchema = z.looseObject({
	categories: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
				name: WixReplyTextSchema.nullish(),
				sortOrder: WixReplyNumberSchema.nullish(),
				extendedFields: z
					.looseObject({ namespaces: WixJsonValueSchema.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type QueryBookingsCategoriesResponse = z.infer<
	typeof QueryBookingsCategoriesResponseSchema
>;

const DeleteBookingsServiceInputSchema = z.looseObject({
	...SiteScopeFields,
	serviceId: z.string(),
	participantNotification: z
		.looseObject({
			notifyParticipants: z
				.boolean()
				.optional()
				.describe(
					"Whether to send a message about the changes to the customer. Default: 'false'",
				),
			message: z
				.string()
				.optional()
				.describe(
					'Custom message to send to the participants about the changes to the booking',
				),
		})
		.optional(),
	preserveFutureSessionsWithParticipants: z
		.boolean()
		.optional()
		.describe(
			"Whether to preserve future sessions with participants. Default: 'false'",
		),
});
export type DeleteBookingsServiceInput = z.infer<
	typeof DeleteBookingsServiceInputSchema
>;
const DeleteBookingsServiceResponseSchema = z.looseObject({});
export type DeleteBookingsServiceResponse = z.infer<
	typeof DeleteBookingsServiceResponseSchema
>;

const BulkDeleteBookingsServicesInputSchema = z.looseObject({
	...SiteScopeFields,
	ids: z.array(z.string()).describe('IDs of the services to delete'),
	participantNotification: z
		.looseObject({
			notifyParticipants: z
				.boolean()
				.optional()
				.describe(
					"Whether to send a message about the changes to the customer. Default: 'false'",
				),
			message: z
				.string()
				.optional()
				.describe(
					'Custom message to send to the participants about the changes to the booking',
				),
		})
		.optional(),
	preserveFutureSessionsWithParticipants: z
		.boolean()
		.optional()
		.describe(
			"Whether to preserve future sessions with participants. Default: 'false'",
		),
});
export type BulkDeleteBookingsServicesInput = z.infer<
	typeof BulkDeleteBookingsServicesInputSchema
>;
const BulkDeleteBookingsServicesResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						appId: WixReplyTextSchema.nullish(),
						createdByAppId: WixReplyTextSchema.nullish(),
						type: WixReplyTextSchema.nullish(),
						sortOrder: WixReplyNumberSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						description: WixReplyTextSchema.nullish(),
						tagLine: WixReplyTextSchema.nullish(),
						defaultCapacity: WixReplyNumberSchema.nullish(),
						media: WixJsonValueSchema.nullish(),
						hidden: z.boolean().nullish(),
						category: WixJsonValueSchema.nullish(),
						form: WixJsonValueSchema.nullish(),
						payment: WixJsonValueSchema.nullish(),
						onlineBooking: WixJsonValueSchema.nullish(),
						conferencing: WixJsonValueSchema.nullish(),
						locations: z.array(WixJsonValueSchema).nullish(),
						bookingPolicy: WixJsonValueSchema.nullish(),
						schedule: WixJsonValueSchema.nullish(),
						staffMemberIds: z.array(WixReplyTextSchema).nullish(),
						staffMemberDetails: WixJsonValueSchema.nullish(),
						serviceResources: z.array(WixJsonValueSchema).nullish(),
						supportedSlugs: z.array(WixJsonValueSchema).nullish(),
						mainSlug: WixJsonValueSchema.nullish(),
						urls: WixJsonValueSchema.nullish(),
						extendedFields: WixJsonValueSchema.nullish(),
						seoData: WixJsonValueSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						addOnGroups: z.array(WixJsonValueSchema).nullish(),
						addOnDetails: z.array(WixJsonValueSchema).nullish(),
						taxableAddress: WixJsonValueSchema.nullish(),
						primaryResourceType: WixReplyTextSchema.nullish(),
						multipleParticipants: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteBookingsServicesResponse = z.infer<
	typeof BulkDeleteBookingsServicesResponseSchema
>;

const BulkDeleteBookingsServicesByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	participantNotification: z
		.looseObject({
			notifyParticipants: z
				.boolean()
				.optional()
				.describe(
					"Whether to send a message about the changes to the customer. Default: 'false'",
				),
			message: z
				.string()
				.optional()
				.describe(
					'Custom message to send to the participants about the changes to the booking',
				),
		})
		.optional(),
	preserveFutureSessionsWithParticipants: z
		.boolean()
		.optional()
		.describe(
			"Whether to preserve future sessions with participants. Default: 'false'",
		),
});
export type BulkDeleteBookingsServicesByFilterInput = z.infer<
	typeof BulkDeleteBookingsServicesByFilterInputSchema
>;
const BulkDeleteBookingsServicesByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkDeleteBookingsServicesByFilterResponse = z.infer<
	typeof BulkDeleteBookingsServicesByFilterResponseSchema
>;

const DeleteBookingsAddOnGroupInputSchema = z.looseObject({
	...SiteScopeFields,
	addOnGroupId: z.string().describe('GUID of the add-on group to delete'),
	serviceId: z
		.string()
		.describe('GUID of the service from which to delete the add-on group'),
});
export type DeleteBookingsAddOnGroupInput = z.infer<
	typeof DeleteBookingsAddOnGroupInputSchema
>;
const DeleteBookingsAddOnGroupResponseSchema = z.looseObject({});
export type DeleteBookingsAddOnGroupResponse = z.infer<
	typeof DeleteBookingsAddOnGroupResponseSchema
>;

const QueryExtendedBookingsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryExtendedBookingsInput = z.infer<
	typeof QueryExtendedBookingsInputSchema
>;
const QueryExtendedBookingsResponseSchema = queryResponse(
	'extendedBookings',
	WixExtendedBookingItemSchema,
);
export type QueryExtendedBookingsResponse = z.infer<
	typeof QueryExtendedBookingsResponseSchema
>;

const CountExtendedBookingsInputSchema = z.looseObject({
	...SiteScopeFields,
	// Documented request body: `{ "filter": {...} }` at the top level —
	// this count endpoint does not use the `{ query: {...} }` envelope.
	filter: WixFilterSchema.optional(),
});
export type CountExtendedBookingsInput = z.infer<
	typeof CountExtendedBookingsInputSchema
>;
const CountExtendedBookingsResponseSchema = z.looseObject({
	count: z.number().optional(),
});
export type CountExtendedBookingsResponse = z.infer<
	typeof CountExtendedBookingsResponseSchema
>;

const UpdateStaffMemberTagsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	assignTags: z
		.looseObject({
			privateTags: z
				.looseObject({
					tagIds: z.array(z.string()).optional().describe('List of tag GUIDs'),
				})
				.optional()
				.describe(
					'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
				),
			tags: WixJsonValueSchema.optional().describe(
				'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
			),
		})
		.optional()
		.describe('Common object for tags'),
	filter: NonEmptyWixFilterSchema,
	unassignTags: z
		.looseObject({
			privateTags: WixJsonValueSchema.optional().describe(
				'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
			),
			tags: WixJsonValueSchema.optional().describe(
				'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
			),
		})
		.optional()
		.describe('Common object for tags'),
});
export type UpdateStaffMemberTagsByFilterInput = z.infer<
	typeof UpdateStaffMemberTagsByFilterInputSchema
>;
const UpdateStaffMemberTagsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type UpdateStaffMemberTagsByFilterResponse = z.infer<
	typeof UpdateStaffMemberTagsByFilterResponseSchema
>;

// ── members ────────────────────────────────────────────────────────────────

const GetMemberInputSchema = z.looseObject({
	...SiteScopeFields,
	fieldsets: z
		.array(z.string())
		.optional()
		.describe(
			'How much of the member to return. One of: PUBLIC, EXTENDED, FULL',
		),
	memberId: z.string(),
});
export type GetMemberInput = z.infer<typeof GetMemberInputSchema>;
const GetMemberResponseSchema = z.looseObject({
	id: z.string().optional(),
	contactId: z.string().optional(),
	status: z.string().optional(),
});
export type GetMemberResponse = z.infer<typeof GetMemberResponseSchema>;

const GetMemberPrivacySettingsInputSchema = z.looseObject({
	...SiteScopeFields,
});
export type GetMemberPrivacySettingsInput = z.infer<
	typeof GetMemberPrivacySettingsInputSchema
>;
const GetMemberPrivacySettingsResponseSchema = z.looseObject({
	memberPrivacySettings: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			publicMemberVisibility: WixReplyTextSchema.nullish(),
			publicMemberCandidates: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
		})
		.nullish(),
});
export type GetMemberPrivacySettingsResponse = z.infer<
	typeof GetMemberPrivacySettingsResponseSchema
>;

const GetMembersCustomFieldApplicationsInputSchema = z.looseObject({
	...SiteScopeFields,
	memberIds: z
		.array(z.string())
		.describe('IDs of members with custom field applications to retrieve'),
});
export type GetMembersCustomFieldApplicationsInput = z.infer<
	typeof GetMembersCustomFieldApplicationsInputSchema
>;
const GetMembersCustomFieldApplicationsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				memberId: WixReplyTextSchema.nullish(),
				applications: z
					.array(
						z.looseObject({
							customFieldKey: WixReplyTextSchema.nullish(),
							applies: z.boolean().nullish(),
							customField: WixJsonValueSchema.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export type GetMembersCustomFieldApplicationsResponse = z.infer<
	typeof GetMembersCustomFieldApplicationsResponseSchema
>;

const GetRolesCustomFieldApplicationsInputSchema = z.looseObject({
	...SiteScopeFields,
	roleIds: z
		.array(z.string())
		.describe('IDs of roles with custom field applications to retrieve'),
});
export type GetRolesCustomFieldApplicationsInput = z.infer<
	typeof GetRolesCustomFieldApplicationsInputSchema
>;
const GetRolesCustomFieldApplicationsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				roleId: WixReplyTextSchema.nullish(),
				applications: z
					.array(
						z.looseObject({
							customFieldKey: WixReplyTextSchema.nullish(),
							applies: z.boolean().nullish(),
							customField: WixJsonValueSchema.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export type GetRolesCustomFieldApplicationsResponse = z.infer<
	typeof GetRolesCustomFieldApplicationsResponseSchema
>;

const GetRolesInfoInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: z
		.looseObject({
			roleLevel: z
				.string()
				.optional()
				.describe(
					'Role level to return. Default: ALL. One of: ALL, SITE_LEVEL, ACCOUNT_LEVEL',
				),
			editorTypes: z
				.array(z.string())
				.optional()
				.describe(
					'Filter for editor-specific roles. Default: ALL. One of: UNINITIALIZED, EDITORX, BLOCKS, STUDIO',
				),
		})
		.optional(),
	locale: z
		.string()
		.optional()
		.describe(
			"Language of predefined roles names and descriptions to return, in ISO 639 format. Default: 'en'",
		),
});
export type GetRolesInfoInput = z.infer<typeof GetRolesInfoInputSchema>;
const GetRolesInfoResponseSchema = z.looseObject({
	predefinedRoles: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				title: WixReplyTextSchema.nullish(),
				description: WixReplyTextSchema.nullish(),
				restrictFromLevel: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
	customRoles: z.array(WixJsonValueSchema).nullish(),
});
export type GetRolesInfoResponse = z.infer<typeof GetRolesInfoResponseSchema>;

const ListMembersCustomFieldsInputSchema = z.looseObject({
	...SiteScopeFields,
	paging: PagingSchema.optional(),
	limit: z.number().int().min(0).optional(),
	offset: z.number().int().min(0).optional(),
});
export type ListMembersCustomFieldsInput = z.infer<
	typeof ListMembersCustomFieldsInputSchema
>;
const ListMembersCustomFieldsResponseSchema = z.looseObject({
	fields: z.array(WixCustomFieldItemSchema).optional(),
	// Deprecated alias: previous revisions validated `customFields`.
	// Real API sends `fields`. Kept optional for backward compat.
	customFields: z.array(WixItemSchema).optional(),
	pagingMetadata: PagingMetadataSchema.optional(),
});
export type ListMembersCustomFieldsResponse = z.infer<
	typeof ListMembersCustomFieldsResponseSchema
>;

const ListMemberFollowingInputSchema = z.looseObject({
	...SiteScopeFields,
	memberId: z.string(),
	paging: z
		.looseObject({
			limit: z
				.number()
				.optional()
				.describe('Number of items to return. See Sorting and Paging'),
			cursor: z
				.string()
				.optional()
				.describe('Cursor returned from last query response'),
		})
		.optional(),
});
export type ListMemberFollowingInput = z.infer<
	typeof ListMemberFollowingInputSchema
>;
const ListMemberFollowingResponseSchema = z.looseObject({
	memberIds: z.array(WixReplyTextSchema).nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type ListMemberFollowingResponse = z.infer<
	typeof ListMemberFollowingResponseSchema
>;

const ListMyMemberFollowersInputSchema = z.looseObject({
	...SiteScopeFields,
	paging: z
		.looseObject({
			limit: z
				.number()
				.optional()
				.describe('Number of items to return. See Sorting and Paging'),
			cursor: z
				.string()
				.optional()
				.describe('Cursor returned from last query response'),
		})
		.optional(),
});
export type ListMyMemberFollowersInput = z.infer<
	typeof ListMyMemberFollowersInputSchema
>;
const ListMyMemberFollowersResponseSchema = z.looseObject({
	memberIds: z.array(WixReplyTextSchema).nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type ListMyMemberFollowersResponse = z.infer<
	typeof ListMyMemberFollowersResponseSchema
>;

const RegisterMemberV2InputSchema = z.object({
	...SiteScopeFields,
	loginId: z.object({ email: z.string() }),
	password: z.string(),
	profile: z.looseObject({}).optional(),
});
export type RegisterMemberV2Input = z.infer<typeof RegisterMemberV2InputSchema>;
const RegisterMemberV2ResponseSchema = z.looseObject({
	sessionToken: z.string().optional(),
	member: z.looseObject({}).optional(),
});
export type RegisterMemberV2Response = z.infer<
	typeof RegisterMemberV2ResponseSchema
>;

const LogoutMemberInputSchema = z.looseObject({
	...SiteScopeFields,
	clientId: z
		.string()
		.optional()
		.describe(
			'Client identifier for the logout request. Identifies the application or client initiating the logout',
		),
	postLogoutRedirectUri: z
		.string()
		.optional()
		.describe(
			'URL to redirect to after logout. Optional redirect destination after the logout process completes',
		),
});
export type LogoutMemberInput = z.infer<typeof LogoutMemberInputSchema>;
const LogoutMemberResponseSchema = z.looseObject({
	body: WixReplyTextSchema.nullish(),
	statusCode: WixReplyNumberSchema.nullish(),
	headers: z
		.array(
			z.looseObject({
				key: WixReplyTextSchema.nullish(),
				value: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
});
export type LogoutMemberResponse = z.infer<typeof LogoutMemberResponseSchema>;

const SendMemberRecoveryEmailInputSchema = z.looseObject({
	...SiteScopeFields,
	email: z
		.string()
		.describe('Email address associated with the account to recover'),
	language: z
		.string()
		.optional()
		.describe(
			'2-letter language code in ISO 639-1 alpha-2 format of the email to be sent',
		),
	redirect: z
		.looseObject({
			url: z
				.string()
				.optional()
				.describe(
					'URL to redirect the member to after they reset their password or activate their account',
				),
			clientId: z
				.string()
				.optional()
				.describe(
					'Client GUID of the OAuth app your Headless project is using',
				),
		})
		.optional(),
});
export type SendMemberRecoveryEmailInput = z.infer<
	typeof SendMemberRecoveryEmailInputSchema
>;
const SendMemberRecoveryEmailResponseSchema = z.looseObject({});
export type SendMemberRecoveryEmailResponse = z.infer<
	typeof SendMemberRecoveryEmailResponseSchema
>;

// ── sites ──────────────────────────────────────────────────────────────────

const GetSitePropertiesInputSchema = z.looseObject({ ...SiteScopeFields });
export type GetSitePropertiesInput = z.infer<
	typeof GetSitePropertiesInputSchema
>;
const GetSitePropertiesResponseSchema = z.looseObject({
	siteId: z.string().optional(),
	businessProfile: z.looseObject({}).optional(),
	businessContact: z.looseObject({}).optional(),
	businessSchedule: z.looseObject({}).optional(),
});
export type GetSitePropertiesResponse = z.infer<
	typeof GetSitePropertiesResponseSchema
>;

const UpdateBusinessContactInputSchema = z.looseObject({
	...SiteScopeFields,
	businessContact: z.looseObject({}).optional(),
});
export type UpdateBusinessContactInput = z.infer<
	typeof UpdateBusinessContactInputSchema
>;
const UpdateBusinessContactResponseSchema = z.looseObject({
	businessContact: z.looseObject({}).optional(),
});
export type UpdateBusinessContactResponse = z.infer<
	typeof UpdateBusinessContactResponseSchema
>;

const UpdateBusinessProfileInputSchema = z.looseObject({
	...SiteScopeFields,
	businessProfile: z.looseObject({}).optional(),
	fields: z.looseObject({}).optional(),
});
export type UpdateBusinessProfileInput = z.infer<
	typeof UpdateBusinessProfileInputSchema
>;
const UpdateBusinessProfileResponseSchema = z.looseObject({
	businessProfile: z.looseObject({}).optional(),
});
export type UpdateBusinessProfileResponse = z.infer<
	typeof UpdateBusinessProfileResponseSchema
>;

const UpdateBusinessScheduleInputSchema = z.looseObject({
	...SiteScopeFields,
	businessSchedule: z.looseObject({}).optional(),
});
export type UpdateBusinessScheduleInput = z.infer<
	typeof UpdateBusinessScheduleInputSchema
>;
const UpdateBusinessScheduleResponseSchema = z.looseObject({
	businessSchedule: z.looseObject({}).optional(),
});
export type UpdateBusinessScheduleResponse = z.infer<
	typeof UpdateBusinessScheduleResponseSchema
>;

const UpdateLocaleSettingsInputSchema = z.looseObject({
	...SiteScopeFields,
	localeSettings: z.looseObject({
		revision: z
			.string()
			.describe(
				'Revision number, which increments by 1 each time the locale settings are updated',
			),
		autoSwitch: z
			.boolean()
			.optional()
			.describe(
				"Whether the live site automatically opens in a secondary locale if the site visitor's browser is set to that locale",
			),
		urlStructure: z
			.string()
			.optional()
			.describe(
				"Defines the default method for how secondary languages appear in the live site's URL. One of: SUBDIRECTORY, SUBDOMAIN, QUERY_PARAM",
			),
	}),
});
export type UpdateLocaleSettingsInput = z.infer<
	typeof UpdateLocaleSettingsInputSchema
>;
const UpdateLocaleSettingsResponseSchema = z.looseObject({
	localeSettings: z
		.looseObject({
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			multilingualModeEnabled: z.boolean().nullish(),
			autoSwitch: z.boolean().nullish(),
			urlStructure: WixReplyTextSchema.nullish(),
			primaryLocale: z
				.looseObject({
					id: WixReplyTextSchema.nullish(),
					revision: WixReplyTextSchema.nullish(),
					createdDate: WixReplyTextSchema.nullish(),
					updatedDate: WixReplyTextSchema.nullish(),
					languageCode: WixReplyTextSchema.nullish(),
					regionCode: WixReplyTextSchema.nullish(),
					visibility: WixReplyTextSchema.nullish(),
					primaryLocale: z.boolean().nullish(),
					visitorPrimaryLocale: z.boolean().nullish(),
					flag: WixReplyTextSchema.nullish(),
					regionalFormat: WixReplyTextSchema.nullish(),
					effectiveUrlStructure: WixJsonValueSchema.nullish(),
					urlStructureOverride: WixJsonValueSchema.nullish(),
					machineTranslationCode: WixReplyTextSchema.nullish(),
					effectiveDisplayName: WixReplyTextSchema.nullish(),
					displayName: WixReplyTextSchema.nullish(),
					overrideDisplayName: WixReplyTextSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type UpdateLocaleSettingsResponse = z.infer<
	typeof UpdateLocaleSettingsResponseSchema
>;

const CheckDomainAvailabilityInputSchema = z.looseObject({
	...SiteScopeFields,
	domain: z.string().describe('Domain name'),
});
export type CheckDomainAvailabilityInput = z.infer<
	typeof CheckDomainAvailabilityInputSchema
>;
const CheckDomainAvailabilityResponseSchema = z.looseObject({
	availability: z
		.looseObject({
			domain: WixReplyTextSchema.nullish(),
			available: z.boolean().nullish(),
			premium: z.boolean().nullish(),
			premiumType: WixReplyTextSchema.nullish(),
		})
		.nullish(),
});
export type CheckDomainAvailabilityResponse = z.infer<
	typeof CheckDomainAvailabilityResponseSchema
>;

const GetFolderBySiteInputSchema = z.looseObject({
	...SiteScopeFields,
	// Path parameter for /site-folders/v2/folders/sites/{targetSiteId}.
	// Named distinctly from the `siteId` scope field so the site whose
	// folder is fetched is independent of the request's scope headers:
	// the same input drives both a path segment and a scope header when
	// they share a name, which blocks account-scoped calls.
	targetSiteId: z.string(),
});
export type GetFolderBySiteInput = z.infer<typeof GetFolderBySiteInputSchema>;
const GetFolderBySiteResponseSchema = z.looseObject({
	folder: z.looseObject({}).optional(),
});
export type GetFolderBySiteResponse = z.infer<
	typeof GetFolderBySiteResponseSchema
>;

const QuerySiteFoldersInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QuerySiteFoldersInput = z.infer<typeof QuerySiteFoldersInputSchema>;
const QuerySiteFoldersResponseSchema = queryResponse(
	'folders',
	WixSiteFolderItemSchema,
);
export type QuerySiteFoldersResponse = z.infer<
	typeof QuerySiteFoldersResponseSchema
>;

const QueryLocationsInputSchema = z.looseObject({
	...SiteScopeFields,
	filterAuthorizedLocationEntities: z
		.boolean()
		.optional()
		.describe('Whether to filter only authorized locations'),
	...QueryOptionFields,
});
export type QueryLocationsInput = z.infer<typeof QueryLocationsInputSchema>;
const QueryLocationsResponseSchema = z.looseObject({
	locations: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				name: WixReplyTextSchema.nullish(),
				description: WixReplyTextSchema.nullish(),
				default: z.boolean().nullish(),
				status: WixReplyTextSchema.nullish(),
				fax: WixReplyTextSchema.nullish(),
				timeZone: WixReplyTextSchema.nullish(),
				email: WixReplyTextSchema.nullish(),
				phone: WixReplyTextSchema.nullish(),
				address: z
					.looseObject({
						country: WixReplyTextSchema.nullish(),
						subdivision: WixReplyTextSchema.nullish(),
						city: WixReplyTextSchema.nullish(),
						postalCode: WixReplyTextSchema.nullish(),
						streetAddress: WixJsonValueSchema.nullish(),
						formattedAddress: WixReplyTextSchema.nullish(),
						hint: WixReplyTextSchema.nullish(),
						geocode: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				businessSchedule: z
					.looseObject({
						periods: z.array(WixJsonValueSchema).nullish(),
						specialHourPeriod: z.array(WixJsonValueSchema).nullish(),
					})
					.nullish(),
				revision: WixReplyTextSchema.nullish(),
				archived: z.boolean().nullish(),
				locationTypes: z.array(WixReplyTextSchema).nullish(),
				extendedFields: z
					.looseObject({ namespaces: WixJsonValueSchema.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			offset: WixReplyNumberSchema.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
	authorizedLocationEntities: z.array(WixReplyTextSchema).nullish(),
});
export type QueryLocationsResponse = z.infer<
	typeof QueryLocationsResponseSchema
>;

const GetSitePluginsPlacementStatusInputSchema = z.looseObject({
	...SiteScopeFields,
});
export type GetSitePluginsPlacementStatusInput = z.infer<
	typeof GetSitePluginsPlacementStatusInputSchema
>;
const GetSitePluginsPlacementStatusResponseSchema = z.looseObject({
	placementStatuses: z
		.array(
			z.looseObject({
				pluginId: WixReplyTextSchema.nullish(),
				placedInSlot: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
export type GetSitePluginsPlacementStatusResponse = z.infer<
	typeof GetSitePluginsPlacementStatusResponseSchema
>;

// ── marketing ──────────────────────────────────────────────────────────────

const ListEmailCampaignsInputSchema = z.looseObject({
	...SiteScopeFields,
	campaignIds: z
		.array(z.string())
		.optional()
		.describe('IDs of campaigns to retrieve'),
	optionIncludeStatistics: z
		.boolean()
		.optional()
		.describe(
			"Whether to include 'publishingData.statistics' in the returned campaign object. Default: 'false'",
		),
	paging: z
		.looseObject({
			limit: z.number().optional().describe('Number of items to load'),
			offset: z
				.number()
				.optional()
				.describe('Number of items to skip in the current sort order'),
		})
		.optional(),
	statuses: z
		.array(z.string())
		.optional()
		.describe(
			"Campaign statuses to filter by. When not specified, returns campaigns with 'ACTIVE' and 'ARCHIVED' statuses. One of: ACTIVE, ARCHIVED, DELETED",
		),
	visibilityStatuses: z
		.array(z.string())
		.optional()
		.describe(
			'Visibility statuses to filter by. One of: DRAFT, PUBLISHED, TEMPLATE',
		),
	limit: z.number().int().min(0).optional(),
	offset: z.number().int().min(0).optional(),
});
export type ListEmailCampaignsInput = z.infer<
	typeof ListEmailCampaignsInputSchema
>;
const ListEmailCampaignsResponseSchema = z.looseObject({
	paging: z
		.looseObject({
			limit: WixReplyNumberSchema.nullish(),
			offset: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
	campaigns: z
		.array(
			z.looseObject({
				campaignId: WixReplyTextSchema.nullish(),
				title: WixReplyTextSchema.nullish(),
				firstImageUrl: WixReplyTextSchema.nullish(),
				editorType: WixReplyTextSchema.nullish(),
				status: WixReplyTextSchema.nullish(),
				visibilityStatus: WixReplyTextSchema.nullish(),
				distributionStatus: WixReplyTextSchema.nullish(),
				publishingData: z
					.looseObject({
						landingPageUrl: WixReplyTextSchema.nullish(),
						statistics: WixJsonValueSchema.nullish(),
						datePublished: WixReplyTextSchema.nullish(),
						wasResentToNonOpeners: z.boolean().nullish(),
					})
					.nullish(),
				dateCreated: WixReplyTextSchema.nullish(),
				dateUpdated: WixReplyTextSchema.nullish(),
				dateScheduled: WixReplyTextSchema.nullish(),
				rejectionData: z
					.looseObject({
						rejectionReasons: z.array(WixReplyTextSchema).nullish(),
					})
					.nullish(),
				samplingData: z
					.looseObject({
						totalContactCount: WixReplyNumberSchema.nullish(),
						newContactCount: WixReplyNumberSchema.nullish(),
						sampleContactCount: WixReplyNumberSchema.nullish(),
						evaluation: WixJsonValueSchema.nullish(),
						userActions: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
export type ListEmailCampaignsResponse = z.infer<
	typeof ListEmailCampaignsResponseSchema
>;

const GetSenderDetailsInputSchema = z.looseObject({
	...SiteScopeFields,
	senderDetailsId: z.string(),
});
export type GetSenderDetailsInput = z.infer<typeof GetSenderDetailsInputSchema>;
const GetSenderDetailsResponseSchema = z.looseObject({
	senderDetails: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			fromName: WixReplyTextSchema.nullish(),
			fromEmailAddress: WixReplyTextSchema.nullish(),
			default: z.boolean().nullish(),
			extendedFields: z
				.looseObject({ namespaces: WixJsonValueSchema.nullish() })
				.nullish(),
		})
		.nullish(),
});
export type GetSenderDetailsResponse = z.infer<
	typeof GetSenderDetailsResponseSchema
>;

const DeleteSenderDetailsInputSchema = z.looseObject({
	...SiteScopeFields,
	senderDetailsId: z.string(),
});
export type DeleteSenderDetailsInput = z.infer<
	typeof DeleteSenderDetailsInputSchema
>;
const DeleteSenderDetailsResponseSchema = z.looseObject({});
export type DeleteSenderDetailsResponse = z.infer<
	typeof DeleteSenderDetailsResponseSchema
>;

const DeleteSenderEmailInputSchema = z.looseObject({
	...SiteScopeFields,
	senderEmailId: z.string(),
});
export type DeleteSenderEmailInput = z.infer<
	typeof DeleteSenderEmailInputSchema
>;
const DeleteSenderEmailResponseSchema = z.looseObject({});
export type DeleteSenderEmailResponse = z.infer<
	typeof DeleteSenderEmailResponseSchema
>;

const UpdateReferralProgramInputSchema = z.looseObject({
	...SiteScopeFields,
	referralProgram: z.looseObject({
		name: z.string().optional().describe('Referral program name'),
		revision: z
			.string()
			.describe(
				'Revision number, which increments by 1 each time the program is updated',
			),
		referredFriendReward: z
			.looseObject({
				couponOptions: z
					.looseObject({
						fixedAmountOptions: z
							.looseObject({})
							.optional()
							.describe('Options for fixed amount discount'),
						percentageOptions: z
							.looseObject({})
							.optional()
							.describe('Options for percentage discounts'),
						minimumSubtotal: z
							.number()
							.optional()
							.describe(
								'Limit the coupon to carts with a subtotal above this number',
							),
						scope: z
							.looseObject({})
							.optional()
							.describe(
								'Specifies the type of line items this coupon will apply to. See valid scope values',
							),
						name: z.string().optional().describe('Coupon name'),
						discountType: z
							.string()
							.optional()
							.describe(
								'Coupon discount type. One of: UNKNOWN, FIXED_AMOUNT, PERCENTAGE, FREE_SHIPPING',
							),
						limitedToOneItem: z
							.boolean()
							.optional()
							.describe('Whether the coupon is limited to one item'),
						appliesToSubscriptions: z
							.boolean()
							.optional()
							.describe('Whether the coupon applies to subscription products'),
						discountedCycleCount: z
							.number()
							.optional()
							.describe(
								'Specifies the amount of discounted cycles for a subscription item',
							),
					})
					.optional()
					.describe('Options for coupon reward type'),
				loyaltyPointsOptions: z
					.looseObject({
						amount: z
							.number()
							.optional()
							.describe('Number of loyalty points to give'),
					})
					.optional()
					.describe('Options for the Loyalty points reward type'),
				type: z
					.string()
					.optional()
					.describe(
						'Type of the reward. One of: UNKNOWN, COUPON, LOYALTY_POINTS, NOTHING',
					),
			})
			.optional()
			.describe('Reward configuration for the referred friend'),
		referringCustomerReward: WixJsonValueSchema.optional().describe(
			'Reward configuration for the referring customer',
		),
		successfulReferralActions: z
			.array(z.string())
			.optional()
			.describe(
				'List of actions that complete a referral. One of: UNKNOWN, STORE_ORDER_PLACED, PLAN_ORDERED, TICKET_ORDERED, SESSION_BOOKED, RESTAURANT_ORDER_PLACED, ONLINE_PROGRAM_JOINED',
			),
		emails: z
			.looseObject({
				encourageToReferFriends: z
					.array(z.string())
					.optional()
					.describe(
						'Configures email invitations to encourage customers to refer their friends. One of: UNKNOWN, STORES, PRICING_PLANS, EVENTS, BOOKINGS, RESTAURANTS, ONLINE_PROGRAMS',
					),
				notifyCustomersAboutReward: z
					.boolean()
					.optional()
					.describe(
						'Whether to send email notifications to referring customers when they receive a referral reward',
					),
			})
			.optional()
			.describe('Configures email notifications for the referral program'),
	}),
});
export type UpdateReferralProgramInput = z.infer<
	typeof UpdateReferralProgramInputSchema
>;
const UpdateReferralProgramResponseSchema = z.looseObject({
	referralProgram: z
		.looseObject({
			name: WixReplyTextSchema.nullish(),
			status: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			referredFriendReward: z
				.looseObject({
					couponOptions: WixJsonValueSchema.nullish(),
					loyaltyPointsOptions: WixJsonValueSchema.nullish(),
					type: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			referringCustomerReward: WixJsonValueSchema.nullish(),
			successfulReferralActions: z.array(WixReplyTextSchema).nullish(),
			emails: z
				.looseObject({
					encourageToReferFriends: z.array(WixReplyTextSchema).nullish(),
					notifyCustomersAboutReward: z.boolean().nullish(),
				})
				.nullish(),
			premiumFeatures: z
				.looseObject({ referralProgram: z.boolean().nullish() })
				.nullish(),
		})
		.nullish(),
});
export type UpdateReferralProgramResponse = z.infer<
	typeof UpdateReferralProgramResponseSchema
>;

const GetCurrentMemberCouponsInputSchema = z.looseObject({
	...SiteScopeFields,
});
export type GetCurrentMemberCouponsInput = z.infer<
	typeof GetCurrentMemberCouponsInputSchema
>;
const GetCurrentMemberCouponsResponseSchema = z.looseObject({
	loyaltyCoupons: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				accountId: WixReplyTextSchema.nullish(),
				memberId: WixReplyTextSchema.nullish(),
				transactionId: WixReplyTextSchema.nullish(),
				couponReference: z
					.looseObject({
						couponId: WixReplyTextSchema.nullish(),
						code: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						specification: WixJsonValueSchema.nullish(),
						deleted: z.boolean().nullish(),
					})
					.nullish(),
				status: WixReplyTextSchema.nullish(),
				rewardName: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
				refundable: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
export type GetCurrentMemberCouponsResponse = z.infer<
	typeof GetCurrentMemberCouponsResponseSchema
>;

const DeleteLoyaltyCouponInputSchema = z.looseObject({
	...SiteScopeFields,
	couponId: z.string(),
	revision: z.string().min(1),
});
export type DeleteLoyaltyCouponInput = z.infer<
	typeof DeleteLoyaltyCouponInputSchema
>;
const DeleteLoyaltyCouponResponseSchema = z.looseObject({});
export type DeleteLoyaltyCouponResponse = z.infer<
	typeof DeleteLoyaltyCouponResponseSchema
>;

const EnablePointsExpirationInputSchema = z.looseObject({ ...SiteScopeFields });
export type EnablePointsExpirationInput = z.infer<
	typeof EnablePointsExpirationInputSchema
>;
const EnablePointsExpirationResponseSchema = z.looseObject({
	loyaltyProgram: z
		.looseObject({
			name: WixReplyTextSchema.nullish(),
			pointDefinition: z
				.looseObject({
					customName: WixReplyTextSchema.nullish(),
					icon: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			status: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			pointsExpiration: z
				.looseObject({
					status: WixReplyTextSchema.nullish(),
					monthsOfInactivity: WixReplyNumberSchema.nullish(),
					expiringPointsPercentage: WixReplyNumberSchema.nullish(),
				})
				.nullish(),
			premiumFeatures: z
				.looseObject({
					loyaltyProgram: z.boolean().nullish(),
					tiers: z.boolean().nullish(),
					pointsExpiration: z.boolean().nullish(),
				})
				.nullish(),
			socialMediaSettings: z
				.looseObject({ channels: z.array(WixJsonValueSchema).nullish() })
				.nullish(),
			assignPointsForOldOrders: z.boolean().nullish(),
		})
		.nullish(),
});
export type EnablePointsExpirationResponse = z.infer<
	typeof EnablePointsExpirationResponseSchema
>;

const QueryLoyaltyCheckoutDiscountsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryLoyaltyCheckoutDiscountsInput = z.infer<
	typeof QueryLoyaltyCheckoutDiscountsInputSchema
>;
const QueryLoyaltyCheckoutDiscountsResponseSchema = queryResponse(
	'loyaltyCheckoutDiscounts',
);
export type QueryLoyaltyCheckoutDiscountsResponse = z.infer<
	typeof QueryLoyaltyCheckoutDiscountsResponseSchema
>;

// ── forms ──────────────────────────────────────────────────────────────────

const BulkDeleteFormSchemasInputSchema = z.looseObject({
	...SiteScopeFields,
	formIds: z.array(z.string()).describe('IDs of the form schemas to delete'),
	permanent: z
		.boolean()
		.optional()
		.describe(
			"Whether to permanently delete the form schemas, bypassing the trash bin. Default: 'false'",
		),
});
export type BulkDeleteFormSchemasInput = z.infer<
	typeof BulkDeleteFormSchemasInputSchema
>;
const BulkDeleteFormSchemasResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						formFields: z.array(WixJsonValueSchema).nullish(),
						steps: z.array(WixJsonValueSchema).nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						deletedFormFields: z.array(WixJsonValueSchema).nullish(),
						extendedFields: WixJsonValueSchema.nullish(),
						namespace: WixReplyTextSchema.nullish(),
						mediaFolderId: WixReplyTextSchema.nullish(),
						limitationRule: WixJsonValueSchema.nullish(),
						spamFilterProtectionLevel: WixReplyTextSchema.nullish(),
						requiredIndicatorProperties: WixJsonValueSchema.nullish(),
						submitSettings: WixJsonValueSchema.nullish(),
						disabledFormMessage: WixJsonValueSchema.nullish(),
						enabled: z.boolean().nullish(),
						name: WixReplyTextSchema.nullish(),
						formRules: z.array(WixJsonValueSchema).nullish(),
						tags: WixJsonValueSchema.nullish(),
						quizSettings: WixJsonValueSchema.nullish(),
						autoFillContact: WixReplyTextSchema.nullish(),
						submissionAccess: WixReplyTextSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteFormSchemasResponse = z.infer<
	typeof BulkDeleteFormSchemasResponseSchema
>;

// Wix refuses these queries without a namespace in the filter. A next page is
// asked for with its cursor alone, which already holds the filter.
const namespacedQuery = () =>
	z
		.looseObject({
			...SiteScopeFields,
			...QueryOptionFields,
			filter: NonEmptyWixFilterSchema.optional().describe(
				'Needs a `namespace`. Leave it out only with a `cursor`',
			),
		})
		.refine((input) => input.filter || input.cursorPaging?.cursor, {
			path: ['filter'],
			message: 'Wix needs a filter with a namespace for the first page',
		});

const QueryDeletedFormsInputSchema = namespacedQuery();
export type QueryDeletedFormsInput = z.infer<
	typeof QueryDeletedFormsInputSchema
>;
const QueryDeletedFormsResponseSchema = queryResponse(
	'forms',
	WixFormItemSchema,
);
export type QueryDeletedFormsResponse = z.infer<
	typeof QueryDeletedFormsResponseSchema
>;

const QueryFormSubmissionsByNamespaceInputSchema = namespacedQuery();
export type QueryFormSubmissionsByNamespaceInput = z.infer<
	typeof QueryFormSubmissionsByNamespaceInputSchema
>;
const QueryFormSubmissionsByNamespaceResponseSchema = queryResponse(
	'submissions',
	WixFormSubmissionItemSchema,
);
export type QueryFormSubmissionsByNamespaceResponse = z.infer<
	typeof QueryFormSubmissionsByNamespaceResponseSchema
>;

const QueryFormsFormSubmissionsInputSchema = namespacedQuery();
export type QueryFormsFormSubmissionsInput = z.infer<
	typeof QueryFormsFormSubmissionsInputSchema
>;
const QueryFormsFormSubmissionsResponseSchema = queryResponse(
	'submissions',
	WixFormSubmissionItemSchema,
);
export type QueryFormsFormSubmissionsResponse = z.infer<
	typeof QueryFormsFormSubmissionsResponseSchema
>;

const RemoveDeletedFieldsInputSchema = z.looseObject({
	...SiteScopeFields,
	formId: z.string(),
	fieldsIds: z.array(z.string()).min(1).max(100),
});
export type RemoveDeletedFieldsInput = z.infer<
	typeof RemoveDeletedFieldsInputSchema
>;
const RemoveDeletedFieldsResponseSchema = z.looseObject({
	id: z.string().optional(),
	revision: z.string().optional(),
});
export type RemoveDeletedFieldsResponse = z.infer<
	typeof RemoveDeletedFieldsResponseSchema
>;

// ── events ─────────────────────────────────────────────────────────────────

const FindEventInputSchema = z.looseObject({
	...SiteScopeFields,
	eventId: z.string(),
	fields: z
		.array(z.string())
		.optional()
		.describe(
			'Predefined sets of fields to return. One of: DETAILS, TEXTS, REGISTRATION, URLS, FORM, DASHBOARD, FEED, ONLINE_CONFERENCING_SESSION, SEO_SETTINGS, AGENDA, CATEGORIES',
		),
});
export type FindEventInput = z.infer<typeof FindEventInputSchema>;
const FindEventResponseSchema = z.looseObject({
	event: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			location: z
				.looseObject({
					name: WixReplyTextSchema.nullish(),
					type: WixReplyTextSchema.nullish(),
					address: WixJsonValueSchema.nullish(),
					locationTbd: z.boolean().nullish(),
				})
				.nullish(),
			dateAndTimeSettings: z
				.looseObject({
					dateAndTimeTbd: z.boolean().nullish(),
					dateAndTimeTbdMessage: WixReplyTextSchema.nullish(),
					startDate: WixReplyTextSchema.nullish(),
					endDate: WixReplyTextSchema.nullish(),
					timeZoneId: WixReplyTextSchema.nullish(),
					hideEndDate: z.boolean().nullish(),
					showTimeZone: z.boolean().nullish(),
					recurrenceStatus: WixReplyTextSchema.nullish(),
					recurringEvents: WixJsonValueSchema.nullish(),
					formatted: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			title: WixReplyTextSchema.nullish(),
			shortDescription: WixReplyTextSchema.nullish(),
			mainImage: z
				.looseObject({
					id: WixReplyTextSchema.nullish(),
					url: WixReplyTextSchema.nullish(),
					height: WixReplyNumberSchema.nullish(),
					width: WixReplyNumberSchema.nullish(),
					altText: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			slug: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			status: WixReplyTextSchema.nullish(),
			registration: z
				.looseObject({
					type: WixReplyTextSchema.nullish(),
					status: WixReplyTextSchema.nullish(),
					rsvp: WixJsonValueSchema.nullish(),
					tickets: WixJsonValueSchema.nullish(),
					external: WixJsonValueSchema.nullish(),
					allowedGuestTypes: WixReplyTextSchema.nullish(),
					initialType: WixReplyTextSchema.nullish(),
					registrationPaused: z.boolean().nullish(),
					registrationDisabled: z.boolean().nullish(),
				})
				.nullish(),
			calendarUrls: z
				.looseObject({
					google: WixReplyTextSchema.nullish(),
					ics: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			eventPageUrl: z
				.looseObject({
					base: WixReplyTextSchema.nullish(),
					path: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			form: z
				.looseObject({
					controls: z.array(WixJsonValueSchema).nullish(),
					messages: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			summaries: z
				.looseObject({
					rsvps: WixJsonValueSchema.nullish(),
					tickets: WixJsonValueSchema.nullish(),
					cancellation: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			instanceId: WixReplyTextSchema.nullish(),
			guestListSettings: z
				.looseObject({ displayedPublicly: z.boolean().nullish() })
				.nullish(),
			userId: WixReplyTextSchema.nullish(),
			onlineConferencing: z
				.looseObject({
					enabled: z.boolean().nullish(),
					providerId: WixReplyTextSchema.nullish(),
					type: WixReplyTextSchema.nullish(),
					session: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			seoSettings: z
				.looseObject({
					slug: WixReplyTextSchema.nullish(),
					advancedSeoData: WixJsonValueSchema.nullish(),
					hidden: z.boolean().nullish(),
				})
				.nullish(),
			contactLabel: WixReplyTextSchema.nullish(),
			agendaSettings: z
				.looseObject({
					enabled: z.boolean().nullish(),
					pageUrl: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			eventDisplaySettings: z
				.looseObject({
					hideEventDetailsButton: z.boolean().nullish(),
					hideEventDetailsPage: z.boolean().nullish(),
				})
				.nullish(),
			description: WixJsonValueSchema.nullish(),
			publishedDate: WixReplyTextSchema.nullish(),
		})
		.nullish(),
});
export type FindEventResponse = z.infer<typeof FindEventResponseSchema>;

const BulkDeleteRsvpsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	search: z
		.looseObject({
			mode: z
				.string()
				.optional()
				.describe(
					"Search mode. Defines the search logic for combining multiple terms in the 'expression'. One of: OR, AND",
				),
			expression: z.string().optional().describe('Search term or expression'),
			fields: z.array(z.string()).optional().describe('Fields to search in'),
			fuzzy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enable the search function to use an algorithm to automatically find results that are close to the search expression, such as typos and dec',
				),
		})
		.optional(),
});
export type BulkDeleteRsvpsByFilterInput = z.infer<
	typeof BulkDeleteRsvpsByFilterInputSchema
>;
const BulkDeleteRsvpsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkDeleteRsvpsByFilterResponse = z.infer<
	typeof BulkDeleteRsvpsByFilterResponseSchema
>;

const BulkDeleteTicketDefinitionsInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
});
export type BulkDeleteTicketDefinitionsInput = z.infer<
	typeof BulkDeleteTicketDefinitionsInputSchema
>;
const BulkDeleteTicketDefinitionsResponseSchema = z.looseObject({});
export type BulkDeleteTicketDefinitionsResponse = z.infer<
	typeof BulkDeleteTicketDefinitionsResponseSchema
>;

const DeleteTicketCheckInInputSchema = z.looseObject({
	...SiteScopeFields,
	eventId: z.string().describe('Event GUID to which the ticket belongs'),
	ticketNumber: z
		.string()
		.optional()
		.describe('Ticket numbers to delete check-ins for'),
});
export type DeleteTicketCheckInInput = z.infer<
	typeof DeleteTicketCheckInInputSchema
>;
const DeleteTicketCheckInResponseSchema = z.looseObject({
	tickets: z
		.array(
			z.looseObject({
				ticketNumber: WixReplyTextSchema.nullish(),
				orderNumber: WixReplyTextSchema.nullish(),
				ticketDefinitionId: WixReplyTextSchema.nullish(),
				name: WixReplyTextSchema.nullish(),
				price: z
					.looseObject({
						currency: WixReplyTextSchema.nullish(),
						value: WixReplyTextSchema.nullish(),
					})
					.nullish(),
				free: z.boolean().nullish(),
				policy: WixReplyTextSchema.nullish(),
				checkIn: z
					.looseObject({ created: WixReplyTextSchema.nullish() })
					.nullish(),
				orderStatus: WixReplyTextSchema.nullish(),
				orderArchived: z.boolean().nullish(),
				orderFullName: WixReplyTextSchema.nullish(),
				guestFullName: WixReplyTextSchema.nullish(),
				guestDetails: z
					.looseObject({
						guestAssigned: z.boolean().nullish(),
						firstName: WixReplyTextSchema.nullish(),
						lastName: WixReplyTextSchema.nullish(),
						email: WixReplyTextSchema.nullish(),
						form: WixJsonValueSchema.nullish(),
						contactId: WixReplyTextSchema.nullish(),
						phone: WixReplyTextSchema.nullish(),
					})
					.nullish(),
				archived: z.boolean().nullish(),
				memberId: WixReplyTextSchema.nullish(),
				anonymized: z.boolean().nullish(),
				checkInUrl: WixReplyTextSchema.nullish(),
				ticketPdfUrl: WixReplyTextSchema.nullish(),
				channel: WixReplyTextSchema.nullish(),
				walletPassUrl: WixReplyTextSchema.nullish(),
				canceled: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
export type DeleteTicketCheckInResponse = z.infer<
	typeof DeleteTicketCheckInResponseSchema
>;

const DeleteTicketReservationInputSchema = z.looseObject({
	...SiteScopeFields,
	ticketReservationId: z.string(),
});
export type DeleteTicketReservationInput = z.infer<
	typeof DeleteTicketReservationInputSchema
>;
const DeleteTicketReservationResponseSchema = z.looseObject({
	ticketReservation: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			expirationDate: WixReplyTextSchema.nullish(),
			status: WixReplyTextSchema.nullish(),
			memberId: WixReplyTextSchema.nullish(),
			visitorId: WixReplyTextSchema.nullish(),
			tickets: z
				.array(
					z.looseObject({
						ticketLineItemId: WixReplyTextSchema.nullish(),
						eventId: WixReplyTextSchema.nullish(),
						ticketDefinitionId: WixReplyTextSchema.nullish(),
						quantity: WixReplyNumberSchema.nullish(),
						ticketInfo: WixJsonValueSchema.nullish(),
						eventSettingsSnapshot: WixJsonValueSchema.nullish(),
						removedQuantity: WixReplyNumberSchema.nullish(),
						policy: WixReplyTextSchema.nullish(),
						ticketName: WixReplyTextSchema.nullish(),
						price: WixJsonValueSchema.nullish(),
						subTotal: WixJsonValueSchema.nullish(),
					}),
				)
				.nullish(),
			additionalReservationSettings: z
				.looseObject({
					disableTicketLimitValidation: z.boolean().nullish(),
					enableHiddenTicketReservation: z.boolean().nullish(),
				})
				.nullish(),
			extendedFields: z
				.looseObject({ namespaces: WixJsonValueSchema.nullish() })
				.nullish(),
			tags: z
				.looseObject({
					privateTags: WixJsonValueSchema.nullish(),
					tags: WixJsonValueSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type DeleteTicketReservationResponse = z.infer<
	typeof DeleteTicketReservationResponseSchema
>;

const DeleteScheduleItemInputSchema = z.looseObject({
	...SiteScopeFields,
	eventId: z.string().describe('Event GUID to which the schedule item belongs'),
	itemIds: z.array(z.string()).min(1).describe('Schedule items to delete'),
});
export type DeleteScheduleItemInput = z.infer<
	typeof DeleteScheduleItemInputSchema
>;
const DeleteScheduleItemResponseSchema = z.looseObject({});
export type DeleteScheduleItemResponse = z.infer<
	typeof DeleteScheduleItemResponseSchema
>;

const DeleteScheduleBookmarkInputSchema = z.looseObject({
	...SiteScopeFields,
	itemId: z.string(),
	eventId: z.string().describe('Event GUID to which the schedule item belongs'),
});
export type DeleteScheduleBookmarkInput = z.infer<
	typeof DeleteScheduleBookmarkInputSchema
>;
const DeleteScheduleBookmarkResponseSchema = z.looseObject({});
export type DeleteScheduleBookmarkResponse = z.infer<
	typeof DeleteScheduleBookmarkResponseSchema
>;

const DiscardDraftScheduleInputSchema = z.looseObject({
	...SiteScopeFields,
	eventId: z
		.string()
		.describe('Event GUID to which the draft schedule item belongs'),
});
export type DiscardDraftScheduleInput = z.infer<
	typeof DiscardDraftScheduleInputSchema
>;
const DiscardDraftScheduleResponseSchema = z.looseObject({});
export type DiscardDraftScheduleResponse = z.infer<
	typeof DiscardDraftScheduleResponseSchema
>;

const PublishDraftScheduleInputSchema = z.looseObject({
	...SiteScopeFields,
	eventId: z
		.string()
		.describe('Event GUID to which the draft schedule item belongs'),
});
export type PublishDraftScheduleInput = z.infer<
	typeof PublishDraftScheduleInputSchema
>;
const PublishDraftScheduleResponseSchema = z.looseObject({});
export type PublishDraftScheduleResponse = z.infer<
	typeof PublishDraftScheduleResponseSchema
>;

const RescheduleDraftScheduleInputSchema = z.looseObject({
	...SiteScopeFields,
	eventId: z
		.string()
		.describe('Event GUID to which the draft schedule item belongs'),
	timeSlotOffset: z
		.string()
		.optional()
		.describe(
			'Offset added or subtracted from schedule item start & end times',
		),
	timeZoneId: z
		.string()
		.describe(
			'Time zone GUID in TZ database format, e.g., \'"EST"\', \'"America/Los_Angeles"\'',
		),
});
export type RescheduleDraftScheduleInput = z.infer<
	typeof RescheduleDraftScheduleInputSchema
>;
const RescheduleDraftScheduleResponseSchema = z.looseObject({});
export type RescheduleDraftScheduleResponse = z.infer<
	typeof RescheduleDraftScheduleResponseSchema
>;

const BulkUnassignEventsFromCategoriesInputSchema = z.looseObject({
	...SiteScopeFields,
	categoryId: z.array(z.string()).describe('A list of category GUIDs'),
	eventId: z.array(z.string()).optional().describe('A list of events GUIDs'),
});
export type BulkUnassignEventsFromCategoriesInput = z.infer<
	typeof BulkUnassignEventsFromCategoriesInputSchema
>;
const BulkUnassignEventsFromCategoriesResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						counts: WixJsonValueSchema.nullish(),
						states: z.array(WixReplyTextSchema).nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkUnassignEventsFromCategoriesResponse = z.infer<
	typeof BulkUnassignEventsFromCategoriesResponseSchema
>;

// ── restaurants ────────────────────────────────────────────────────────────

const DeleteRestaurantMenuInputSchema = z.looseObject({
	...SiteScopeFields,
	menuId: z.string(),
});
export type DeleteRestaurantMenuInput = z.infer<
	typeof DeleteRestaurantMenuInputSchema
>;
const DeleteRestaurantMenuResponseSchema = z.looseObject({});
export type DeleteRestaurantMenuResponse = z.infer<
	typeof DeleteRestaurantMenuResponseSchema
>;

const BulkDeleteMenuModifiersInputSchema = z.looseObject({
	...SiteScopeFields,
	ids: z.array(z.string()).describe('Item Modifier GUIDs'),
});
export type BulkDeleteMenuModifiersInput = z.infer<
	typeof BulkDeleteMenuModifiersInputSchema
>;
const BulkDeleteMenuModifiersResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteMenuModifiersResponse = z.infer<
	typeof BulkDeleteMenuModifiersResponseSchema
>;

const BulkDeleteMenuVariantsInputSchema = z.looseObject({
	...SiteScopeFields,
	ids: z.array(z.string()).describe('Item variant GUIDs'),
});
export type BulkDeleteMenuVariantsInput = z.infer<
	typeof BulkDeleteMenuVariantsInputSchema
>;
const BulkDeleteMenuVariantsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteMenuVariantsResponse = z.infer<
	typeof BulkDeleteMenuVariantsResponseSchema
>;

const ListRestaurantCatalogsInputSchema = z.looseObject({
	...SiteScopeFields,
	menuIds: z.array(z.string()).optional().describe('Menu GUIDs'),
	onlyVisible: z
		.boolean()
		.optional()
		.describe(
			"Filters by visibility: 'true' returns visible menus, 'false' returns hidden menus",
		),
	paging: z
		.looseObject({
			limit: z.number().optional().describe('Number of items to load'),
			cursor: z
				.string()
				.optional()
				.describe(
					'Pointer to the next or previous page in the list of results',
				),
		})
		.optional(),
});
export type ListRestaurantCatalogsInput = z.infer<
	typeof ListRestaurantCatalogsInputSchema
>;
const ListRestaurantCatalogsResponseSchema = z.looseObject({
	menus: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
				name: WixReplyTextSchema.nullish(),
				description: WixReplyTextSchema.nullish(),
				visible: z.boolean().nullish(),
				sectionIds: z.array(WixReplyTextSchema).nullish(),
				extendedFields: z
					.looseObject({ namespaces: WixJsonValueSchema.nullish() })
					.nullish(),
				urlQueryParam: WixReplyTextSchema.nullish(),
				seoData: z
					.looseObject({
						tags: z.array(WixJsonValueSchema).nullish(),
						settings: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				businessLocationId: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type ListRestaurantCatalogsResponse = z.infer<
	typeof ListRestaurantCatalogsResponseSchema
>;

const BulkDeleteNotificationRecipientsInputSchema = z.looseObject({
	...SiteScopeFields,
	recipientIds: z.array(z.string()).describe('IDs of recipients to delete'),
});
export type BulkDeleteNotificationRecipientsInput = z.infer<
	typeof BulkDeleteNotificationRecipientsInputSchema
>;
const BulkDeleteNotificationRecipientsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteNotificationRecipientsResponse = z.infer<
	typeof BulkDeleteNotificationRecipientsResponseSchema
>;

const DeleteServiceFeeRuleInputSchema = z.looseObject({
	...SiteScopeFields,
	ruleId: z.string(),
});
export type DeleteServiceFeeRuleInput = z.infer<
	typeof DeleteServiceFeeRuleInputSchema
>;
const DeleteServiceFeeRuleResponseSchema = z.looseObject({});
export type DeleteServiceFeeRuleResponse = z.infer<
	typeof DeleteServiceFeeRuleResponseSchema
>;

const CalculateFirstAvailableSlotsInputSchema = z.looseObject({
	...SiteScopeFields,
	operationId: z.string(),
	cursorPaging: z
		.looseObject({
			limit: z
				.number()
				.optional()
				.describe('Maximum number of items to return in the results'),
			cursor: z
				.string()
				.optional()
				.describe(
					'Pointer to the next or previous page in the list of results',
				),
		})
		.optional(),
	deliveryAddress: z
		.looseObject({
			streetAddress: z
				.looseObject({
					number: z.string().optional().describe('Street number'),
					name: z.string().optional().describe('Street name'),
					apt: z.string().optional().describe('Apartment number'),
					formattedAddressLine: z
						.string()
						.optional()
						.describe('Optional address line 1'),
				})
				.optional()
				.describe('Street name and number'),
			addressLine: z
				.string()
				.optional()
				.describe('Main address line, usually street and number as free text'),
			country: z.string().optional().describe('Country code'),
			subdivision: z
				.string()
				.optional()
				.describe(
					'Subdivision. Usually a state, region, prefecture, or province code, according to ISO 3166-2',
				),
			city: z.string().optional().describe('City name'),
			postalCode: z.string().optional().describe('Zip/postal code'),
			addressLine2: z
				.string()
				.optional()
				.describe(
					'Free text providing more detailed address info. Usually contains Apt, Suite, and Floor',
				),
			formattedAddress: z
				.string()
				.optional()
				.describe('A string containing the full address of this location'),
			hint: z
				.string()
				.optional()
				.describe('Free text to help find the address'),
			geocode: z
				.looseObject({
					latitude: z.number().optional().describe('Address latitude'),
					longitude: z.number().optional().describe('Address longitude'),
				})
				.optional()
				.describe('Coordinates of the physical address'),
			countryFullname: z.string().optional().describe('Country full name'),
			subdivisionFullname: z
				.string()
				.optional()
				.describe('Subdivision full name'),
			subdivisions: z
				.array(
					z.looseObject({
						code: z.string().optional().describe('Short subdivision code'),
						name: z.string().optional().describe('Subdivision full name'),
					}),
				)
				.optional()
				.describe('Multi-level subdivisions from top to bottom'),
		})
		.optional()
		.describe('Physical address'),
	onlyOnlineOrderingEnabled: z
		.boolean()
		.optional()
		.describe(
			"Whether to retrieve time slots only for menus that have online ordering enabled. Default: 'false'",
		),
});
export type CalculateFirstAvailableSlotsInput = z.infer<
	typeof CalculateFirstAvailableSlotsInputSchema
>;
const CalculateFirstAvailableSlotsResponseSchema = z.looseObject({
	timeSlotsPerMenu: z
		.array(
			z.looseObject({
				menuId: WixReplyTextSchema.nullish(),
				timeslotsPerFulfillmentType: z
					.array(
						z.looseObject({
							timeSlot: WixJsonValueSchema.nullish(),
							fulfillmentInfo: z.array(WixJsonValueSchema).nullish(),
							fulfilmentType: WixReplyTextSchema.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	cursorPagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type CalculateFirstAvailableSlotsResponse = z.infer<
	typeof CalculateFirstAvailableSlotsResponseSchema
>;

// ── billing ────────────────────────────────────────────────────────────────

const BulkDeleteBillableItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	billableItemIds: z
		.array(z.string())
		.describe('Billable item GUIDs to delete'),
});
export type BulkDeleteBillableItemsInput = z.infer<
	typeof BulkDeleteBillableItemsInputSchema
>;
const BulkDeleteBillableItemsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteBillableItemsResponse = z.infer<
	typeof BulkDeleteBillableItemsResponseSchema
>;

const BulkUpdateBillableItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	billableItems: z
		.array(
			z.looseObject({
				billableItem: z
					.looseObject({
						name: z
							.string()
							.optional()
							.describe('Billable item name, for display on invoices'),
						description: z
							.string()
							.optional()
							.describe(
								'Detailed description of the billable item. Provides additional information about the product or service',
							),
						price: z
							.string()
							.optional()
							.describe(
								'Price of the billable item in decimal format with up to 4 decimal places',
							),
						taxGroupId: z
							.string()
							.optional()
							.describe(
								'Reference to a tax group that defines the tax rules applicable to this billable item',
							),
						image: z
							.looseObject({
								id: z.string().optional().describe('WixMedia image GUID'),
								url: z.string().optional().describe('Image URL'),
								altText: z.string().optional().describe('Image alt text'),
							})
							.optional()
							.describe('Billable item image, stored in the Wix Media Manager'),
						extendedFields: z
							.looseObject({
								namespaces: z
									.looseObject({})
									.optional()
									.describe('Extended field data'),
							})
							.optional()
							.describe('Custom field data for the billable item'),
						tags: z
							.looseObject({
								privateTags: z
									.looseObject({})
									.optional()
									.describe(
										'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
									),
								tags: WixJsonValueSchema.optional().describe(
									'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
								),
							})
							.optional()
							.describe('Tags'),
					})
					.describe('Billable items to update. May be partial'),
			}),
		)
		.describe('Billable items to update'),
	returnEntity: z
		.boolean()
		.optional()
		.describe('Return updated billable items in the response'),
});
export type BulkUpdateBillableItemsInput = z.infer<
	typeof BulkUpdateBillableItemsInputSchema
>;
const BulkUpdateBillableItemsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						description: WixReplyTextSchema.nullish(),
						price: WixReplyTextSchema.nullish(),
						taxGroupId: WixReplyTextSchema.nullish(),
						image: WixJsonValueSchema.nullish(),
						extendedFields: WixJsonValueSchema.nullish(),
						tags: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkUpdateBillableItemsResponse = z.infer<
	typeof BulkUpdateBillableItemsResponseSchema
>;

const CreateTaxRegionInputSchema = z.looseObject({
	...SiteScopeFields,
	taxRegion: z
		.looseObject({
			country: z
				.string()
				.describe(
					"2-letter country code in ISO 3166-1 alpha-2 format, for example 'US' or 'GB'",
				),
			subdivision: z
				.string()
				.optional()
				.describe(
					'Subdivision (such as a state, prefecture, or province) in ISO 3166-2 format, without the country prefix',
				),
			appId: z
				.string()
				.describe('The app GUID of the tax calculator to use for this region'),
			taxIncludedInPrice: z
				.boolean()
				.optional()
				.describe('Whether tax is included in the price'),
		})
		.describe(
			'A tax region uses a location to define a specific tax treatment',
		),
});
export type CreateTaxRegionInput = z.infer<typeof CreateTaxRegionInputSchema>;
const CreateTaxRegionResponseSchema = z.looseObject({
	taxRegion: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			country: WixReplyTextSchema.nullish(),
			subdivision: WixReplyTextSchema.nullish(),
			appId: WixReplyTextSchema.nullish(),
			taxIncludedInPrice: z.boolean().nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
		})
		.nullish(),
});
export type CreateTaxRegionResponse = z.infer<
	typeof CreateTaxRegionResponseSchema
>;

const ListDefaultTaxGroupsInputSchema = z.looseObject({ ...SiteScopeFields });
export type ListDefaultTaxGroupsInput = z.infer<
	typeof ListDefaultTaxGroupsInputSchema
>;
const ListDefaultTaxGroupsResponseSchema = z.looseObject({
	taxGroups: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				name: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
});
export type ListDefaultTaxGroupsResponse = z.infer<
	typeof ListDefaultTaxGroupsResponseSchema
>;

const ListDefaultTaxGroupsByAppIdsInputSchema = z.looseObject({
	...SiteScopeFields,
	appIds: z
		.array(z.string())
		.describe('App GUIDs to retrieve default tax groups for'),
});
export type ListDefaultTaxGroupsByAppIdsInput = z.infer<
	typeof ListDefaultTaxGroupsByAppIdsInputSchema
>;
const ListDefaultTaxGroupsByAppIdsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				taxGroupMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				taxGroup: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type ListDefaultTaxGroupsByAppIdsResponse = z.infer<
	typeof ListDefaultTaxGroupsByAppIdsResponseSchema
>;

const ListManualTaxMappingsInputSchema = z.looseObject({ ...SiteScopeFields });
export type ListManualTaxMappingsInput = z.infer<
	typeof ListManualTaxMappingsInputSchema
>;
const ListManualTaxMappingsResponseSchema = z.looseObject({
	manualTaxMappings: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
				taxGroupId: WixReplyTextSchema.nullish(),
				taxRegionId: WixReplyTextSchema.nullish(),
				taxRate: WixReplyTextSchema.nullish(),
				description: WixReplyTextSchema.nullish(),
				taxType: WixReplyTextSchema.nullish(),
				taxName: WixReplyTextSchema.nullish(),
				jurisdiction: WixReplyTextSchema.nullish(),
				jurisdictionType: WixReplyTextSchema.nullish(),
				exemptRates: z
					.array(
						z.looseObject({
							taxExemptGroupId: WixReplyTextSchema.nullish(),
							taxRate: WixReplyTextSchema.nullish(),
						}),
					)
					.nullish(),
				extendedFields: z
					.looseObject({ namespaces: WixJsonValueSchema.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type ListManualTaxMappingsResponse = z.infer<
	typeof ListManualTaxMappingsResponseSchema
>;

const QueryManualTaxMappingsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryManualTaxMappingsInput = z.infer<
	typeof QueryManualTaxMappingsInputSchema
>;
const QueryManualTaxMappingsResponseSchema = z.looseObject({
	manualTaxMappings: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
				taxGroupId: WixReplyTextSchema.nullish(),
				taxRegionId: WixReplyTextSchema.nullish(),
				taxRate: WixReplyTextSchema.nullish(),
				description: WixReplyTextSchema.nullish(),
				taxType: WixReplyTextSchema.nullish(),
				taxName: WixReplyTextSchema.nullish(),
				jurisdiction: WixReplyTextSchema.nullish(),
				jurisdictionType: WixReplyTextSchema.nullish(),
				exemptRates: z
					.array(
						z.looseObject({
							taxExemptGroupId: WixReplyTextSchema.nullish(),
							taxRate: WixReplyTextSchema.nullish(),
						}),
					)
					.nullish(),
				extendedFields: z
					.looseObject({ namespaces: WixJsonValueSchema.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type QueryManualTaxMappingsResponse = z.infer<
	typeof QueryManualTaxMappingsResponseSchema
>;

const QueryTaxGroupsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryTaxGroupsInput = z.infer<typeof QueryTaxGroupsInputSchema>;
const QueryTaxGroupsResponseSchema = z.looseObject({
	taxGroups: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				name: WixReplyTextSchema.nullish(),
				revision: WixReplyTextSchema.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type QueryTaxGroupsResponse = z.infer<
	typeof QueryTaxGroupsResponseSchema
>;

const DeleteReceiptPresetInputSchema = z.looseObject({
	...SiteScopeFields,
	receiptPresetId: z.string(),
});
export type DeleteReceiptPresetInput = z.infer<
	typeof DeleteReceiptPresetInputSchema
>;
const DeleteReceiptPresetResponseSchema = z.looseObject({});
export type DeleteReceiptPresetResponse = z.infer<
	typeof DeleteReceiptPresetResponseSchema
>;

const SetDefaultReceiptPresetInputSchema = z.looseObject({
	...SiteScopeFields,
	receiptPresetId: z.string(),
});
export type SetDefaultReceiptPresetInput = z.infer<
	typeof SetDefaultReceiptPresetInputSchema
>;
const SetDefaultReceiptPresetResponseSchema = z.looseObject({
	receiptPreset: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			name: WixReplyTextSchema.nullish(),
			displaySettings: z
				.looseObject({
					businessDisplayOptions: WixJsonValueSchema.nullish(),
					customerDisplayOptions: WixJsonValueSchema.nullish(),
					itemsDisplayOptions: WixJsonValueSchema.nullish(),
					totalsDisplayOptions: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			customFields: z
				.looseObject({
					headerCustomFields: z.array(WixJsonValueSchema).nullish(),
					businessCustomFields: z.array(WixJsonValueSchema).nullish(),
					customerCustomFields: z.array(WixJsonValueSchema).nullish(),
					footerCustomFields: z.array(WixJsonValueSchema).nullish(),
				})
				.nullish(),
			default: z.boolean().nullish(),
			displayValues: z
				.looseObject({ titleOverride: WixReplyTextSchema.nullish() })
				.nullish(),
			extendedFields: z
				.looseObject({ namespaces: WixJsonValueSchema.nullish() })
				.nullish(),
		})
		.nullish(),
});
export type SetDefaultReceiptPresetResponse = z.infer<
	typeof SetDefaultReceiptPresetResponseSchema
>;

const UpdateReceiptPresetInputSchema = z.looseObject({
	...SiteScopeFields,
	receiptPreset: z
		.looseObject({
			id: z.string().describe('Receipt preset GUID'),
			revision: z
				.string()
				.describe(
					'Revision number, which increments by 1 each time the receipt preset is updated',
				),
			name: z.string().optional().describe('Receipt preset name'),
			displaySettings: z
				.looseObject({
					businessDisplayOptions: z
						.looseObject({
							showBusinessEmail: z
								.boolean()
								.optional()
								.describe(
									'Whether to display the business email in the receipt',
								),
							showBusinessPhoneNumber: z
								.boolean()
								.optional()
								.describe(
									'Whether to display the business phone number in the receipt',
								),
							showBusinessAddress: z
								.boolean()
								.optional()
								.describe(
									'Whether to display the business address in the receipt',
								),
						})
						.optional()
						.describe('Business display options'),
					customerDisplayOptions: z
						.looseObject({
							showCustomerEmail: z
								.boolean()
								.optional()
								.describe(
									"Whether to display the customer's email in the receipt",
								),
							showCustomerPhoneNumber: z
								.boolean()
								.optional()
								.describe(
									"Whether to display the customer's phone number in the receipt",
								),
							showCustomerShippingAddress: z
								.boolean()
								.optional()
								.describe(
									"Whether to display the customer's shipping address in the receipt",
								),
							showCustomerBillingAddress: z
								.boolean()
								.optional()
								.describe(
									"Whether to display the customer's billing address in the receipt",
								),
							showCustomerVatId: z
								.boolean()
								.optional()
								.describe(
									"Whether to display the customer's VAT GUID in the receipt",
								),
							showCustomerCompanyName: z
								.boolean()
								.optional()
								.describe("Whether to display the customer's company's name"),
						})
						.optional()
						.describe('Customer display options'),
					itemsDisplayOptions: z
						.looseObject({
							showItemsDescription: z
								.boolean()
								.optional()
								.describe(
									'Whether to display item descriptions in the receipt',
								),
							showTax: z
								.boolean()
								.optional()
								.describe('Whether to display item taxes in the receipt'),
						})
						.optional()
						.describe('Item display options'),
					totalsDisplayOptions: z
						.looseObject({
							showTaxBreakdown: z
								.boolean()
								.optional()
								.describe(
									'Whether to display the tax breakdown in the receipt',
								),
							showItemSubtotalPerTaxBreakdown: z
								.boolean()
								.optional()
								.describe(
									'Whether to display the item subtotal per tax breakdown in the receipt',
								),
						})
						.optional()
						.describe('Totals display options'),
				})
				.optional()
				.describe('Display settings'),
			customFields: z
				.looseObject({
					headerCustomFields: z
						.array(
							z.looseObject({
								title: z.string().optional().describe('Title'),
								value: z.string().optional().describe('Value'),
							}),
						)
						.optional()
						.describe('Header custom fields'),
					businessCustomFields: z
						.array(WixJsonValueSchema)
						.optional()
						.describe('Business custom fields'),
					customerCustomFields: z
						.array(WixJsonValueSchema)
						.optional()
						.describe('Customer custom fields'),
					footerCustomFields: z
						.array(
							z.looseObject({
								title: z.string().optional().describe('Title'),
								value: z.string().optional().describe('Value'),
							}),
						)
						.optional()
						.describe('Footer custom fields'),
				})
				.optional()
				.describe(
					'Custom fields. Values appear on the receipt in the specified order',
				),
			displayValues: z
				.looseObject({
					titleOverride: z
						.string()
						.optional()
						.describe('Text override for receipt title'),
				})
				.optional()
				.describe('Display values'),
			extendedFields: z
				.looseObject({
					namespaces: z
						.looseObject({})
						.optional()
						.describe('Extended field data'),
				})
				.optional()
				.describe('Custom field data for the receipt preset'),
		})
		.describe(
			"A Receipt preset is a set of customizable receipt configurations that control the information, design, and branding of receipts to align with a site's",
		),
});
export type UpdateReceiptPresetInput = z.infer<
	typeof UpdateReceiptPresetInputSchema
>;
const UpdateReceiptPresetResponseSchema = z.looseObject({
	receiptPreset: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			name: WixReplyTextSchema.nullish(),
			displaySettings: z
				.looseObject({
					businessDisplayOptions: WixJsonValueSchema.nullish(),
					customerDisplayOptions: WixJsonValueSchema.nullish(),
					itemsDisplayOptions: WixJsonValueSchema.nullish(),
					totalsDisplayOptions: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			customFields: z
				.looseObject({
					headerCustomFields: z.array(WixJsonValueSchema).nullish(),
					businessCustomFields: z.array(WixJsonValueSchema).nullish(),
					customerCustomFields: z.array(WixJsonValueSchema).nullish(),
					footerCustomFields: z.array(WixJsonValueSchema).nullish(),
				})
				.nullish(),
			default: z.boolean().nullish(),
			displayValues: z
				.looseObject({ titleOverride: WixReplyTextSchema.nullish() })
				.nullish(),
			extendedFields: z
				.looseObject({ namespaces: WixJsonValueSchema.nullish() })
				.nullish(),
		})
		.nullish(),
});
export type UpdateReceiptPresetResponse = z.infer<
	typeof UpdateReceiptPresetResponseSchema
>;

// ── cms ────────────────────────────────────────────────────────────────────

const AddSpecialPermissionsInputSchema = z.looseObject({
	...SiteScopeFields,
	dataCollectionId: z
		.string()
		.describe('GUID of the collection for which to grant special permissions'),
	specialPermissions: z.looseObject({
		userId: z
			.string()
			.optional()
			.describe('GUID of the user for these special permissions'),
		policyId: z
			.string()
			.optional()
			.describe('GUID of the role for these special permissions'),
		itemRead: z
			.string()
			.optional()
			.describe(
				'Whether the specified users or roles can read items from the collection. One of: UNSPECIFIED, ALLOWED',
			),
		itemInsert: WixJsonValueSchema.optional().describe(
			'Whether the specified users or roles can create new items in the collection',
		),
		itemUpdate: WixJsonValueSchema.optional().describe(
			'Whether the specified users or roles can update existing items in the collection',
		),
		itemRemove: WixJsonValueSchema.optional().describe(
			'Whether the specified users or roles can remove items from the collection',
		),
	}),
});
export type AddSpecialPermissionsInput = z.infer<
	typeof AddSpecialPermissionsInputSchema
>;
const AddSpecialPermissionsResponseSchema = z.looseObject({
	specialPermissions: z
		.looseObject({
			userId: WixReplyTextSchema.nullish(),
			policyId: WixReplyTextSchema.nullish(),
			id: WixReplyTextSchema.nullish(),
			itemRead: WixReplyTextSchema.nullish(),
			itemInsert: WixJsonValueSchema.nullish(),
			itemUpdate: WixJsonValueSchema.nullish(),
			itemRemove: WixJsonValueSchema.nullish(),
		})
		.nullish(),
});
export type AddSpecialPermissionsResponse = z.infer<
	typeof AddSpecialPermissionsResponseSchema
>;

const CancelBackgroundTaskInputSchema = z.looseObject({
	...SiteScopeFields,
	taskId: z.string(),
});
export type CancelBackgroundTaskInput = z.infer<
	typeof CancelBackgroundTaskInputSchema
>;
const CancelBackgroundTaskResponseSchema = z.looseObject({
	task: z
		.looseObject({
			deleteByQueryOptions: z
				.looseObject({
					dataCollectionId: WixReplyTextSchema.nullish(),
					environment: WixReplyTextSchema.nullish(),
					filter: WixJsonValueSchema.nullish(),
					appOptions: WixJsonValueSchema.nullish(),
					publishPluginOptions: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			copyFieldDataOptions: z
				.looseObject({
					dataCollectionId: WixReplyTextSchema.nullish(),
					environment: WixJsonValueSchema.nullish(),
					sourceFieldKey: WixReplyTextSchema.nullish(),
					targetFieldKey: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			editFieldDataOptions: z
				.looseObject({
					dataCollectionId: WixReplyTextSchema.nullish(),
					environment: WixJsonValueSchema.nullish(),
					filter: WixJsonValueSchema.nullish(),
					fieldKey: WixReplyTextSchema.nullish(),
					operations: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			updatePublishStatusOptions: z
				.looseObject({
					scheduleDraftStatusOptions: WixJsonValueSchema.nullish(),
					schedulePublishedStatusOptions: WixJsonValueSchema.nullish(),
					dataCollectionId: WixReplyTextSchema.nullish(),
					environment: WixJsonValueSchema.nullish(),
					filter: WixJsonValueSchema.nullish(),
					operation: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			id: WixReplyTextSchema.nullish(),
			type: WixReplyTextSchema.nullish(),
			status: WixReplyTextSchema.nullish(),
			startedAt: WixReplyTextSchema.nullish(),
			finishedAt: WixReplyTextSchema.nullish(),
			itemsFailed: WixReplyNumberSchema.nullish(),
			failures: z
				.array(
					z.looseObject({
						code: WixReplyTextSchema.nullish(),
						description: WixReplyTextSchema.nullish(),
						data: WixJsonValueSchema.nullish(),
					}),
				)
				.nullish(),
			estimatedItemCount: WixReplyNumberSchema.nullish(),
			itemsSucceeded: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type CancelBackgroundTaskResponse = z.infer<
	typeof CancelBackgroundTaskResponseSchema
>;

const DeleteDataCollectionFieldInputSchema = z.looseObject({
	...SiteScopeFields,
	dataCollectionId: z
		.string()
		.describe('GUID of the data collection to update'),
	fieldKey: z.string().describe('GUID of the field to delete'),
});
export type DeleteDataCollectionFieldInput = z.infer<
	typeof DeleteDataCollectionFieldInputSchema
>;
const DeleteDataCollectionFieldResponseSchema = z.looseObject({
	dataCollection: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			collectionType: WixReplyTextSchema.nullish(),
			ownerAppId: WixReplyTextSchema.nullish(),
			maxPageSize: WixReplyNumberSchema.nullish(),
			displayName: WixReplyTextSchema.nullish(),
			defaultDisplayOrder: z
				.looseObject({
					fieldKey: WixReplyTextSchema.nullish(),
					direction: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			displayNamespace: WixReplyTextSchema.nullish(),
			displayField: WixReplyTextSchema.nullish(),
			capabilities: z
				.looseObject({
					dataOperations: z.array(WixReplyTextSchema).nullish(),
					collectionOperations: z.array(WixReplyTextSchema).nullish(),
					indexLimits: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						numberRange: WixJsonValueSchema.nullish(),
						stringLengthRange: WixJsonValueSchema.nullish(),
						arraySizeRange: WixJsonValueSchema.nullish(),
						key: WixReplyTextSchema.nullish(),
						displayName: WixReplyTextSchema.nullish(),
						type: WixReplyTextSchema.nullish(),
						typeMetadata: WixJsonValueSchema.nullish(),
						systemField: z.boolean().nullish(),
						capabilities: WixJsonValueSchema.nullish(),
						encrypted: z.boolean().nullish(),
						description: WixReplyTextSchema.nullish(),
						readOnly: z.boolean().nullish(),
						immutable: z.boolean().nullish(),
						required: z.boolean().nullish(),
						plugins: z.array(WixJsonValueSchema).nullish(),
						condition: WixJsonValueSchema.nullish(),
						formula: WixReplyTextSchema.nullish(),
					}),
				)
				.nullish(),
			permissions: z
				.looseObject({
					insert: WixReplyTextSchema.nullish(),
					update: WixJsonValueSchema.nullish(),
					remove: WixJsonValueSchema.nullish(),
					read: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			revision: WixReplyTextSchema.nullish(),
			plugins: z
				.array(
					z.looseObject({
						publishOptions: WixJsonValueSchema.nullish(),
						singleItemOptions: WixJsonValueSchema.nullish(),
						urlizedOptions: WixJsonValueSchema.nullish(),
						multilingualOptions: WixJsonValueSchema.nullish(),
						editablePageLinkOptions: WixJsonValueSchema.nullish(),
						cmsOptions: WixJsonValueSchema.nullish(),
						catalogOptions: WixJsonValueSchema.nullish(),
						draftItemsOptions: WixJsonValueSchema.nullish(),
						type: WixReplyTextSchema.nullish(),
					}),
				)
				.nullish(),
			pagingModes: z.array(WixReplyTextSchema).nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			allowedDataPermissions: z
				.looseObject({
					itemRead: z.boolean().nullish(),
					itemInsert: z.boolean().nullish(),
					itemUpdate: z.boolean().nullish(),
					itemRemove: z.boolean().nullish(),
				})
				.nullish(),
			deprecation: z
				.looseObject({
					deprecated: z.boolean().nullish(),
					deprecationMessage: WixReplyTextSchema.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type DeleteDataCollectionFieldResponse = z.infer<
	typeof DeleteDataCollectionFieldResponseSchema
>;

const DeleteUserDefinedFieldsInputSchema = z.looseObject({
	...SiteScopeFields,
	dataExtensionSchemaId: z.string().describe('Schema GUID'),
	fieldsToDelete: z
		.array(z.string())
		.describe(
			'List of fields paths to delete. For example, ["size", "personalization.specialInstructions"]',
		),
});
export type DeleteUserDefinedFieldsInput = z.infer<
	typeof DeleteUserDefinedFieldsInputSchema
>;
const DeleteUserDefinedFieldsResponseSchema = z.looseObject({
	dataExtensionSchema: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			fqdn: WixReplyTextSchema.nullish(),
			namespace: WixReplyTextSchema.nullish(),
			jsonSchema: WixJsonValueSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			maxLimitBytes: WixReplyNumberSchema.nullish(),
			currentSizeBytes: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type DeleteUserDefinedFieldsResponse = z.infer<
	typeof DeleteUserDefinedFieldsResponseSchema
>;

// ── media ──────────────────────────────────────────────────────────────────

const GenerateFileUploadUrlInputSchema = z.looseObject({
	...SiteScopeFields,
	fileName: z.string().optional(),
	// Wix requires `mimeType` on generate-file-upload-url.
	mimeType: z.string().min(1),
});
export type GenerateFileUploadUrlInput = z.infer<
	typeof GenerateFileUploadUrlInputSchema
>;
const GenerateFileUploadUrlResponseSchema = z.looseObject({
	uploadUrl: z.string().optional(),
});
export type GenerateFileUploadUrlResponse = z.infer<
	typeof GenerateFileUploadUrlResponseSchema
>;

const GenerateFilesDownloadUrlInputSchema = z.looseObject({
	...SiteScopeFields,
	fileIds: z.array(z.string()).min(1).max(1000),
});
export type GenerateFilesDownloadUrlInput = z.infer<
	typeof GenerateFilesDownloadUrlInputSchema
>;
const GenerateFilesDownloadUrlResponseSchema = z.looseObject({
	downloadUrl: z.string().optional(),
});
export type GenerateFilesDownloadUrlResponse = z.infer<
	typeof GenerateFilesDownloadUrlResponseSchema
>;

const ImportFileToMediaInputSchema = z.looseObject({
	...SiteScopeFields,
	displayName: z
		.string()
		.optional()
		.describe(
			'File name that appears in the Media Manager. The file name is truncated to 255 characters if longer',
		),
	externalInfo: z
		.looseObject({
			origin: z
				.string()
				.optional()
				.describe(
					"Identifier of the app or service that initiated the upload or import, for example your app's GUID",
				),
			externalIds: z
				.array(z.string())
				.optional()
				.describe(
					'IDs from your own system, for example the GUIDs of the entities the file belongs to',
				),
		})
		.optional(),
	filePath: z
		.string()
		.optional()
		.describe('Path to the folder where the file will be stored'),
	labels: z
		.array(z.string())
		.optional()
		.describe(
			'Labels assigned to media files that describe and categorize them',
		),
	mediaType: z
		.string()
		.optional()
		.describe(
			'One of: UNKNOWN, IMAGE, VIDEO, AUDIO, DOCUMENT, VECTOR, ARCHIVE, MODEL3D, OTHER',
		),
	mimeType: z.string().optional().describe('File mime type'),
	parentFolderId: z
		.string()
		.optional()
		.describe("GUID of the file's parent folder"),
	private: z
		.boolean()
		.optional()
		.describe(
			'Whether the file will be public or private. Learn more about private files',
		),
	url: z.string().describe('Publicly accessible external file URL'),
	urlHeaders: z
		.looseObject({})
		.optional()
		.describe('Optional headers that should be sent with the external URL'),
	urlParams: z
		.looseObject({})
		.optional()
		.describe('Optional parameters that should be sent with the external URL'),
});
export type ImportFileToMediaInput = z.infer<
	typeof ImportFileToMediaInputSchema
>;
const ImportFileToMediaResponseSchema = z.looseObject({
	file: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			displayName: WixReplyTextSchema.nullish(),
			url: WixReplyTextSchema.nullish(),
			parentFolderId: WixReplyTextSchema.nullish(),
			hash: WixReplyTextSchema.nullish(),
			sizeInBytes: WixReplyTextSchema.nullish(),
			private: z.boolean().nullish(),
			mediaType: WixReplyTextSchema.nullish(),
			media: z
				.looseObject({
					image: WixJsonValueSchema.nullish(),
					video: WixJsonValueSchema.nullish(),
					audio: WixJsonValueSchema.nullish(),
					document: WixJsonValueSchema.nullish(),
					vector: WixJsonValueSchema.nullish(),
					archive: WixJsonValueSchema.nullish(),
					model3d: WixJsonValueSchema.nullish(),
				})
				.nullish(),
			operationStatus: WixReplyTextSchema.nullish(),
			sourceUrl: WixReplyTextSchema.nullish(),
			thumbnailUrl: WixReplyTextSchema.nullish(),
			labels: z.array(WixReplyTextSchema).nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			siteId: WixReplyTextSchema.nullish(),
			state: WixReplyTextSchema.nullish(),
		})
		.nullish(),
});
export type ImportFileToMediaResponse = z.infer<
	typeof ImportFileToMediaResponseSchema
>;

// ── automations ────────────────────────────────────────────────────────────

const CancelAutomationEventInputSchema = z.looseObject({
	...SiteScopeFields,
	externalEntityId: z
		.string()
		.describe('GUID of the related resource in GUGUID format'),
	triggerKey: z
		.string()
		.describe(
			"Trigger key whose event you want to cancel. For example, 'form_submitted' or 'invoice_due'",
		),
});
export type CancelAutomationEventInput = z.infer<
	typeof CancelAutomationEventInputSchema
>;
const CancelAutomationEventResponseSchema = z.looseObject({});
export type CancelAutomationEventResponse = z.infer<
	typeof CancelAutomationEventResponseSchema
>;

const BulkUpdateStorageItemTagsInputSchema = z.looseObject({
	...SiteScopeFields,
	assignTags: z
		.looseObject({
			privateTags: z
				.looseObject({
					tagIds: z.array(z.string()).optional().describe('List of tag GUIDs'),
				})
				.optional()
				.describe('List of private tags'),
			publicTags: WixJsonValueSchema.optional().describe('List of public tags'),
		})
		.optional()
		.describe('Common object for tags'),
	storageItemIds: z
		.array(z.string())
		.describe('IDs of storage items to update'),
	unassignTags: z
		.looseObject({
			privateTags: WixJsonValueSchema.optional().describe(
				'List of private tags',
			),
			publicTags: WixJsonValueSchema.optional().describe('List of public tags'),
		})
		.optional()
		.describe('Common object for tags'),
});
export type BulkUpdateStorageItemTagsInput = z.infer<
	typeof BulkUpdateStorageItemTagsInputSchema
>;
const BulkUpdateStorageItemTagsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkUpdateStorageItemTagsResponse = z.infer<
	typeof BulkUpdateStorageItemTagsResponseSchema
>;

const BulkUpdateStorageItemTagsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	assignTags: z
		.looseObject({
			privateTags: z
				.looseObject({
					tagIds: z.array(z.string()).optional().describe('List of tag GUIDs'),
				})
				.optional()
				.describe('List of private tags'),
			publicTags: WixJsonValueSchema.optional().describe('List of public tags'),
		})
		.optional()
		.describe('Common object for tags'),
	filter: NonEmptyWixFilterSchema,
	unassignTags: z
		.looseObject({
			privateTags: WixJsonValueSchema.optional().describe(
				'List of private tags',
			),
			publicTags: WixJsonValueSchema.optional().describe('List of public tags'),
		})
		.optional()
		.describe('Common object for tags'),
});
export type BulkUpdateStorageItemTagsByFilterInput = z.infer<
	typeof BulkUpdateStorageItemTagsByFilterInputSchema
>;
const BulkUpdateStorageItemTagsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkUpdateStorageItemTagsByFilterResponse = z.infer<
	typeof BulkUpdateStorageItemTagsByFilterResponseSchema
>;

// ── community ──────────────────────────────────────────────────────────────

const CheckContentInputSchema = z.looseObject({
	...SiteScopeFields,
	content: z
		.looseObject({
			richContent: z
				.looseObject({ nodes: z.array(z.looseObject({})).optional() })
				.optional()
				.describe(
					'A Wix rich content document (Ricos): its nodes hold the paragraphs, images and so on',
				),
			plainText: z
				.string()
				.optional()
				.describe(
					"Content is plain text. Note: Only applicable when 'trigger' is the 'PATTERNS' type",
				),
			attributes: z
				.array(
					z.looseObject({
						name: z.string().optional().describe('Attribute name'),
						value: z.string().optional().describe('Attribute value'),
					}),
				)
				.optional()
				.describe('Content attributes'),
		})
		.optional()
		.describe('Content that can be moderated'),
	namespace: z.string().optional().describe('Namespace value'),
});
export type CheckContentInput = z.infer<typeof CheckContentInputSchema>;
const CheckContentResponseSchema = z.looseObject({
	violations: z
		.array(
			z.looseObject({
				ruleId: WixReplyTextSchema.nullish(),
				action: z.looseObject({ type: WixReplyTextSchema.nullish() }).nullish(),
			}),
		)
		.nullish(),
});
export type CheckContentResponse = z.infer<typeof CheckContentResponseSchema>;

const QueryModerationRulesInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryModerationRulesInput = z.infer<
	typeof QueryModerationRulesInputSchema
>;
const QueryModerationRulesResponseSchema = queryResponse(
	'rules',
	WixModerationRuleItemSchema,
);
export type QueryModerationRulesResponse = z.infer<
	typeof QueryModerationRulesResponseSchema
>;

const UpdateModerationRuleInputSchema = z.looseObject({
	...SiteScopeFields,
	rule: z.looseObject({
		id: z.string().describe('Rule GUID'),
		revision: z
			.string()
			.describe(
				'Revision number, which increments by 1 each time the rule is updated',
			),
		namespace: z
			.string()
			.optional()
			.describe('The app name and entity which the rule belongs to'),
		name: z.string().optional().describe('Rule name'),
		audience: z
			.looseObject({
				newMembersOptions: z
					.looseObject({
						durationInHours: z
							.number()
							.optional()
							.describe('For how many hours the member is new'),
					})
					.optional()
					.describe(
						"Options for new members. Note: This object is relevant only when 'type' is 'NEW_MEMBERS'",
					),
				type: z
					.string()
					.optional()
					.describe(
						'Audience type. One of: VISITORS, MEMBERS, MEMBERS_AND_VISITORS, NEW_MEMBERS',
					),
			})
			.optional()
			.describe('Audience to which the rule applies'),
		trigger: z
			.looseObject({
				patternsOptions: z
					.looseObject({
						words: z
							.array(z.string())
							.optional()
							.describe('List of words that can trigger a rule'),
						expressions: z
							.array(z.string())
							.optional()
							.describe('Regular expressions'),
					})
					.optional()
					.describe('Options for the patterns trigger'),
				contentFeaturesOptions: z
					.looseObject({
						videos: z
							.boolean()
							.optional()
							.describe('Whether the content contains videos'),
						images: z
							.boolean()
							.optional()
							.describe('Whether the content contains images'),
						links: z
							.boolean()
							.optional()
							.describe('Whether the content contains links'),
						attachments: z
							.boolean()
							.optional()
							.describe('Whether the content contains attachments or files'),
					})
					.optional()
					.describe('Options for the content features trigger'),
				attributeOptions: z
					.looseObject({
						name: z.string().optional().describe('Attribute name'),
						values: z.array(z.string()).optional().describe('Attribute values'),
					})
					.optional()
					.describe(
						'Options for the attributes trigger. You can only have 1 attribute per rule',
					),
				type: z
					.string()
					.optional()
					.describe(
						'Trigger type. One of: PATTERNS, CONTENT_FEATURES, ATTRIBUTE, ALWAYS',
					),
			})
			.optional()
			.describe('A condition that triggers the rule'),
		exemptions: z
			.looseObject({
				memberGroups: z
					.array(z.string())
					.optional()
					.describe('List of member groups'),
				memberIds: z
					.array(z.string())
					.optional()
					.describe('List of member GUIDs'),
			})
			.optional()
			.describe(
				"List of site members or groups to whom the rule doesn't apply",
			),
		action: z
			.looseObject({
				type: z
					.string()
					.optional()
					.describe(
						'Action type. One of: UNKNOWN_TYPE, REJECT, NEEDS_MANUAL_APPROVAL',
					),
			})
			.optional()
			.describe('What action should be taken after the rule is triggered'),
		enabled: z.boolean().optional().describe('Whether the rule is enabled'),
		extendedFields: z
			.looseObject({
				namespaces: z
					.looseObject({})
					.optional()
					.describe('Extended field data'),
			})
			.optional()
			.describe('Custom field data for the rule object'),
	}),
});
export type UpdateModerationRuleInput = z.infer<
	typeof UpdateModerationRuleInputSchema
>;
const UpdateModerationRuleResponseSchema = z.looseObject({
	rule: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			namespace: WixReplyTextSchema.nullish(),
			name: WixReplyTextSchema.nullish(),
			audience: z
				.looseObject({
					newMembersOptions: WixJsonValueSchema.nullish(),
					type: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			trigger: z
				.looseObject({
					patternsOptions: WixJsonValueSchema.nullish(),
					contentFeaturesOptions: WixJsonValueSchema.nullish(),
					attributeOptions: WixJsonValueSchema.nullish(),
					type: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			exemptions: z
				.looseObject({
					memberGroups: z.array(WixReplyTextSchema).nullish(),
					memberIds: z.array(WixReplyTextSchema).nullish(),
				})
				.nullish(),
			action: z.looseObject({ type: WixReplyTextSchema.nullish() }).nullish(),
			enabled: z.boolean().nullish(),
			extendedFields: z
				.looseObject({ namespaces: WixJsonValueSchema.nullish() })
				.nullish(),
		})
		.nullish(),
});
export type UpdateModerationRuleResponse = z.infer<
	typeof UpdateModerationRuleResponseSchema
>;

const ListGroupRequestsInputSchema = z.looseObject({
	...SiteScopeFields,
	limit: z
		.number()
		.optional()
		.describe("Number of items to load. Maximum '100'"),
	offset: z
		.number()
		.optional()
		.describe('Number of items to skip in the current sort order'),
});
export type ListGroupRequestsInput = z.infer<
	typeof ListGroupRequestsInputSchema
>;
const ListGroupRequestsResponseSchema = z.looseObject({
	groupRequests: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				group: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						slug: WixReplyTextSchema.nullish(),
						privacyStatus: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						description: WixReplyTextSchema.nullish(),
						teaser: WixReplyTextSchema.nullish(),
						memberTitle: WixReplyTextSchema.nullish(),
						coverImage: WixJsonValueSchema.nullish(),
						settings: WixJsonValueSchema.nullish(),
						membersCount: WixReplyNumberSchema.nullish(),
						ownerId: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						lastActivityDate: WixReplyTextSchema.nullish(),
					})
					.nullish(),
				status: WixReplyTextSchema.nullish(),
				requestDetails: z
					.looseObject({ rejectionReason: WixReplyTextSchema.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	metadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			offset: WixReplyNumberSchema.nullish(),
			total: WixReplyNumberSchema.nullish(),
			tooManyToCount: z.boolean().nullish(),
		})
		.nullish(),
});
export type ListGroupRequestsResponse = z.infer<
	typeof ListGroupRequestsResponseSchema
>;

const QueryGroupRequestsInputSchema = z.looseObject({
	...SiteScopeFields,
	...QueryOptionFields,
});
export type QueryGroupRequestsInput = z.infer<
	typeof QueryGroupRequestsInputSchema
>;
const QueryGroupRequestsResponseSchema = z.looseObject({
	groupRequests: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				group: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						slug: WixReplyTextSchema.nullish(),
						privacyStatus: WixReplyTextSchema.nullish(),
						name: WixReplyTextSchema.nullish(),
						description: WixReplyTextSchema.nullish(),
						teaser: WixReplyTextSchema.nullish(),
						memberTitle: WixReplyTextSchema.nullish(),
						coverImage: WixJsonValueSchema.nullish(),
						settings: WixJsonValueSchema.nullish(),
						membersCount: WixReplyNumberSchema.nullish(),
						ownerId: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						lastActivityDate: WixReplyTextSchema.nullish(),
					})
					.nullish(),
				status: WixReplyTextSchema.nullish(),
				requestDetails: z
					.looseObject({ rejectionReason: WixReplyTextSchema.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	metadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			offset: WixReplyNumberSchema.nullish(),
			total: WixReplyNumberSchema.nullish(),
			tooManyToCount: z.boolean().nullish(),
		})
		.nullish(),
});
export type QueryGroupRequestsResponse = z.infer<
	typeof QueryGroupRequestsResponseSchema
>;

const DeleteFaqCategoryInputSchema = z.looseObject({
	...SiteScopeFields,
	categoryId: z.string(),
});
export type DeleteFaqCategoryInput = z.infer<
	typeof DeleteFaqCategoryInputSchema
>;
const DeleteFaqCategoryResponseSchema = z.looseObject({});
export type DeleteFaqCategoryResponse = z.infer<
	typeof DeleteFaqCategoryResponseSchema
>;

const DeleteQuestionEntryInputSchema = z.looseObject({
	...SiteScopeFields,
	questionEntryId: z.string(),
});
export type DeleteQuestionEntryInput = z.infer<
	typeof DeleteQuestionEntryInputSchema
>;
const DeleteQuestionEntryResponseSchema = z.looseObject({});
export type DeleteQuestionEntryResponse = z.infer<
	typeof DeleteQuestionEntryResponseSchema
>;

const UpdateQuestionEntryLabelsInputSchema = z.looseObject({
	...SiteScopeFields,
	questionEntryId: z.string(),
	labels: z
		.array(
			z.looseObject({
				title: z.string().optional().describe('Label name'),
				sortOrder: z
					.number()
					.optional()
					.describe('Order of the question entry within the label'),
			}),
		)
		.optional()
		.describe('Labels to assign to the question entry'),
});
export type UpdateQuestionEntryLabelsInput = z.infer<
	typeof UpdateQuestionEntryLabelsInputSchema
>;
const UpdateQuestionEntryLabelsResponseSchema = z.looseObject({
	questionEntry: z
		.looseObject({
			draftjs: WixReplyTextSchema.nullish(),
			richContent: WixJsonValueSchema.nullish(),
			plainText: WixReplyTextSchema.nullish(),
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			question: WixReplyTextSchema.nullish(),
			labels: z
				.array(
					z.looseObject({
						title: WixReplyTextSchema.nullish(),
						sortOrder: WixReplyNumberSchema.nullish(),
					}),
				)
				.nullish(),
			sortOrder: WixReplyNumberSchema.nullish(),
			categoryId: WixReplyTextSchema.nullish(),
			slug: WixReplyTextSchema.nullish(),
			shareLink: WixReplyTextSchema.nullish(),
			extendedFields: z
				.looseObject({ namespaces: WixJsonValueSchema.nullish() })
				.nullish(),
		})
		.nullish(),
});
export type UpdateQuestionEntryLabelsResponse = z.infer<
	typeof UpdateQuestionEntryLabelsResponseSchema
>;

const UpdateReviewModerationStatusInputSchema = z.looseObject({
	...SiteScopeFields,
	reviewId: z.string(),
	status: z
		.string()
		.optional()
		.describe('One of: UNKNOWN_MODERATION_STATUS, APPROVED, REJECTED'),
});
export type UpdateReviewModerationStatusInput = z.infer<
	typeof UpdateReviewModerationStatusInputSchema
>;
const UpdateReviewModerationStatusResponseSchema = z.looseObject({
	review: z
		.looseObject({
			namespace: WixReplyTextSchema.nullish(),
			entityId: WixReplyTextSchema.nullish(),
			id: WixReplyTextSchema.nullish(),
			content: z
				.looseObject({
					title: WixReplyTextSchema.nullish(),
					body: WixReplyTextSchema.nullish(),
					media: z.array(WixJsonValueSchema).nullish(),
					rating: WixReplyNumberSchema.nullish(),
				})
				.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			author: z
				.looseObject({
					contactId: WixReplyTextSchema.nullish(),
					authorName: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			reply: z
				.looseObject({
					message: WixReplyTextSchema.nullish(),
					createdDate: WixReplyTextSchema.nullish(),
					updatedDate: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			foundHelpful: WixReplyNumberSchema.nullish(),
			foundUnhelpful: WixReplyNumberSchema.nullish(),
			helpfulness: WixReplyNumberSchema.nullish(),
			moderation: z
				.looseObject({
					moderationStatus: WixReplyTextSchema.nullish(),
					manuallyChanged: z.boolean().nullish(),
				})
				.nullish(),
			revision: WixReplyTextSchema.nullish(),
			verified: z.boolean().nullish(),
			origin: z
				.looseObject({
					type: WixReplyTextSchema.nullish(),
					appId: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			reviewDate: WixReplyTextSchema.nullish(),
			relevanceScore: WixReplyNumberSchema.nullish(),
			publishCount: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type UpdateReviewModerationStatusResponse = z.infer<
	typeof UpdateReviewModerationStatusResponseSchema
>;

const BulkUpdateReviewModerationStatusInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	status: z.string().optional().describe('One of: UNKNOWN, APPROVED, REJECTED'),
});
export type BulkUpdateReviewModerationStatusInput = z.infer<
	typeof BulkUpdateReviewModerationStatusInputSchema
>;
const BulkUpdateReviewModerationStatusResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkUpdateReviewModerationStatusResponse = z.infer<
	typeof BulkUpdateReviewModerationStatusResponseSchema
>;

// ── portfolio ──────────────────────────────────────────────────────────────

const DeleteProjectInputSchema = z.looseObject({
	...SiteScopeFields,
	projectId: z.string(),
});
export type DeleteProjectInput = z.infer<typeof DeleteProjectInputSchema>;
const DeleteProjectResponseSchema = z.looseObject({});
export type DeleteProjectResponse = z.infer<typeof DeleteProjectResponseSchema>;

const DeleteProjectItemInputSchema = z.looseObject({
	...SiteScopeFields,
	itemId: z.string(),
});
export type DeleteProjectItemInput = z.infer<
	typeof DeleteProjectItemInputSchema
>;
const DeleteProjectItemResponseSchema = z.looseObject({
	itemId: WixReplyTextSchema.nullish(),
});
export type DeleteProjectItemResponse = z.infer<
	typeof DeleteProjectItemResponseSchema
>;

// ── benefits ───────────────────────────────────────────────────────────────

const BulkDeleteBenefitItemsInputSchema = z.looseObject({
	...SiteScopeFields,
	itemIds: z.array(z.string()).describe('IDs of the benefit items to delete'),
});
export type BulkDeleteBenefitItemsInput = z.infer<
	typeof BulkDeleteBenefitItemsInputSchema
>;
const BulkDeleteBenefitItemsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						externalId: WixReplyTextSchema.nullish(),
						category: WixReplyTextSchema.nullish(),
						itemSetId: WixReplyTextSchema.nullish(),
						displayName: WixReplyTextSchema.nullish(),
						providerAppId: WixReplyTextSchema.nullish(),
						extendedFields: WixJsonValueSchema.nullish(),
						namespace: WixReplyTextSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteBenefitItemsResponse = z.infer<
	typeof BulkDeleteBenefitItemsResponseSchema
>;

const BulkDeleteBenefitItemsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
	namespace: z
		.string()
		.describe(
			'Namespace of the benefit items to delete. Only benefit items in this namespace are deleted',
		),
});
export type BulkDeleteBenefitItemsByFilterInput = z.infer<
	typeof BulkDeleteBenefitItemsByFilterInputSchema
>;
const BulkDeleteBenefitItemsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkDeleteBenefitItemsByFilterResponse = z.infer<
	typeof BulkDeleteBenefitItemsByFilterResponseSchema
>;

const BulkDeletePoolDefinitionsInputSchema = z.looseObject({
	...SiteScopeFields,
	cascade: z
		.string()
		.describe(
			'One of: UNKNOWN_CASCADE, NEXT_RENEWAL, IMMEDIATELY, FUTURE_PROVISIONS',
		),
	poolDefinitionIds: z
		.array(z.string())
		.describe('List of GUIDs of the pool definitions to delete'),
});
export type BulkDeletePoolDefinitionsInput = z.infer<
	typeof BulkDeletePoolDefinitionsInputSchema
>;
const BulkDeletePoolDefinitionsResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						revision: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
						displayName: WixReplyTextSchema.nullish(),
						programDefinitionIds: z.array(WixReplyTextSchema).nullish(),
						details: WixJsonValueSchema.nullish(),
						namespace: WixReplyTextSchema.nullish(),
						extendedFields: WixJsonValueSchema.nullish(),
						programDefinitions: z.array(WixJsonValueSchema).nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeletePoolDefinitionsResponse = z.infer<
	typeof BulkDeletePoolDefinitionsResponseSchema
>;

const DeleteProgramDefinitionInputSchema = z.looseObject({
	...SiteScopeFields,
	programDefinitionId: z.string(),
	cascadeType: z
		.string()
		.optional()
		.describe(
			'One of: UNKNOWN_CASCADE, NEXT_RENEWAL, IMMEDIATELY, FUTURE_PROVISIONS',
		),
});
export type DeleteProgramDefinitionInput = z.infer<
	typeof DeleteProgramDefinitionInputSchema
>;
const DeleteProgramDefinitionResponseSchema = z.looseObject({});
export type DeleteProgramDefinitionResponse = z.infer<
	typeof DeleteProgramDefinitionResponseSchema
>;

// ── multilingual ───────────────────────────────────────────────────────────

const BulkDeleteTranslationContentInputSchema = z.looseObject({
	...SiteScopeFields,
	contentIds: z
		.array(z.string())
		.describe('IDs of the translation content items to delete'),
});
export type BulkDeleteTranslationContentInput = z.infer<
	typeof BulkDeleteTranslationContentInputSchema
>;
const BulkDeleteTranslationContentResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkDeleteTranslationContentResponse = z.infer<
	typeof BulkDeleteTranslationContentResponseSchema
>;

const BulkUpdateTranslationContentByKeyInputSchema = z.looseObject({
	...SiteScopeFields,
	contents: z
		.array(
			z.looseObject({
				content: z
					.looseObject({
						schemaId: z.string().describe('Translation schema GUID'),
						entityId: z
							.string()
							.describe(
								'A unique identifier defined by the app developer to differentiate translation content for various entities within the site',
							),
						locale: z.string().describe('Translation content locale'),
						fields: z
							.record(
								z.string(),
								z.looseObject({
									textValue: z.string().optional().describe('Plain text'),
									richContent: z
										.looseObject({
											nodes: z.array(z.looseObject({})).optional(),
										})
										.optional()
										.describe(
											'A Wix rich content document (Ricos): its nodes hold the paragraphs, images and so on',
										),
									image: z
										.looseObject({})
										.optional()
										.describe('Wix Media Manager image'),
									video: z
										.looseObject({})
										.optional()
										.describe('Wix Media Manager video'),
									document: z
										.looseObject({})
										.optional()
										.describe('Wix Media Manager document'),
									published: z
										.boolean()
										.optional()
										.describe(
											'Whether to publish the translation content to the live site, making it visible to site visitors',
										),
									updatedBy: z
										.string()
										.optional()
										.describe(
											'Required. The source that updated the translation content. One of: UNKNOWN_UPDATER_IDENTITY, USER, EXTERNAL_APP, MACHINE',
										),
								}),
							)
							.optional()
							.describe('List of fields for the translation content'),
						parentEntityId: z
							.string()
							.optional()
							.describe('A reference to the parent content'),
					})
					.describe('Translation content to update'),
			}),
		)
		.describe('Translation content items to update'),
	forceFieldsTimestampUpdate: z
		.boolean()
		.optional()
		.describe(
			'If true each field updated in fields map will also update the timestamp fields even if the field value is not changed, otherwise the timestamp fields',
		),
	returnEntity: z
		.boolean()
		.optional()
		.describe(
			'Whether to include the created translation content items in the response',
		),
});
export type BulkUpdateTranslationContentByKeyInput = z.infer<
	typeof BulkUpdateTranslationContentByKeyInputSchema
>;
const BulkUpdateTranslationContentByKeyResponseSchema = z.looseObject({
	results: z
		.array(
			z.looseObject({
				itemMetadata: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						originalIndex: WixReplyNumberSchema.nullish(),
						success: z.boolean().nullish(),
						error: WixJsonValueSchema.nullish(),
					})
					.nullish(),
				item: z
					.looseObject({
						id: WixReplyTextSchema.nullish(),
						schemaId: WixReplyTextSchema.nullish(),
						entityId: WixReplyTextSchema.nullish(),
						locale: WixReplyTextSchema.nullish(),
						fields: z.record(z.string(), WixJsonValueSchema).nullish(),
						parentEntityId: WixReplyTextSchema.nullish(),
						publishStatus: WixReplyTextSchema.nullish(),
						previewField: WixReplyTextSchema.nullish(),
						createdDate: WixReplyTextSchema.nullish(),
						updatedDate: WixReplyTextSchema.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	bulkActionMetadata: z
		.looseObject({
			totalSuccesses: WixReplyNumberSchema.nullish(),
			totalFailures: WixReplyNumberSchema.nullish(),
			undetailedFailures: WixReplyNumberSchema.nullish(),
		})
		.nullish(),
});
export type BulkUpdateTranslationContentByKeyResponse = z.infer<
	typeof BulkUpdateTranslationContentByKeyResponseSchema
>;

// ── system ─────────────────────────────────────────────────────────────────

const GetAppInstanceInputSchema = z.looseObject({ ...SiteScopeFields });
export type GetAppInstanceInput = z.infer<typeof GetAppInstanceInputSchema>;
const GetAppInstanceResponseSchema = z.looseObject({
	instanceId: z.string().optional(),
	appId: z.string().optional(),
	siteId: z.string().optional(),
});
export type GetAppInstanceResponse = z.infer<
	typeof GetAppInstanceResponseSchema
>;

const ListAppPermissionsInputSchema = z.looseObject({
	...SiteScopeFields,
	appId: z
		.string()
		.describe(
			"App GUID. You can find the app GUID on the Home page in the app's dashboard",
		),
	consistent: z
		.boolean()
		.optional()
		.describe('Whether to retrieve the most recent permissions information'),
	paging: z
		.looseObject({
			limit: z
				.number()
				.optional()
				.describe('Maximum number of items to return in the results'),
			cursor: z
				.string()
				.optional()
				.describe(
					'Pointer to the next or previous page in the list of results',
				),
		})
		.optional(),
});
export type ListAppPermissionsInput = z.infer<
	typeof ListAppPermissionsInputSchema
>;
const ListAppPermissionsResponseSchema = z.looseObject({
	appPermissions: z
		.array(
			z.looseObject({
				appId: WixReplyTextSchema.nullish(),
				permission: z
					.looseObject({ permissionId: WixReplyTextSchema.nullish() })
					.nullish(),
				createdDate: WixReplyTextSchema.nullish(),
				updatedDate: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
	pagingMetadata: z
		.looseObject({
			count: WixReplyNumberSchema.nullish(),
			cursors: z
				.looseObject({
					next: WixReplyTextSchema.nullish(),
					prev: WixReplyTextSchema.nullish(),
				})
				.nullish(),
			hasNext: z.boolean().nullish(),
		})
		.nullish(),
});
export type ListAppPermissionsResponse = z.infer<
	typeof ListAppPermissionsResponseSchema
>;

const ListAppPlansByAppIdInputSchema = z.looseObject({
	...SiteScopeFields,
	appIds: z.string().describe('One app ID. Wix refuses several in this call'),
});
export type ListAppPlansByAppIdInput = z.infer<
	typeof ListAppPlansByAppIdInputSchema
>;
const ListAppPlansByAppIdResponseSchema = z.looseObject({
	taxSettings: z
		.looseObject({
			showPriceWithTax: z.boolean().nullish(),
			percentage: WixReplyTextSchema.nullish(),
			taxType: WixReplyTextSchema.nullish(),
		})
		.nullish(),
	currency: WixReplyTextSchema.nullish(),
	currencySymbol: WixReplyTextSchema.nullish(),
	appPlans: z
		.array(
			z.looseObject({
				id: WixReplyTextSchema.nullish(),
				plans: z
					.array(
						z.looseObject({
							id: WixReplyTextSchema.nullish(),
							vendorId: WixReplyTextSchema.nullish(),
							name: WixReplyTextSchema.nullish(),
							benefits: z.array(WixReplyTextSchema).nullish(),
							prices: z.array(WixJsonValueSchema).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export type ListAppPlansByAppIdResponse = z.infer<
	typeof ListAppPlansByAppIdResponseSchema
>;

const GetPurchaseHistoryInputSchema = z.looseObject({ ...SiteScopeFields });
export type GetPurchaseHistoryInput = z.infer<
	typeof GetPurchaseHistoryInputSchema
>;
const GetPurchaseHistoryResponseSchema = z.looseObject({
	purchases: z
		.array(
			z.looseObject({
				productId: WixReplyTextSchema.nullish(),
				price: WixReplyTextSchema.nullish(),
				currency: WixReplyTextSchema.nullish(),
				billingCycle: WixReplyTextSchema.nullish(),
				dateCreated: WixReplyTextSchema.nullish(),
			}),
		)
		.nullish(),
});
export type GetPurchaseHistoryResponse = z.infer<
	typeof GetPurchaseHistoryResponseSchema
>;

const DeleteSecretInputSchema = z.looseObject({
	...SiteScopeFields,
	id: z.string(),
});
export type DeleteSecretInput = z.infer<typeof DeleteSecretInputSchema>;
const DeleteSecretResponseSchema = z.looseObject({});
export type DeleteSecretResponse = z.infer<typeof DeleteSecretResponseSchema>;

const DeleteUserFavoriteInputSchema = z.looseObject({
	...SiteScopeFields,
	favoriteId: z.string(),
});
export type DeleteUserFavoriteInput = z.infer<
	typeof DeleteUserFavoriteInputSchema
>;
const DeleteUserFavoriteResponseSchema = z.looseObject({
	favoriteList: z
		.looseObject({
			id: WixReplyTextSchema.nullish(),
			revision: WixReplyTextSchema.nullish(),
			createdDate: WixReplyTextSchema.nullish(),
			updatedDate: WixReplyTextSchema.nullish(),
			favorites: z
				.array(
					z.looseObject({
						id: WixReplyTextSchema.nullish(),
						pageId: WixReplyTextSchema.nullish(),
						relativeUrl: WixReplyTextSchema.nullish(),
						title: WixReplyTextSchema.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export type DeleteUserFavoriteResponse = z.infer<
	typeof DeleteUserFavoriteResponseSchema
>;

const BulkDeleteReportsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	filter: NonEmptyWixFilterSchema,
});
export type BulkDeleteReportsByFilterInput = z.infer<
	typeof BulkDeleteReportsByFilterInputSchema
>;
const BulkDeleteReportsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type BulkDeleteReportsByFilterResponse = z.infer<
	typeof BulkDeleteReportsByFilterResponseSchema
>;

const UpdateOperationGroupTagsByFilterInputSchema = z.looseObject({
	...SiteScopeFields,
	assignTags: z
		.looseObject({
			privateTags: z
				.looseObject({
					tagIds: z.array(z.string()).optional().describe('List of tag GUIDs'),
				})
				.optional()
				.describe(
					'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
				),
			tags: WixJsonValueSchema.optional().describe(
				'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
			),
		})
		.optional()
		.describe('Common object for tags'),
	filter: NonEmptyWixFilterSchema,
	unassignTags: z
		.looseObject({
			privateTags: WixJsonValueSchema.optional().describe(
				'Tags that require an additional permission in order to access them, normally not given to site members or visitors',
			),
			tags: WixJsonValueSchema.optional().describe(
				'Tags that are exposed to anyone who has access to the labeled entity itself, including site members and visitors',
			),
		})
		.optional()
		.describe('Common object for tags'),
});
export type UpdateOperationGroupTagsByFilterInput = z.infer<
	typeof UpdateOperationGroupTagsByFilterInputSchema
>;
const UpdateOperationGroupTagsByFilterResponseSchema = z.looseObject({
	jobId: WixReplyTextSchema.nullish(),
});
export type UpdateOperationGroupTagsByFilterResponse = z.infer<
	typeof UpdateOperationGroupTagsByFilterResponseSchema
>;

// ── maps ───────────────────────────────────────────────────────────────────

export const WixEndpointInputSchemas = {
	queryContacts: QueryContactsInputSchema,
	listContacts: ListContactsInputSchema,
	bulkUpdateContacts: BulkUpdateContactsInputSchema,
	addContactLabels: AddContactLabelsInputSchema,
	unlabelContact: UnlabelContactInputSchema,
	listContactsFacets: ListContactsFacetsInputSchema,
	queryContactsFacets: QueryContactsFacetsInputSchema,
	searchProducts: SearchProductsInputSchema,
	queryInventoryItems: QueryInventoryItemsInputSchema,
	bulkDeleteProducts: BulkDeleteProductsInputSchema,
	bulkDeleteInventoryItems: BulkDeleteInventoryItemsInputSchema,
	bulkDeleteBrands: BulkDeleteBrandsInputSchema,
	bulkGetOrCreateBrands: BulkGetOrCreateBrandsInputSchema,
	bulkUpdateProductsByFilter: BulkUpdateProductsByFilterInputSchema,
	bulkUpdateInventoryItemsByFilter: BulkUpdateInventoryItemsByFilterInputSchema,
	bulkUpdateCustomizations: BulkUpdateCustomizationsInputSchema,
	bulkCreateProductsWithInventory: BulkCreateProductsWithInventoryInputSchema,
	bulkRemoveInfoSectionsByFilter: BulkRemoveInfoSectionsByFilterInputSchema,
	deleteCustomization: DeleteCustomizationInputSchema,
	deleteInfoSection: DeleteInfoSectionInputSchema,
	deleteProductOptions: DeleteProductOptionsInputSchema,
	setCustomizationChoices: SetCustomizationChoicesInputSchema,
	updateInventoryVariants: UpdateInventoryVariantsInputSchema,
	getCollectionBySlug: GetCollectionBySlugInputSchema,
	listCurrencies: ListCurrenciesInputSchema,
	queryCoupons: QueryCouponsInputSchema,
	deleteBackInStockNotification: DeleteBackInStockNotificationInputSchema,
	queryEcomOrders: QueryEcomOrdersInputSchema,
	bulkUpdateOrders: BulkUpdateOrdersInputSchema,
	bulkUpdateOrderTags: BulkUpdateOrderTagsInputSchema,
	removeTipFromOrder: RemoveTipFromOrderInputSchema,
	bulkDeleteAbandonedCheckouts: BulkDeleteAbandonedCheckoutsInputSchema,
	listInvoicesByOrderIds: ListInvoicesByOrderIdsInputSchema,
	createOrderFulfillment: CreateOrderFulfillmentInputSchema,
	updateOrderFulfillment: UpdateOrderFulfillmentInputSchema,
	listOrderFulfillments: ListOrderFulfillmentsInputSchema,
	getOrder: GetOrderInputSchema,
	updateOrder: UpdateOrderInputSchema,
	cancelOrder: CancelOrderInputSchema,
	addOrderActivities: AddOrderActivitiesInputSchema,
	deleteOrderFulfillment: DeleteOrderFulfillmentInputSchema,
	bulkCreateOrderFulfillments: BulkCreateOrderFulfillmentsInputSchema,
	listFulfillmentsByOrderIds: ListFulfillmentsByOrderIdsInputSchema,
	listOrderTransactions: ListOrderTransactionsInputSchema,
	listTransactionsByOrderIds: ListTransactionsByOrderIdsInputSchema,
	addOrderPayments: AddOrderPaymentsInputSchema,
	updateOrderPaymentStatus: UpdateOrderPaymentStatusInputSchema,
	getOrderRefundability: GetOrderRefundabilityInputSchema,
	calculateOrderRefund: CalculateOrderRefundInputSchema,
	refundOrderPayments: RefundOrderPaymentsInputSchema,
	getStoreProduct: GetStoreProductInputSchema,
	createStoreProduct: CreateStoreProductInputSchema,
	updateStoreProduct: UpdateStoreProductInputSchema,
	deleteStoreProduct: DeleteStoreProductInputSchema,
	updateInventoryItem: UpdateInventoryItemInputSchema,
	bulkUpdateInventoryItems: BulkUpdateInventoryItemsInputSchema,
	bulkIncrementInventoryItems: BulkIncrementInventoryItemsInputSchema,
	bulkDecrementInventoryItems: BulkDecrementInventoryItemsInputSchema,
	queryBookingsCategories: QueryBookingsCategoriesInputSchema,
	deleteBookingsService: DeleteBookingsServiceInputSchema,
	bulkDeleteBookingsServices: BulkDeleteBookingsServicesInputSchema,
	bulkDeleteBookingsServicesByFilter:
		BulkDeleteBookingsServicesByFilterInputSchema,
	deleteBookingsAddOnGroup: DeleteBookingsAddOnGroupInputSchema,
	queryExtendedBookings: QueryExtendedBookingsInputSchema,
	countExtendedBookings: CountExtendedBookingsInputSchema,
	updateStaffMemberTagsByFilter: UpdateStaffMemberTagsByFilterInputSchema,
	getMember: GetMemberInputSchema,
	getMemberPrivacySettings: GetMemberPrivacySettingsInputSchema,
	getMembersCustomFieldApplications:
		GetMembersCustomFieldApplicationsInputSchema,
	getRolesCustomFieldApplications: GetRolesCustomFieldApplicationsInputSchema,
	getRolesInfo: GetRolesInfoInputSchema,
	listMembersCustomFields: ListMembersCustomFieldsInputSchema,
	listMemberFollowing: ListMemberFollowingInputSchema,
	listMyMemberFollowers: ListMyMemberFollowersInputSchema,
	registerMemberV2: RegisterMemberV2InputSchema,
	logoutMember: LogoutMemberInputSchema,
	sendMemberRecoveryEmail: SendMemberRecoveryEmailInputSchema,
	getSiteProperties: GetSitePropertiesInputSchema,
	updateBusinessContact: UpdateBusinessContactInputSchema,
	updateBusinessProfile: UpdateBusinessProfileInputSchema,
	updateBusinessSchedule: UpdateBusinessScheduleInputSchema,
	updateLocaleSettings: UpdateLocaleSettingsInputSchema,
	checkDomainAvailability: CheckDomainAvailabilityInputSchema,
	getFolderBySite: GetFolderBySiteInputSchema,
	querySiteFolders: QuerySiteFoldersInputSchema,
	queryLocations: QueryLocationsInputSchema,
	getSitePluginsPlacementStatus: GetSitePluginsPlacementStatusInputSchema,
	listEmailCampaigns: ListEmailCampaignsInputSchema,
	getSenderDetails: GetSenderDetailsInputSchema,
	deleteSenderDetails: DeleteSenderDetailsInputSchema,
	deleteSenderEmail: DeleteSenderEmailInputSchema,
	updateReferralProgram: UpdateReferralProgramInputSchema,
	getCurrentMemberCoupons: GetCurrentMemberCouponsInputSchema,
	deleteLoyaltyCoupon: DeleteLoyaltyCouponInputSchema,
	enablePointsExpiration: EnablePointsExpirationInputSchema,
	queryLoyaltyCheckoutDiscounts: QueryLoyaltyCheckoutDiscountsInputSchema,
	bulkDeleteFormSchemas: BulkDeleteFormSchemasInputSchema,
	queryDeletedForms: QueryDeletedFormsInputSchema,
	queryFormSubmissionsByNamespace: QueryFormSubmissionsByNamespaceInputSchema,
	queryFormsFormSubmissions: QueryFormsFormSubmissionsInputSchema,
	removeDeletedFields: RemoveDeletedFieldsInputSchema,
	findEvent: FindEventInputSchema,
	bulkDeleteRsvpsByFilter: BulkDeleteRsvpsByFilterInputSchema,
	bulkDeleteTicketDefinitions: BulkDeleteTicketDefinitionsInputSchema,
	deleteTicketCheckIn: DeleteTicketCheckInInputSchema,
	deleteTicketReservation: DeleteTicketReservationInputSchema,
	deleteScheduleItem: DeleteScheduleItemInputSchema,
	deleteScheduleBookmark: DeleteScheduleBookmarkInputSchema,
	discardDraftSchedule: DiscardDraftScheduleInputSchema,
	publishDraftSchedule: PublishDraftScheduleInputSchema,
	rescheduleDraftSchedule: RescheduleDraftScheduleInputSchema,
	bulkUnassignEventsFromCategories: BulkUnassignEventsFromCategoriesInputSchema,
	deleteRestaurantMenu: DeleteRestaurantMenuInputSchema,
	bulkDeleteMenuModifiers: BulkDeleteMenuModifiersInputSchema,
	bulkDeleteMenuVariants: BulkDeleteMenuVariantsInputSchema,
	listRestaurantCatalogs: ListRestaurantCatalogsInputSchema,
	bulkDeleteNotificationRecipients: BulkDeleteNotificationRecipientsInputSchema,
	deleteServiceFeeRule: DeleteServiceFeeRuleInputSchema,
	calculateFirstAvailableSlots: CalculateFirstAvailableSlotsInputSchema,
	bulkDeleteBillableItems: BulkDeleteBillableItemsInputSchema,
	bulkUpdateBillableItems: BulkUpdateBillableItemsInputSchema,
	createTaxRegion: CreateTaxRegionInputSchema,
	listDefaultTaxGroups: ListDefaultTaxGroupsInputSchema,
	listDefaultTaxGroupsByAppIds: ListDefaultTaxGroupsByAppIdsInputSchema,
	listManualTaxMappings: ListManualTaxMappingsInputSchema,
	queryManualTaxMappings: QueryManualTaxMappingsInputSchema,
	queryTaxGroups: QueryTaxGroupsInputSchema,
	deleteReceiptPreset: DeleteReceiptPresetInputSchema,
	setDefaultReceiptPreset: SetDefaultReceiptPresetInputSchema,
	updateReceiptPreset: UpdateReceiptPresetInputSchema,
	addSpecialPermissions: AddSpecialPermissionsInputSchema,
	cancelBackgroundTask: CancelBackgroundTaskInputSchema,
	deleteDataCollectionField: DeleteDataCollectionFieldInputSchema,
	deleteUserDefinedFields: DeleteUserDefinedFieldsInputSchema,
	generateFileUploadUrl: GenerateFileUploadUrlInputSchema,
	generateFilesDownloadUrl: GenerateFilesDownloadUrlInputSchema,
	importFileToMedia: ImportFileToMediaInputSchema,
	cancelAutomationEvent: CancelAutomationEventInputSchema,
	bulkUpdateStorageItemTags: BulkUpdateStorageItemTagsInputSchema,
	bulkUpdateStorageItemTagsByFilter:
		BulkUpdateStorageItemTagsByFilterInputSchema,
	checkContent: CheckContentInputSchema,
	queryModerationRules: QueryModerationRulesInputSchema,
	updateModerationRule: UpdateModerationRuleInputSchema,
	listGroupRequests: ListGroupRequestsInputSchema,
	queryGroupRequests: QueryGroupRequestsInputSchema,
	deleteFaqCategory: DeleteFaqCategoryInputSchema,
	deleteQuestionEntry: DeleteQuestionEntryInputSchema,
	updateQuestionEntryLabels: UpdateQuestionEntryLabelsInputSchema,
	updateReviewModerationStatus: UpdateReviewModerationStatusInputSchema,
	bulkUpdateReviewModerationStatus: BulkUpdateReviewModerationStatusInputSchema,
	deleteProject: DeleteProjectInputSchema,
	deleteProjectItem: DeleteProjectItemInputSchema,
	bulkDeleteBenefitItems: BulkDeleteBenefitItemsInputSchema,
	bulkDeleteBenefitItemsByFilter: BulkDeleteBenefitItemsByFilterInputSchema,
	bulkDeletePoolDefinitions: BulkDeletePoolDefinitionsInputSchema,
	deleteProgramDefinition: DeleteProgramDefinitionInputSchema,
	bulkDeleteTranslationContent: BulkDeleteTranslationContentInputSchema,
	bulkUpdateTranslationContentByKey:
		BulkUpdateTranslationContentByKeyInputSchema,
	getAppInstance: GetAppInstanceInputSchema,
	listAppPermissions: ListAppPermissionsInputSchema,
	listAppPlansByAppId: ListAppPlansByAppIdInputSchema,
	getPurchaseHistory: GetPurchaseHistoryInputSchema,
	deleteSecret: DeleteSecretInputSchema,
	deleteUserFavorite: DeleteUserFavoriteInputSchema,
	bulkDeleteReportsByFilter: BulkDeleteReportsByFilterInputSchema,
	updateOperationGroupTagsByFilter: UpdateOperationGroupTagsByFilterInputSchema,
} as const;

export const WixEndpointOutputSchemas = {
	queryContacts: QueryContactsResponseSchema,
	listContacts: ListContactsResponseSchema,
	bulkUpdateContacts: BulkUpdateContactsResponseSchema,
	addContactLabels: AddContactLabelsResponseSchema,
	unlabelContact: UnlabelContactResponseSchema,
	listContactsFacets: ListContactsFacetsResponseSchema,
	queryContactsFacets: QueryContactsFacetsResponseSchema,
	searchProducts: SearchProductsResponseSchema,
	queryInventoryItems: QueryInventoryItemsResponseSchema,
	bulkDeleteProducts: BulkDeleteProductsResponseSchema,
	bulkDeleteInventoryItems: BulkDeleteInventoryItemsResponseSchema,
	bulkDeleteBrands: BulkDeleteBrandsResponseSchema,
	bulkGetOrCreateBrands: BulkGetOrCreateBrandsResponseSchema,
	bulkUpdateProductsByFilter: BulkUpdateProductsByFilterResponseSchema,
	bulkUpdateInventoryItemsByFilter:
		BulkUpdateInventoryItemsByFilterResponseSchema,
	bulkUpdateCustomizations: BulkUpdateCustomizationsResponseSchema,
	bulkCreateProductsWithInventory:
		BulkCreateProductsWithInventoryResponseSchema,
	bulkRemoveInfoSectionsByFilter: BulkRemoveInfoSectionsByFilterResponseSchema,
	deleteCustomization: DeleteCustomizationResponseSchema,
	deleteInfoSection: DeleteInfoSectionResponseSchema,
	deleteProductOptions: DeleteProductOptionsResponseSchema,
	setCustomizationChoices: SetCustomizationChoicesResponseSchema,
	updateInventoryVariants: UpdateInventoryVariantsResponseSchema,
	getCollectionBySlug: GetCollectionBySlugResponseSchema,
	listCurrencies: ListCurrenciesResponseSchema,
	queryCoupons: QueryCouponsResponseSchema,
	deleteBackInStockNotification: DeleteBackInStockNotificationResponseSchema,
	queryEcomOrders: QueryEcomOrdersResponseSchema,
	bulkUpdateOrders: BulkUpdateOrdersResponseSchema,
	bulkUpdateOrderTags: BulkUpdateOrderTagsResponseSchema,
	removeTipFromOrder: RemoveTipFromOrderResponseSchema,
	bulkDeleteAbandonedCheckouts: BulkDeleteAbandonedCheckoutsResponseSchema,
	listInvoicesByOrderIds: ListInvoicesByOrderIdsResponseSchema,
	createOrderFulfillment: CreateOrderFulfillmentResponseSchema,
	updateOrderFulfillment: UpdateOrderFulfillmentResponseSchema,
	listOrderFulfillments: ListOrderFulfillmentsResponseSchema,
	getOrder: GetOrderResponseSchema,
	updateOrder: UpdateOrderResponseSchema,
	cancelOrder: CancelOrderResponseSchema,
	addOrderActivities: AddOrderActivitiesResponseSchema,
	deleteOrderFulfillment: DeleteOrderFulfillmentResponseSchema,
	bulkCreateOrderFulfillments: BulkCreateOrderFulfillmentsResponseSchema,
	listFulfillmentsByOrderIds: ListFulfillmentsByOrderIdsResponseSchema,
	listOrderTransactions: ListOrderTransactionsResponseSchema,
	listTransactionsByOrderIds: ListTransactionsByOrderIdsResponseSchema,
	addOrderPayments: AddOrderPaymentsResponseSchema,
	updateOrderPaymentStatus: UpdateOrderPaymentStatusResponseSchema,
	getOrderRefundability: GetOrderRefundabilityResponseSchema,
	calculateOrderRefund: CalculateOrderRefundResponseSchema,
	refundOrderPayments: RefundOrderPaymentsResponseSchema,
	getStoreProduct: GetStoreProductResponseSchema,
	createStoreProduct: CreateStoreProductResponseSchema,
	updateStoreProduct: UpdateStoreProductResponseSchema,
	deleteStoreProduct: DeleteStoreProductResponseSchema,
	updateInventoryItem: UpdateInventoryItemResponseSchema,
	bulkUpdateInventoryItems: BulkUpdateInventoryItemsResponseSchema,
	bulkIncrementInventoryItems: BulkIncrementInventoryItemsResponseSchema,
	bulkDecrementInventoryItems: BulkDecrementInventoryItemsResponseSchema,
	queryBookingsCategories: QueryBookingsCategoriesResponseSchema,
	deleteBookingsService: DeleteBookingsServiceResponseSchema,
	bulkDeleteBookingsServices: BulkDeleteBookingsServicesResponseSchema,
	bulkDeleteBookingsServicesByFilter:
		BulkDeleteBookingsServicesByFilterResponseSchema,
	deleteBookingsAddOnGroup: DeleteBookingsAddOnGroupResponseSchema,
	queryExtendedBookings: QueryExtendedBookingsResponseSchema,
	countExtendedBookings: CountExtendedBookingsResponseSchema,
	updateStaffMemberTagsByFilter: UpdateStaffMemberTagsByFilterResponseSchema,
	getMember: GetMemberResponseSchema,
	getMemberPrivacySettings: GetMemberPrivacySettingsResponseSchema,
	getMembersCustomFieldApplications:
		GetMembersCustomFieldApplicationsResponseSchema,
	getRolesCustomFieldApplications:
		GetRolesCustomFieldApplicationsResponseSchema,
	getRolesInfo: GetRolesInfoResponseSchema,
	listMembersCustomFields: ListMembersCustomFieldsResponseSchema,
	listMemberFollowing: ListMemberFollowingResponseSchema,
	listMyMemberFollowers: ListMyMemberFollowersResponseSchema,
	registerMemberV2: RegisterMemberV2ResponseSchema,
	logoutMember: LogoutMemberResponseSchema,
	sendMemberRecoveryEmail: SendMemberRecoveryEmailResponseSchema,
	getSiteProperties: GetSitePropertiesResponseSchema,
	updateBusinessContact: UpdateBusinessContactResponseSchema,
	updateBusinessProfile: UpdateBusinessProfileResponseSchema,
	updateBusinessSchedule: UpdateBusinessScheduleResponseSchema,
	updateLocaleSettings: UpdateLocaleSettingsResponseSchema,
	checkDomainAvailability: CheckDomainAvailabilityResponseSchema,
	getFolderBySite: GetFolderBySiteResponseSchema,
	querySiteFolders: QuerySiteFoldersResponseSchema,
	queryLocations: QueryLocationsResponseSchema,
	getSitePluginsPlacementStatus: GetSitePluginsPlacementStatusResponseSchema,
	listEmailCampaigns: ListEmailCampaignsResponseSchema,
	getSenderDetails: GetSenderDetailsResponseSchema,
	deleteSenderDetails: DeleteSenderDetailsResponseSchema,
	deleteSenderEmail: DeleteSenderEmailResponseSchema,
	updateReferralProgram: UpdateReferralProgramResponseSchema,
	getCurrentMemberCoupons: GetCurrentMemberCouponsResponseSchema,
	deleteLoyaltyCoupon: DeleteLoyaltyCouponResponseSchema,
	enablePointsExpiration: EnablePointsExpirationResponseSchema,
	queryLoyaltyCheckoutDiscounts: QueryLoyaltyCheckoutDiscountsResponseSchema,
	bulkDeleteFormSchemas: BulkDeleteFormSchemasResponseSchema,
	queryDeletedForms: QueryDeletedFormsResponseSchema,
	queryFormSubmissionsByNamespace:
		QueryFormSubmissionsByNamespaceResponseSchema,
	queryFormsFormSubmissions: QueryFormsFormSubmissionsResponseSchema,
	removeDeletedFields: RemoveDeletedFieldsResponseSchema,
	findEvent: FindEventResponseSchema,
	bulkDeleteRsvpsByFilter: BulkDeleteRsvpsByFilterResponseSchema,
	bulkDeleteTicketDefinitions: BulkDeleteTicketDefinitionsResponseSchema,
	deleteTicketCheckIn: DeleteTicketCheckInResponseSchema,
	deleteTicketReservation: DeleteTicketReservationResponseSchema,
	deleteScheduleItem: DeleteScheduleItemResponseSchema,
	deleteScheduleBookmark: DeleteScheduleBookmarkResponseSchema,
	discardDraftSchedule: DiscardDraftScheduleResponseSchema,
	publishDraftSchedule: PublishDraftScheduleResponseSchema,
	rescheduleDraftSchedule: RescheduleDraftScheduleResponseSchema,
	bulkUnassignEventsFromCategories:
		BulkUnassignEventsFromCategoriesResponseSchema,
	deleteRestaurantMenu: DeleteRestaurantMenuResponseSchema,
	bulkDeleteMenuModifiers: BulkDeleteMenuModifiersResponseSchema,
	bulkDeleteMenuVariants: BulkDeleteMenuVariantsResponseSchema,
	listRestaurantCatalogs: ListRestaurantCatalogsResponseSchema,
	bulkDeleteNotificationRecipients:
		BulkDeleteNotificationRecipientsResponseSchema,
	deleteServiceFeeRule: DeleteServiceFeeRuleResponseSchema,
	calculateFirstAvailableSlots: CalculateFirstAvailableSlotsResponseSchema,
	bulkDeleteBillableItems: BulkDeleteBillableItemsResponseSchema,
	bulkUpdateBillableItems: BulkUpdateBillableItemsResponseSchema,
	createTaxRegion: CreateTaxRegionResponseSchema,
	listDefaultTaxGroups: ListDefaultTaxGroupsResponseSchema,
	listDefaultTaxGroupsByAppIds: ListDefaultTaxGroupsByAppIdsResponseSchema,
	listManualTaxMappings: ListManualTaxMappingsResponseSchema,
	queryManualTaxMappings: QueryManualTaxMappingsResponseSchema,
	queryTaxGroups: QueryTaxGroupsResponseSchema,
	deleteReceiptPreset: DeleteReceiptPresetResponseSchema,
	setDefaultReceiptPreset: SetDefaultReceiptPresetResponseSchema,
	updateReceiptPreset: UpdateReceiptPresetResponseSchema,
	addSpecialPermissions: AddSpecialPermissionsResponseSchema,
	cancelBackgroundTask: CancelBackgroundTaskResponseSchema,
	deleteDataCollectionField: DeleteDataCollectionFieldResponseSchema,
	deleteUserDefinedFields: DeleteUserDefinedFieldsResponseSchema,
	generateFileUploadUrl: GenerateFileUploadUrlResponseSchema,
	generateFilesDownloadUrl: GenerateFilesDownloadUrlResponseSchema,
	importFileToMedia: ImportFileToMediaResponseSchema,
	cancelAutomationEvent: CancelAutomationEventResponseSchema,
	bulkUpdateStorageItemTags: BulkUpdateStorageItemTagsResponseSchema,
	bulkUpdateStorageItemTagsByFilter:
		BulkUpdateStorageItemTagsByFilterResponseSchema,
	checkContent: CheckContentResponseSchema,
	queryModerationRules: QueryModerationRulesResponseSchema,
	updateModerationRule: UpdateModerationRuleResponseSchema,
	listGroupRequests: ListGroupRequestsResponseSchema,
	queryGroupRequests: QueryGroupRequestsResponseSchema,
	deleteFaqCategory: DeleteFaqCategoryResponseSchema,
	deleteQuestionEntry: DeleteQuestionEntryResponseSchema,
	updateQuestionEntryLabels: UpdateQuestionEntryLabelsResponseSchema,
	updateReviewModerationStatus: UpdateReviewModerationStatusResponseSchema,
	bulkUpdateReviewModerationStatus:
		BulkUpdateReviewModerationStatusResponseSchema,
	deleteProject: DeleteProjectResponseSchema,
	deleteProjectItem: DeleteProjectItemResponseSchema,
	bulkDeleteBenefitItems: BulkDeleteBenefitItemsResponseSchema,
	bulkDeleteBenefitItemsByFilter: BulkDeleteBenefitItemsByFilterResponseSchema,
	bulkDeletePoolDefinitions: BulkDeletePoolDefinitionsResponseSchema,
	deleteProgramDefinition: DeleteProgramDefinitionResponseSchema,
	bulkDeleteTranslationContent: BulkDeleteTranslationContentResponseSchema,
	bulkUpdateTranslationContentByKey:
		BulkUpdateTranslationContentByKeyResponseSchema,
	getAppInstance: GetAppInstanceResponseSchema,
	listAppPermissions: ListAppPermissionsResponseSchema,
	listAppPlansByAppId: ListAppPlansByAppIdResponseSchema,
	getPurchaseHistory: GetPurchaseHistoryResponseSchema,
	deleteSecret: DeleteSecretResponseSchema,
	deleteUserFavorite: DeleteUserFavoriteResponseSchema,
	bulkDeleteReportsByFilter: BulkDeleteReportsByFilterResponseSchema,
	updateOperationGroupTagsByFilter:
		UpdateOperationGroupTagsByFilterResponseSchema,
} as const;

export type WixEndpointInputs = {
	[K in keyof typeof WixEndpointInputSchemas]: z.infer<
		(typeof WixEndpointInputSchemas)[K]
	>;
};

export type WixEndpointOutputs = {
	[K in keyof typeof WixEndpointOutputSchemas]: z.infer<
		(typeof WixEndpointOutputSchemas)[K]
	>;
};
