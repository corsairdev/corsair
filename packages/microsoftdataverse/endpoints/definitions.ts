import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { DataverseRequest } from '../client';
import { DATAVERSE_LONG_TIMEOUT_MS, leafValues, literalsIn } from '../client';
import {
	alternateKeyField,
	api,
	CONSENT_COLUMN,
	columnField,
	DEFAULT_PAGE_SIZE,
	EmptySchema,
	entitySetField,
	etagField,
	expandField,
	FORMATTED_ANNOTATIONS,
	filterField,
	formattedValuesField,
	idField,
	keyValues,
	maxPageSizeField,
	NAME,
	oneRowKey,
	orderbyField,
	PageSchema,
	RowSchema,
	refuseOptIn,
	refuseOwnerChange,
	refuseProtected,
	rowField,
	rowKeySegment,
	selectField,
	stringLiteral,
	tableField,
} from './shared';

/** What the endpoint does with the 2xx it gets back. */
export type DataverseResponseKind =
	/** A JSON body. */
	| 'json'
	/** 204 with no body: `{ success: true }`. */
	| 'empty'
	/** JSON, or 204 with no body (an action with no return value). */
	| 'jsonOrEmpty'
	/** Bytes, returned as a file. */
	| 'file'
	/** Dataverse search: `{ response: "<JSON text>" }`, decoded. */
	| 'search';

export type DataverseBuildContext = {
	/** `https://contoso.crm.dynamics.com` */
	origin: string;
};

export type DataverseOperationDefinition<
	I extends z.ZodType = z.ZodType,
	O extends z.ZodType = z.ZodType,
> = {
	input: I;
	output: O;
	response: DataverseResponseKind;
	build: (
		input: z.output<I>,
		env: DataverseBuildContext,
	) => DataverseRequest | Promise<DataverseRequest>;
};

/**
 * What a write returns when Dataverse answered 2xx with a body the route
 * does not document (none, HTML, another shape): it landed, so it is
 * reported as done with the status and the raw answer, never as an error
 * that would invite a second write (Y90). Reads never return it.
 */
export const DataverseLandedSchema = z
	.object({
		success: z.literal(true),
		status: z
			.number()
			.optional()
			.describe('The 2xx status Dataverse answered with, when known.'),
		note: z
			.string()
			.describe(
				'What was unexpected about the answer; the write itself landed.',
			),
		// `unknown` because the answer did not match what the route documents.
		body: z.unknown().optional().describe('The answer as Dataverse sent it.'),
	})
	.strict();

function define<I extends z.ZodType, O extends z.ZodType>(
	definition: DataverseOperationDefinition<I, O>,
): DataverseOperationDefinition<I, O> {
	return definition;
}

/** A write: its output also takes the landed answer (Y90). */
function defineWrite<I extends z.ZodType, O extends z.ZodType>(
	definition: DataverseOperationDefinition<I, O>,
): DataverseOperationDefinition<
	I,
	z.ZodUnion<readonly [O, typeof DataverseLandedSchema]>
> {
	return {
		...definition,
		output: z.union([definition.output, DataverseLandedSchema]),
	};
}

/** `Prefer` header values, joined. */
function prefer(
	...values: (string | false | undefined)[]
): Record<string, string> {
	const set = values.filter((value): value is string => Boolean(value));
	return set.length > 0 ? { Prefer: set.join(',') } : {};
}

const annotations = (formatted: boolean | undefined) =>
	formatted
		? `odata.include-annotations="${FORMATTED_ANNOTATIONS}"`
		: undefined;

/**
 * A `@odata.nextLink` or `@odata.deltaLink` Dataverse returned, checked to be
 * on the same environment and API before the token goes to it.
 */
function continuationPath(link: string, origin: string, field: string): string {
	let url: URL;
	try {
		url = new URL(link);
	} catch {
		throw new Error(`${field} must be the ${field} Dataverse returned`);
	}
	if (url.origin !== origin || !url.pathname.startsWith('/api/data/v9.')) {
		throw new Error(
			`${field} must be a link on this environment (${origin}/api/data/...)`,
		);
	}
	return `${url.pathname}${url.search}`;
}

const pageQueryFields = {
	select: selectField.optional(),
	filter: filterField.optional(),
	orderby: orderbyField.optional(),
	expand: expandField.optional(),
	top: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe(
			'At most this many rows in all (`$top`); no next page is returned.',
		),
	count: z
		.boolean()
		.optional()
		.describe(
			'Also return the number of matching rows (`$count`, up to 5,000).',
		),
	maxPageSize: maxPageSizeField.optional(),
	formattedValues: formattedValuesField.optional(),
	nextLink: z
		.string()
		.url()
		.optional()
		.describe(
			'The `@odata.nextLink` of the previous page. Pass it with the same `maxPageSize` and `formattedValues`, and nothing else.',
		),
};

type PageQueryInput = {
	select?: string[];
	filter?: string;
	orderby?: string[];
	expand?: string;
	top?: number;
	count?: boolean;
	maxPageSize?: number;
	formattedValues?: boolean;
	nextLink?: string;
	apply?: string;
};

function onlyMaxPageSizeWithNextLink(
	input: PageQueryInput & Record<string, unknown>,
	ctx: z.RefinementCtx,
	allowed: readonly string[],
) {
	if (!input.nextLink) return;
	for (const name of [
		'select',
		'filter',
		'orderby',
		'expand',
		'top',
		'count',
		'apply',
	]) {
		if (input[name] !== undefined && !allowed.includes(name)) {
			ctx.addIssue({
				code: 'custom',
				message:
					'nextLink already holds the query; pass only nextLink, maxPageSize and formattedValues',
				path: [name],
			});
		}
	}
}

function pageQuery(input: PageQueryInput): Array<[string, string]> {
	const query: Array<[string, string]> = [];
	if (input.select) query.push(['$select', input.select.join(',')]);
	if (input.filter) query.push(['$filter', input.filter]);
	if (input.apply) query.push(['$apply', input.apply]);
	if (input.orderby) query.push(['$orderby', input.orderby.join(',')]);
	if (input.expand) query.push(['$expand', input.expand]);
	if (input.top !== undefined) query.push(['$top', String(input.top)]);
	if (input.count) query.push(['$count', 'true']);
	return query;
}

/** The page size header: the caller's, else the plugin's 100 (unless `top` limits the rows). */
function pageSize(input: PageQueryInput): string | undefined {
	if (input.maxPageSize !== undefined) {
		return `odata.maxpagesize=${input.maxPageSize}`;
	}
	if (input.top !== undefined) return undefined;
	return `odata.maxpagesize=${DEFAULT_PAGE_SIZE}`;
}

const rowKeyFields = {
	id: idField.optional(),
	alternateKey: alternateKeyField.optional(),
};

/** An OData literal for a function parameter alias (`@p=…`). */
// `unknown` because a parameter is any JSON value the function takes.
function parameterLiteral(value: unknown): string {
	if (typeof value === 'string') return stringLiteral(value);
	if (
		value === null ||
		typeof value === 'number' ||
		typeof value === 'boolean'
	) {
		return String(value);
	}
	return JSON.stringify(value);
}

/**
 * Functions that return a link that works without a token (a SAS URL to a
 * file): never run through `functions.run`, since the link is a credential.
 */
/**
 * Functions functions.run refuses, by lower-case name, with the reason. It is
 * a read op (retried on a 5xx), so it never runs a function that returns a
 * key or an access link (Y84) or that changes data (R8, Y61). Checked against
 * Microsoft's Web API function list (webapi/reference/functions).
 */
const REFUSED_FUNCTIONS: ReadonlyMap<string, string> = new Map([
	[
		'getfilesasurl',
		'GetFileSasUrl returns a link that opens the file without signing in; use files.download',
	],
	[
		'retrievedataencryptionkey',
		"RetrieveDataEncryptionKey returns the environment's data encryption key",
	],
	[
		'getcomponentmanagedidentityfic',
		'GetComponentManagedIdentityFIC generates a federated identity credential',
	],
	[
		'retrievesharedlinks',
		'RetrieveSharedLinks returns sharing links that open rows',
	],
	[
		'resetinheritedaccess',
		'ResetInheritedAccess changes who can access rows; it is not a read',
	],
	[
		'incrementknowledgearticleviewcount',
		'IncrementKnowledgeArticleViewCount writes a view counter; it is not a read',
	],
	[
		'calculaterollupfield',
		'CalculateRollupField recalculates and saves a rollup column; it is not a read',
	],
]);

/** A publisher prefix (`contoso_`): the name of a custom API, not a built-in function. */
const CUSTOM_API = /_/;

const functionOrActionName = z
	.string()
	.regex(NAME, 'letters, digits and underscores only');

// ── Rows ───────────────────────────────────────────────────────────────────

const detectDuplicatesField = z
	.boolean()
	.optional()
	.describe(
		"Run the environment's duplicate detection rules (`MSCRM.SuppressDuplicateDetection: false`): a duplicate is refused with error 0x80040333.",
	);

const recordsList = define({
	input: z
		.object({
			entitySet: entitySetField.optional(),
			...pageQueryFields,
			apply: z
				.string()
				.min(1)
				.max(4000)
				.optional()
				.describe(
					'Aggregate and group (`$apply`): `groupby((statecode),aggregate($count as count))` or `aggregate(revenue with sum as total)`.',
				),
		})
		.strict()
		.superRefine((input, ctx) => {
			if (!input.entitySet && !input.nextLink) {
				ctx.addIssue({
					code: 'custom',
					message: 'pass entitySet, or nextLink for the next page',
					path: ['entitySet'],
				});
			}
			onlyMaxPageSizeWithNextLink(input, ctx, []);
		}),
	output: PageSchema,
	response: 'json',
	build: (input, env) => ({
		method: 'GET',
		path: input.nextLink
			? continuationPath(input.nextLink, env.origin, 'nextLink')
			: api(`/${input.entitySet}`),
		route: input.nextLink
			? '/api/data/v9.2/{nextLink}'
			: '/api/data/v9.2/{entitySet}',
		query: input.nextLink ? [] : pageQuery(input),
		headers: prefer(pageSize(input), annotations(input.formattedValues)),
		sensitive: literalsIn(input.filter),
	}),
});

const recordsGet = define({
	input: z
		.object({
			entitySet: entitySetField,
			...rowKeyFields,
			select: selectField.optional(),
			expand: expandField.optional(),
			formattedValues: formattedValuesField.optional(),
		})
		.strict()
		.superRefine(oneRowKey),
	output: RowSchema,
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api(`/${input.entitySet}${rowKeySegment(input)}`),
		route: '/api/data/v9.2/{entitySet}({key})',
		query: pageQuery({ select: input.select, expand: input.expand }),
		headers: prefer(annotations(input.formattedValues)),
		sensitive: keyValues(input.alternateKey),
	}),
});

const recordsListRelated = define({
	input: z
		.object({
			entitySet: entitySetField.optional(),
			...rowKeyFields,
			navigationProperty: columnField
				.optional()
				.describe(
					'A collection-valued navigation property of the row: `contact_customer_accounts`, `Account_Tasks`, `opportunity_customer_accounts`. relationships.list names them (`ReferencedEntityNavigationPropertyName`).',
				),
			select: selectField.optional(),
			filter: filterField.optional(),
			orderby: orderbyField.optional(),
			top: pageQueryFields.top,
			count: pageQueryFields.count,
			maxPageSize: maxPageSizeField.optional(),
			formattedValues: formattedValuesField.optional(),
			nextLink: pageQueryFields.nextLink,
		})
		.strict()
		.superRefine((input, ctx) => {
			if (input.nextLink) {
				onlyMaxPageSizeWithNextLink(input, ctx, []);
				return;
			}
			if (!input.entitySet || !input.navigationProperty) {
				ctx.addIssue({
					code: 'custom',
					message:
						'pass entitySet, the row key and navigationProperty, or nextLink',
					path: ['navigationProperty'],
				});
			}
			oneRowKey(input, ctx);
		}),
	output: PageSchema,
	response: 'json',
	build: (input, env) => ({
		method: 'GET',
		path: input.nextLink
			? continuationPath(input.nextLink, env.origin, 'nextLink')
			: api(
					`/${input.entitySet}${rowKeySegment(input)}/${input.navigationProperty}`,
				),
		route: input.nextLink
			? '/api/data/v9.2/{nextLink}'
			: '/api/data/v9.2/{entitySet}({key})/{navigationProperty}',
		query: input.nextLink ? [] : pageQuery(input),
		headers: prefer(pageSize(input), annotations(input.formattedValues)),
		sensitive: [...keyValues(input.alternateKey), ...literalsIn(input.filter)],
	}),
});

const recordsCreate = defineWrite({
	input: z
		.object({
			entitySet: entitySetField,
			record: rowField,
			select: selectField
				.optional()
				.describe(
					'Columns of the new row to return. Leave it out for all of them.',
				),
			detectDuplicates: detectDuplicatesField,
		})
		.strict()
		.superRefine((input, ctx) => {
			refuseProtected(input.entitySet, ctx);
			refuseOptIn(input.record, ctx, 'record');
		}),
	output: RowSchema,
	response: 'json',
	build: (input) => ({
		method: 'POST',
		path: api(`/${input.entitySet}`),
		route: '/api/data/v9.2/{entitySet}',
		query: pageQuery({ select: input.select }),
		headers: {
			...prefer('return=representation'),
			...(input.detectDuplicates
				? { 'MSCRM.SuppressDuplicateDetection': 'false' }
				: {}),
		},
		body: input.record,
		sensitive: leafValues(input.record),
	}),
});

const updateFields = {
	entitySet: entitySetField,
	...rowKeyFields,
	record: rowField,
	select: selectField
		.optional()
		.describe(
			'Columns of the row to return after the change. Leave it out for all of them.',
		),
	detectDuplicates: detectDuplicatesField,
};

const recordsUpdate = defineWrite({
	input: z
		.object({ ...updateFields, etag: etagField.optional() })
		.strict()
		.superRefine((input, ctx) => {
			oneRowKey(input, ctx);
			refuseProtected(input.entitySet, ctx);
			refuseOptIn(input.record, ctx, 'record');
			refuseOwnerChange(input.record, ctx, 'record');
		}),
	output: RowSchema,
	response: 'json',
	build: (input) => ({
		method: 'PATCH',
		path: api(`/${input.entitySet}${rowKeySegment(input)}`),
		route: '/api/data/v9.2/{entitySet}({key})',
		query: pageQuery({ select: input.select }),
		headers: {
			...prefer('return=representation'),
			// `If-Match: *` stops a PATCH from creating the row when it doesn't exist.
			'If-Match': input.etag ?? '*',
			...(input.detectDuplicates
				? { 'MSCRM.SuppressDuplicateDetection': 'false' }
				: {}),
		},
		body: input.record,
		sensitive: [...keyValues(input.alternateKey), ...leafValues(input.record)],
	}),
});

const recordsUpsert = defineWrite({
	input: z
		.object({
			...updateFields,
			createOnly: z
				.boolean()
				.optional()
				.describe(
					'Create the row with this key, never update an existing one (`If-None-Match: *`): Dataverse answers 412 when it exists.',
				),
		})
		.strict()
		.superRefine((input, ctx) => {
			oneRowKey(input, ctx);
			refuseProtected(input.entitySet, ctx);
			refuseOptIn(input.record, ctx, 'record');
			refuseOwnerChange(input.record, ctx, 'record');
		}),
	output: RowSchema,
	response: 'json',
	build: (input) => ({
		method: 'PATCH',
		path: api(`/${input.entitySet}${rowKeySegment(input)}`),
		route: '/api/data/v9.2/{entitySet}({key})',
		query: pageQuery({ select: input.select }),
		headers: {
			...prefer('return=representation'),
			...(input.createOnly ? { 'If-None-Match': '*' } : {}),
			...(input.detectDuplicates
				? { 'MSCRM.SuppressDuplicateDetection': 'false' }
				: {}),
		},
		body: input.record,
		sensitive: [...keyValues(input.alternateKey), ...leafValues(input.record)],
	}),
});

const recordsUpdateConsent = defineWrite({
	input: z
		.object({
			entitySet: entitySetField,
			...rowKeyFields,
			consent: z
				.record(
					z
						.string()
						.regex(
							CONSENT_COLUMN,
							'an opt-out column: donotemail, donotbulkemail, donotphone, donotpostalmail, donotfax, donotsendmm or msdyn_gdproptout',
						),
					z.boolean(),
				)
				.refine(
					(value) => Object.keys(value).length > 0,
					'set at least one column',
				)
				.describe(
					'Opt-out columns and their new values: `{ "donotemail": false, "donotbulkemail": true }`. false lets the environment contact the person that way again.',
				),
		})
		.strict()
		.superRefine((input, ctx) => {
			oneRowKey(input, ctx);
			refuseProtected(input.entitySet, ctx);
		}),
	output: RowSchema,
	response: 'json',
	build: (input) => ({
		method: 'PATCH',
		path: api(`/${input.entitySet}${rowKeySegment(input)}`),
		route: '/api/data/v9.2/{entitySet}({key})',
		query: pageQuery({ select: Object.keys(input.consent) }),
		headers: { ...prefer('return=representation'), 'If-Match': '*' },
		body: input.consent,
		sensitive: keyValues(input.alternateKey),
	}),
});

const recordsDelete = defineWrite({
	input: z
		.object({
			entitySet: entitySetField,
			...rowKeyFields,
			etag: etagField.optional(),
		})
		.strict()
		.superRefine(oneRowKey),
	output: EmptySchema,
	response: 'empty',
	build: (input) => ({
		method: 'DELETE',
		path: api(`/${input.entitySet}${rowKeySegment(input)}`),
		route: '/api/data/v9.2/{entitySet}({key})',
		headers: { ...(input.etag ? { 'If-Match': input.etag } : {}) },
		sensitive: keyValues(input.alternateKey),
	}),
});

const recordsAssociate = defineWrite({
	input: z
		.object({
			entitySet: entitySetField,
			id: idField,
			navigationProperty: columnField.describe(
				'The collection-valued navigation property that links the two rows: `contact_customer_accounts`, `opportunitycompetitors_association`. To set a single lookup, use records.update with `<lookup>@odata.bind`.',
			),
			relatedEntitySet: entitySetField.describe(
				'The entity set of the row to link: `contacts`, `competitors`.',
			),
			relatedId: idField.describe('The id of the row to link.'),
		})
		.strict()
		.superRefine((input, ctx) => {
			refuseProtected(input.entitySet, ctx);
			refuseProtected(input.relatedEntitySet, ctx, 'relatedEntitySet');
		}),
	output: EmptySchema,
	response: 'empty',
	build: (input, env) => ({
		method: 'POST',
		path: api(
			`/${input.entitySet}(${input.id})/${input.navigationProperty}/$ref`,
		),
		route: '/api/data/v9.2/{entitySet}({id})/{navigationProperty}/$ref',
		body: {
			'@odata.id': `${env.origin}${api(`/${input.relatedEntitySet}(${input.relatedId})`)}`,
		},
	}),
});

const recordsDisassociate = defineWrite({
	input: z
		.object({
			entitySet: entitySetField,
			id: idField,
			navigationProperty: columnField.describe(
				'The navigation property that links the rows: a collection-valued one (`contact_customer_accounts`) with `relatedId`, or a single-valued lookup (`primarycontactid`) without it, which clears the lookup.',
			),
			relatedId: idField
				.optional()
				.describe(
					'The linked row to remove, for a collection-valued navigation property.',
				),
		})
		.strict()
		.superRefine((input, ctx) => refuseProtected(input.entitySet, ctx)),
	output: EmptySchema,
	response: 'empty',
	build: (input) => ({
		method: 'DELETE',
		path: api(
			`/${input.entitySet}(${input.id})/${input.navigationProperty}${
				input.relatedId ? `(${input.relatedId})` : ''
			}/$ref`,
		),
		route: input.relatedId
			? '/api/data/v9.2/{entitySet}({id})/{navigationProperty}({relatedId})/$ref'
			: '/api/data/v9.2/{entitySet}({id})/{navigationProperty}/$ref',
	}),
});

/** Bulk messages take at most this many rows per call (the plugin's limit). */
const BULK_MAX = 1000;

const bulkRows = rowField.array().min(1).max(BULK_MAX);

function bulkTargets(table: string, rows: Record<string, unknown>[]) {
	return rows.map((row) => ({
		...row,
		'@odata.type': `Microsoft.Dynamics.CRM.${table}`,
	}));
}

const bulkFields = {
	entitySet: entitySetField,
	table: tableField.describe(
		"The table's logical name, which each row's `@odata.type` names: `account` for `accounts`.",
	),
};

const recordsCreateMany = defineWrite({
	input: z
		.object({
			...bulkFields,
			records: bulkRows.describe(
				'The rows to create (1 to 1,000; Microsoft suggests 100 to 1,000 for standard tables and 100 for elastic tables).',
			),
		})
		.strict()
		.superRefine((input, ctx) => {
			refuseProtected(input.entitySet, ctx);
			refuseOptIn(input.records, ctx, 'records');
		}),
	output: z
		.object({
			Ids: z
				.array(z.string())
				.describe("The new rows' ids, in the order sent."),
			'@odata.context': z.string().nullish(),
		})
		.passthrough(),
	response: 'json',
	build: (input) => ({
		method: 'POST',
		path: api(`/${input.entitySet}/Microsoft.Dynamics.CRM.CreateMultiple`),
		route: '/api/data/v9.2/{entitySet}/Microsoft.Dynamics.CRM.CreateMultiple',
		body: { Targets: bulkTargets(input.table, input.records) },
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
		sensitive: leafValues(input.records),
	}),
});

const recordsUpdateMany = defineWrite({
	input: z
		.object({
			...bulkFields,
			records: bulkRows.describe(
				'The rows to change (1 to 1,000), each with its primary key column (`accountid`) or an alternate key. A row sent twice is changed once.',
			),
		})
		.strict()
		.superRefine((input, ctx) => {
			refuseProtected(input.entitySet, ctx);
			refuseOptIn(input.records, ctx, 'records');
			refuseOwnerChange(input.records, ctx, 'records');
		}),
	output: EmptySchema,
	response: 'empty',
	build: (input) => ({
		method: 'POST',
		path: api(`/${input.entitySet}/Microsoft.Dynamics.CRM.UpdateMultiple`),
		route: '/api/data/v9.2/{entitySet}/Microsoft.Dynamics.CRM.UpdateMultiple',
		body: { Targets: bulkTargets(input.table, input.records) },
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
		sensitive: leafValues(input.records),
	}),
});

const recordsUpsertMany = defineWrite({
	input: z
		.object({
			...bulkFields,
			records: bulkRows.describe(
				'The rows to create or change (1 to 1,000), each with its key: `"@odata.id": "contoso_projects(contoso_code=\'P-1042\')"` for an alternate key, or the primary key column. Two rows with the same key fail the call.',
			),
		})
		.strict()
		.superRefine((input, ctx) => {
			refuseProtected(input.entitySet, ctx);
			refuseOptIn(input.records, ctx, 'records');
			refuseOwnerChange(input.records, ctx, 'records');
		}),
	output: EmptySchema,
	response: 'empty',
	build: (input) => ({
		method: 'POST',
		path: api(`/${input.entitySet}/Microsoft.Dynamics.CRM.UpsertMultiple`),
		route: '/api/data/v9.2/{entitySet}/Microsoft.Dynamics.CRM.UpsertMultiple',
		body: { Targets: bulkTargets(input.table, input.records) },
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
		sensitive: leafValues(input.records),
	}),
});

const recordsDeleteMany = defineWrite({
	input: z
		.object({
			...bulkFields,
			records: bulkRows.describe(
				'The rows to delete (1 to 1,000), each with its primary key column, plus `partitionid` when the elastic table is partitioned: `{ "contoso_sensordataid": "…", "partitionid": "deviceid-001" }`.',
			),
		})
		.strict(),
	output: EmptySchema,
	response: 'empty',
	build: (input) => ({
		method: 'POST',
		path: api(`/${input.entitySet}/Microsoft.Dynamics.CRM.DeleteMultiple`),
		route: '/api/data/v9.2/{entitySet}/Microsoft.Dynamics.CRM.DeleteMultiple',
		body: { Targets: bulkTargets(input.table, input.records) },
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
		sensitive: leafValues(input.records),
	}),
});

const recordsListChanges = define({
	input: z
		.object({
			entitySet: entitySetField.optional(),
			select: selectField.optional(),
			deltaLink: z
				.string()
				.url()
				.optional()
				.describe(
					'The `@odata.deltaLink` from the previous call: returns only what changed since then.',
				),
			maxPageSize: maxPageSizeField.optional(),
			nextLink: pageQueryFields.nextLink,
		})
		.strict()
		.superRefine((input, ctx) => {
			const given =
				(input.entitySet ? 1 : 0) +
				(input.deltaLink ? 1 : 0) +
				(input.nextLink ? 1 : 0);
			if (given !== 1) {
				ctx.addIssue({
					code: 'custom',
					message: 'pass one of entitySet (first call), deltaLink or nextLink',
					path: ['entitySet'],
				});
			}
			if (input.select && !input.entitySet) {
				ctx.addIssue({
					code: 'custom',
					message: 'select goes with entitySet; the links already hold it',
					path: ['select'],
				});
			}
		}),
	output: PageSchema.extend({
		'@odata.deltaLink': z
			.string()
			.nullish()
			.describe(
				'Pass it as `deltaLink` later to get the changes since this call.',
			),
	}),
	response: 'json',
	build: (input, env) => {
		const link = input.deltaLink ?? input.nextLink;
		return {
			method: 'GET',
			path: link
				? continuationPath(
						link,
						env.origin,
						input.deltaLink ? 'deltaLink' : 'nextLink',
					)
				: api(`/${input.entitySet}`),
			route: link ? '/api/data/v9.2/{link}' : '/api/data/v9.2/{entitySet}',
			query: link ? [] : pageQuery({ select: input.select }),
			headers: prefer(
				'odata.track-changes',
				pageSize({ maxPageSize: input.maxPageSize }),
			),
		};
	},
});

/** The literals in a FetchXML query: condition values (`value="…"`, `<value>…</value>`). */
function fetchXmlValues(fetchXml: string): string[] {
	const found: string[] = [];
	for (const match of fetchXml.matchAll(/\bvalue\s*=\s*(["'])(.*?)\1/g)) {
		if (match[2]) found.push(match[2]);
	}
	for (const match of fetchXml.matchAll(/<value>([^<]*)<\/value>/g)) {
		if (match[1]?.trim()) found.push(match[1].trim());
	}
	// A number (a choice value, an amount) stays in the reason, as in `leafValues` (Y49).
	return found.filter((value) => !/^-?\d+(?:\.\d+)?$/.test(value));
}

const recordsQueryFetchXml = define({
	input: z
		.object({
			entitySet: entitySetField.describe(
				'The entity set of the FetchXML `<entity name>` table: `accounts` for `<entity name="account">`.',
			),
			fetchXml: z
				.string()
				.min(1)
				.max(30_000)
				.regex(/^\s*<fetch[\s>]/, 'a FetchXML document starting with <fetch')
				.describe(
					'A FetchXML query: `<fetch top="10"><entity name="account"><attribute name="name"/><filter><condition attribute="statecode" operator="eq" value="0"/></filter></entity></fetch>`. Page with `page` and `paging-cookie` on `<fetch>`.',
				),
			formattedValues: formattedValuesField.optional(),
		})
		.strict(),
	output: PageSchema.extend({
		'@Microsoft.Dynamics.CRM.fetchxmlpagingcookie': z
			.string()
			.nullish()
			.describe(
				'The paging cookie for the next page (`paging-cookie` on `<fetch>`).',
			),
		'@Microsoft.Dynamics.CRM.morerecords': z.boolean().nullish(),
	}),
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api(`/${input.entitySet}`),
		route: '/api/data/v9.2/{entitySet}?fetchXml',
		query: [['fetchXml', input.fetchXml]],
		headers: prefer(annotations(input.formattedValues)),
		sensitive: fetchXmlValues(input.fetchXml),
	}),
});

// ── Files and images ───────────────────────────────────────────────────────

const fileRowFields = {
	entitySet: entitySetField,
	id: idField,
	column: columnField.describe(
		'The file or image column: `contoso_contract`, `entityimage`.',
	),
};

const filesDownload = define({
	input: z
		.object({
			...fileRowFields,
			fullSize: z
				.boolean()
				.optional()
				.describe(
					'For an image column that keeps full-size images: download the full-size image (`size=full`) instead of the 144 x 144 thumbnail.',
				),
		})
		.strict(),
	output: FileOutputSchema,
	response: 'file',
	build: (input) => ({
		method: 'GET',
		path: api(`/${input.entitySet}(${input.id})/${input.column}/$value`),
		route: '/api/data/v9.2/{entitySet}({id})/{column}/$value',
		query: input.fullSize ? [['size', 'full']] : [],
		responseType: 'binary',
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
	}),
});

/** Single-request uploads take files under 128 MB (file-column-data). */
export const DATAVERSE_UPLOAD_MAX_BYTES = 128 * 1024 * 1024 - 1;

const filesUpload = defineWrite({
	input: z
		.object({
			...fileRowFields,
			file: FileInputSchema.describe(
				"The file: a public URL, `{ url }` or `{ base64 }`. Under 128 MB, and within the column's own maximum size (`MaxSizeInKB`).",
			),
			fileName: z
				.string()
				.min(1)
				.max(255)
				.regex(/^[^\\/:*?"<>|\r\n]+$/, 'a file name without a path')
				.describe(
					'The name Dataverse stores with the file: `signed-contract.pdf`.',
				),
		})
		.strict(),
	output: EmptySchema,
	response: 'empty',
	// The bytes are resolved by the endpoint (operations.ts) before sending.
	build: (input) => ({
		method: 'PATCH',
		path: api(`/${input.entitySet}(${input.id})/${input.column}`),
		route: '/api/data/v9.2/{entitySet}({id})/{column}',
		query: [['x-ms-file-name', input.fileName]],
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
		sensitive: [input.fileName],
	}),
});

const filesDelete = defineWrite({
	input: z.object(fileRowFields).strict(),
	output: EmptySchema,
	response: 'empty',
	build: (input) => ({
		method: 'DELETE',
		path: api(`/${input.entitySet}(${input.id})/${input.column}`),
		route: '/api/data/v9.2/{entitySet}({id})/{column}',
	}),
});

// ── Table metadata ─────────────────────────────────────────────────────────

/** A metadata item: properties depend on the item type. */
// `unknown` because metadata properties are many and differ by type; Dataverse documents them per type.
const MetadataSchema = z.record(z.string(), z.unknown());
const MetadataPageSchema = z
	.object({
		value: z.array(MetadataSchema),
		'@odata.context': z.string().nullish(),
	})
	.passthrough();

const metadataName = (field: string) => stringLiteral(field);

const TABLE_COLUMNS = [
	'LogicalName',
	'SchemaName',
	'EntitySetName',
	'LogicalCollectionName',
	'DisplayName',
	'PrimaryIdAttribute',
	'PrimaryNameAttribute',
	'ObjectTypeCode',
	'IsCustomEntity',
	'IsActivity',
	'TableType',
	'ChangeTrackingEnabled',
];

const tableSelectField = z
	.array(z.string().regex(/^[A-Za-z]+$/))
	.min(1)
	.max(50)
	.optional()
	.describe(
		`Table properties to return. Default: ${TABLE_COLUMNS.join(', ')}.`,
	);

const tablesList = define({
	input: z
		.object({
			filter: filterField
				.optional()
				.describe(
					"An OData filter on table properties: `IsCustomEntity eq true`, `IsActivity eq true`, `TableType eq 'Elastic'`.",
				),
			select: tableSelectField,
		})
		.strict(),
	output: MetadataPageSchema,
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api('/EntityDefinitions'),
		route: '/api/data/v9.2/EntityDefinitions',
		query: pageQuery({
			select: input.select ?? TABLE_COLUMNS,
			filter: input.filter,
		}),
	}),
});

const tablesGet = define({
	input: z
		.object({
			table: tableField,
			select: tableSelectField,
			includeColumns: z
				.boolean()
				.optional()
				.describe(
					'Also return the columns (`$expand=Attributes` with LogicalName, AttributeType, DisplayName and RequiredLevel). Use columns.list for more column detail.',
				),
			includeKeys: z
				.boolean()
				.optional()
				.describe("Also return the table's alternate keys (`Keys`)."),
		})
		.strict(),
	output: MetadataSchema,
	response: 'json',
	build: (input) => {
		const expand = [
			input.includeColumns
				? 'Attributes($select=LogicalName,AttributeType,DisplayName,RequiredLevel)'
				: undefined,
			input.includeKeys
				? 'Keys($select=LogicalName,KeyAttributes,EntityKeyIndexStatus)'
				: undefined,
		].filter((part): part is string => Boolean(part));
		return {
			method: 'GET',
			path: api(`/EntityDefinitions(LogicalName=${metadataName(input.table)})`),
			route: '/api/data/v9.2/EntityDefinitions(LogicalName={table})',
			query: pageQuery({
				select: input.select ?? TABLE_COLUMNS,
				expand: expand.length > 0 ? expand.join(',') : undefined,
			}),
		};
	},
});

const COLUMN_COLUMNS = [
	'LogicalName',
	'SchemaName',
	'AttributeType',
	'AttributeTypeName',
	'DisplayName',
	'Description',
	'RequiredLevel',
	'IsPrimaryId',
	'IsPrimaryName',
	'IsValidForCreate',
	'IsValidForUpdate',
	'IsValidForRead',
	'IsCustomAttribute',
	'AttributeOf',
];

const columnsList = define({
	input: z
		.object({
			table: tableField,
			filter: filterField
				.optional()
				.describe(
					"An OData filter on column properties: `IsCustomAttribute eq true`, `AttributeType eq Microsoft.Dynamics.CRM.AttributeTypeCode'Lookup'`.",
				),
			select: z
				.array(z.string().regex(/^[A-Za-z]+$/))
				.min(1)
				.max(50)
				.optional()
				.describe(
					`Column properties to return. Default: ${COLUMN_COLUMNS.join(', ')}.`,
				),
		})
		.strict(),
	output: MetadataPageSchema,
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api(
			`/EntityDefinitions(LogicalName=${metadataName(input.table)})/Attributes`,
		),
		route: '/api/data/v9.2/EntityDefinitions(LogicalName={table})/Attributes',
		query: pageQuery({
			select: input.select ?? COLUMN_COLUMNS,
			filter: input.filter,
		}),
	}),
});

const OPTION_KINDS = {
	choice: 'PicklistAttributeMetadata',
	choices: 'MultiSelectPicklistAttributeMetadata',
	state: 'StateAttributeMetadata',
	status: 'StatusAttributeMetadata',
	boolean: 'BooleanAttributeMetadata',
} as const;

const columnsListOptions = define({
	input: z
		.object({
			table: tableField,
			column: columnField.describe(
				'The choice column: `industrycode`, `statuscode`, `statecode`, `donotemail`.',
			),
			kind: z
				.enum(['choice', 'choices', 'state', 'status', 'boolean'])
				.describe(
					'The column type: `choice` (Picklist), `choices` (multi-select), `state` (statecode), `status` (statuscode), `boolean` (Yes/No).',
				),
		})
		.strict(),
	output: MetadataSchema,
	response: 'json',
	build: (input) => {
		const type = OPTION_KINDS[input.kind];
		return {
			method: 'GET',
			path: api(
				`/EntityDefinitions(LogicalName=${metadataName(input.table)})/Attributes(LogicalName=${metadataName(input.column)})/Microsoft.Dynamics.CRM.${type}`,
			),
			route: `/api/data/v9.2/EntityDefinitions(LogicalName={table})/Attributes(LogicalName={column})/Microsoft.Dynamics.CRM.${type}`,
			query:
				input.kind === 'boolean'
					? [
							['$select', 'LogicalName'],
							['$expand', 'OptionSet($select=TrueOption,FalseOption)'],
						]
					: input.kind === 'choice' || input.kind === 'choices'
						? [
								['$select', 'LogicalName'],
								[
									'$expand',
									'OptionSet($select=Options),GlobalOptionSet($select=Name,Options)',
								],
							]
						: [
								['$select', 'LogicalName'],
								['$expand', 'OptionSet($select=Options)'],
							],
		};
	},
});

const RELATIONSHIP_PATHS = {
	oneToMany: 'OneToManyRelationships',
	manyToOne: 'ManyToOneRelationships',
	manyToMany: 'ManyToManyRelationships',
} as const;

const relationshipsList = define({
	input: z
		.object({
			table: tableField,
			kind: z
				.enum(['oneToMany', 'manyToOne', 'manyToMany'])
				.describe(
					"`oneToMany`: rows of other tables that point at this table (their navigation properties list related rows); `manyToOne`: this table's lookups; `manyToMany`: N:N relationships.",
				),
		})
		.strict(),
	output: MetadataPageSchema,
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api(
			`/EntityDefinitions(LogicalName=${metadataName(input.table)})/${RELATIONSHIP_PATHS[input.kind]}`,
		),
		route: `/api/data/v9.2/EntityDefinitions(LogicalName={table})/${RELATIONSHIP_PATHS[input.kind]}`,
		query: [
			[
				'$select',
				input.kind === 'manyToMany'
					? 'SchemaName,Entity1LogicalName,Entity2LogicalName,Entity1NavigationPropertyName,Entity2NavigationPropertyName,IntersectEntityName'
					: 'SchemaName,ReferencedEntity,ReferencedAttribute,ReferencingEntity,ReferencingAttribute,ReferencedEntityNavigationPropertyName,ReferencingEntityNavigationPropertyName',
			],
		],
	}),
});

const optionSetsList = define({
	input: z.object({}).strict(),
	output: MetadataPageSchema,
	response: 'json',
	build: () => ({
		method: 'GET',
		path: api('/GlobalOptionSetDefinitions'),
		route: '/api/data/v9.2/GlobalOptionSetDefinitions',
		query: [
			[
				'$select',
				'Name,OptionSetType,DisplayName,Description,IsCustomOptionSet',
			],
		],
	}),
});

const optionSetsGet = define({
	input: z
		.object({
			name: columnField.describe(
				"The global choice's name: `budgetstatus`, `contoso_region`.",
			),
		})
		.strict(),
	output: MetadataSchema,
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api(`/GlobalOptionSetDefinitions(Name=${metadataName(input.name)})`),
		route: '/api/data/v9.2/GlobalOptionSetDefinitions(Name={name})',
	}),
});

const tablesCountRows = define({
	input: z
		.object({
			tables: z
				.array(tableField)
				.min(1)
				.max(50)
				.describe(
					'Logical names of the tables to count: `["account", "contact"]`.',
				),
		})
		.strict(),
	output: z
		.object({
			EntityRecordCountCollection: z
				.object({
					Count: z.number().nullish(),
					IsReadOnly: z.boolean().nullish(),
					Keys: z.array(z.string()).nullish(),
					Values: z.array(z.number()).nullish(),
				})
				.passthrough(),
		})
		.passthrough(),
	response: 'json',
	build: (input) => ({
		method: 'GET',
		path: api('/RetrieveTotalRecordCount(EntityNames=@EntityNames)'),
		route: '/api/data/v9.2/RetrieveTotalRecordCount(EntityNames=@EntityNames)',
		query: [['@EntityNames', JSON.stringify(input.tables)]],
	}),
});

// ── Environment ────────────────────────────────────────────────────────────

const usersGetCurrent = define({
	input: z.object({}).strict(),
	output: z
		.object({
			BusinessUnitId: z.string().nullish(),
			UserId: z.string().nullish(),
			OrganizationId: z.string().nullish(),
		})
		.passthrough(),
	response: 'json',
	build: () => ({
		method: 'GET',
		path: api('/WhoAmI'),
		route: '/api/data/v9.2/WhoAmI',
	}),
});

const organizationGet = define({
	input: z.object({}).strict(),
	output: z
		.object({
			Detail: z
				.object({
					OrganizationId: z.string().nullish(),
					FriendlyName: z.string().nullish(),
					UniqueName: z.string().nullish(),
					UrlName: z.string().nullish(),
					OrganizationVersion: z.string().nullish(),
					EnvironmentId: z.string().nullish(),
					Geo: z.string().nullish(),
					TenantId: z.string().nullish(),
					State: z.string().nullish(),
					OrganizationType: z.string().nullish(),
					Endpoints: z.unknown().optional(),
				})
				.passthrough(),
		})
		.passthrough(),
	response: 'json',
	build: () => ({
		method: 'GET',
		path: api(
			"/RetrieveCurrentOrganization(AccessType=Microsoft.Dynamics.CRM.EndpointAccessType'Default')",
		),
		route: '/api/data/v9.2/RetrieveCurrentOrganization(AccessType=Default)',
	}),
});

const organizationGetVersion = define({
	input: z.object({}).strict(),
	output: z.object({ Version: z.string() }).passthrough(),
	response: 'json',
	build: () => ({
		method: 'GET',
		path: api('/RetrieveVersion'),
		route: '/api/data/v9.2/RetrieveVersion',
	}),
});

// ── Functions and actions ──────────────────────────────────────────────────

const boundFields = {
	entitySet: entitySetField
		.optional()
		.describe(
			'For a function or action bound to a table: its entity set (`accounts`). With `id` it is bound to one row; without, to the table.',
		),
	id: idField.optional().describe('For one bound to a row: the row id.'),
};

function boundPrefix(input: { entitySet?: string; id?: string }): string {
	if (!input.entitySet) return '';
	return `/${input.entitySet}${input.id ? `(${input.id})` : ''}`;
}

function boundOnlyWithSet(
	input: { entitySet?: string; id?: string },
	ctx: z.RefinementCtx,
) {
	if (input.id && !input.entitySet) {
		ctx.addIssue({
			code: 'custom',
			message: 'id goes with entitySet (a function or action bound to a row)',
			path: ['id'],
		});
	}
}

const functionsRun = define({
	input: z
		.object({
			name: functionOrActionName.describe(
				'A built-in function: `RetrieveUserPrivileges`, `RetrieveRecordChangeHistory`, `InitializeFrom`, `RetrieveUserQueues`, `RetrieveTotalRecordCount`. Functions that return keys or access links, or that change data, and custom APIs (publisher-prefixed names) are refused.',
			),
			...boundFields,
			parameters: z
				.record(
					z.string().regex(NAME, 'letters, digits and underscores only'),
					// `unknown` because a function parameter is any JSON value its type allows.
					z.unknown(),
				)
				.optional()
				.describe(
					'Parameters by name. Strings are sent as quoted OData strings; numbers, booleans and null as they are; objects and lists as JSON (`{ "@odata.id": "accounts(00000000-0000-0000-0000-000000000001)" }` for an entity reference).',
				),
			literalParameters: z
				.record(
					z.string().regex(NAME, 'letters, digits and underscores only'),
					z.string().min(1).max(2000),
				)
				.optional()
				.describe(
					"Parameters written as OData literals, sent as is: GUIDs (`00000000-0000-0000-0000-000000000001`) and enum values (`Microsoft.Dynamics.CRM.EntityFilters'Entity'`).",
				),
		})
		.strict()
		.superRefine((input, ctx) => {
			boundOnlyWithSet(input, ctx);
			const refused = REFUSED_FUNCTIONS.get(input.name.toLowerCase());
			if (refused) {
				ctx.addIssue({ code: 'custom', message: refused, path: ['name'] });
			} else if (CUSTOM_API.test(input.name)) {
				ctx.addIssue({
					code: 'custom',
					message:
						"a publisher-prefixed name is a custom API: it runs the environment's own plug-in code, which can change data, so this read op does not run it",
					path: ['name'],
				});
			}
			for (const name of Object.keys(input.literalParameters ?? {})) {
				if (input.parameters && name in input.parameters) {
					ctx.addIssue({
						code: 'custom',
						message:
							'a parameter goes in parameters or literalParameters, not both',
						path: ['literalParameters', name],
					});
				}
			}
		}),
	// `unknown` because each function returns its own documented type.
	output: z.record(z.string(), z.unknown()),
	response: 'json',
	build: (input) => {
		const all: Array<[string, string]> = [
			...Object.entries(input.parameters ?? {}).map(
				([name, value]): [string, string] => [name, parameterLiteral(value)],
			),
			...Object.entries(input.literalParameters ?? {}),
		];
		const call = `${input.entitySet ? 'Microsoft.Dynamics.CRM.' : ''}${input.name}(${all
			.map(([name]) => `${name}=@${name}`)
			.join(',')})`;
		return {
			method: 'GET',
			path: api(`${boundPrefix(input)}/${call}`),
			route: `/api/data/v9.2/${input.entitySet ? '{entitySet}/' : ''}${input.name}(...)`,
			query: all.map(([name, literal]): [string, string] => [
				`@${name}`,
				literal,
			]),
			sensitive: leafValues(input.parameters),
		};
	},
});

const actionsRun = defineWrite({
	input: z
		.object({
			name: functionOrActionName.describe(
				'The action: `SendEmail`, `WinOpportunity`, `QualifyLead`, `Merge`, `GrantAccess`, `ExecuteWorkflow`, `AddToQueue`, `CloseIncident`, or a custom API.',
			),
			...boundFields,
			parameters: z
				.record(z.string().min(1), z.unknown())
				.optional()
				.describe(
					'The action\'s parameters, as its Web API reference shows them (`{ "IssueSend": true }` for SendEmail, `{ "OpportunityClose": { "subject": "Won", "opportunityid@odata.bind": "/opportunities(00000000-0000-0000-0000-000000000003)" }, "Status": 3 }` for WinOpportunity).',
				),
		})
		.strict()
		.superRefine(boundOnlyWithSet),
	output: z.union([
		// `unknown` because each action returns its own documented type.
		z.record(z.string(), z.unknown()),
		EmptySchema,
	]),
	response: 'jsonOrEmpty',
	build: (input) => ({
		method: 'POST',
		path: api(
			`${boundPrefix(input)}/${input.entitySet ? 'Microsoft.Dynamics.CRM.' : ''}${input.name}`,
		),
		route: `/api/data/v9.2/${input.entitySet ? '{entitySet}/' : ''}${input.name}`,
		body: input.parameters ?? {},
		timeoutMs: DATAVERSE_LONG_TIMEOUT_MS,
		sensitive: leafValues(input.parameters),
	}),
});

// ── Dataverse search ───────────────────────────────────────────────────────

const searchEntity = z
	.object({
		name: tableField,
		selectColumns: z.array(columnField).max(100).optional(),
		searchColumns: z.array(columnField).max(100).optional(),
		filter: z.string().min(1).max(4000).optional(),
	})
	.strict();

function searchEntities(
	entities: z.infer<typeof searchEntity>[] | undefined,
): string {
	if (!entities) return 'null';
	return JSON.stringify(
		entities.map((entity) => ({
			Name: entity.name,
			...(entity.selectColumns ? { SelectColumns: entity.selectColumns } : {}),
			...(entity.searchColumns ? { SearchColumns: entity.searchColumns } : {}),
			...(entity.filter ? { Filter: entity.filter } : {}),
		})),
	);
}

const searchOptions = z
	.object({
		querytype: z.enum(['simple', 'lucene']).optional(),
		searchmode: z.enum(['any', 'all']).optional(),
		besteffortsearchenabled: z.boolean().optional(),
		grouprankingenabled: z.boolean().optional(),
	})
	.strict()
	.describe(
		'Search options: `querytype` simple or lucene (wildcards, fuzzy `~`, proximity, boosting), `searchmode` any or all terms, `besteffortsearchenabled`, `grouprankingenabled`.',
	);

function optionsText(
	options: Record<string, string | boolean> | undefined,
): string {
	if (!options) return 'null';
	const entries = Object.entries(options).filter(
		([, value]) => value !== undefined,
	);
	if (entries.length === 0) return 'null';
	return JSON.stringify(
		Object.fromEntries(entries.map(([k, v]) => [k, String(v)])),
	);
}

const searchEntitiesField = z
	.array(searchEntity)
	.min(1)
	.max(50)
	.optional()
	.describe(
		'Tables to search, with the columns to search and return: `[{ "name": "account", "selectColumns": ["name", "address1_city"], "searchColumns": ["name"], "filter": "statecode eq 0" }]`. Default: every table configured for search.',
	);

const searchFilterField = z
	.string()
	.min(1)
	.max(4000)
	.optional()
	.describe(
		'A filter on columns every searched table has: `modifiedon ge 2026-01-01T00:00:00Z`.',
	);

const searchOrderbyField = z
	.array(z.string().regex(/^[@A-Za-z_][A-Za-z0-9_.]*(?: (?:asc|desc))?$/))
	.min(1)
	.max(20)
	.optional()
	.describe('Sort order: `["@search.score desc", "modifiedon desc"]`.');

const searchResponseSchema = <T extends z.ZodType>(value: T) =>
	z
		.object({
			Error: z
				.object({ code: z.string().nullish(), message: z.string().nullish() })
				.passthrough()
				.nullish(),
			Value: value,
			Facets: z.record(z.string(), z.array(z.unknown())).nullish(),
			Count: z.number().nullish(),
			QueryContext: z.unknown().optional(),
		})
		.passthrough();

const searchQuery = define({
	input: z
		.object({
			search: z
				.string()
				.min(1)
				.max(100)
				.describe('The text to search for (1 to 100 characters).'),
			entities: searchEntitiesField,
			filter: searchFilterField,
			facets: z
				.array(z.string().min(1).max(500))
				.max(20)
				.optional()
				.describe(
					'Facets to count: `["entityname,count:100", "ownerid,count:100"]`.',
				),
			orderby: searchOrderbyField,
			top: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Results to return (Dataverse returns 50 unless set, at most 100).',
				),
			skip: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
			count: z
				.boolean()
				.optional()
				.describe('Also return the number of matches.'),
			options: searchOptions.optional(),
		})
		.strict(),
	output: searchResponseSchema(
		z.array(
			z
				.object({
					Id: z.string().nullish(),
					EntityName: z.string().nullish(),
					ObjectTypeCode: z.number().nullish(),
					// `unknown` because the columns returned depend on the table and `selectColumns`.
					Attributes: z.record(z.string(), z.unknown()).nullish(),
					Highlights: z.record(z.string(), z.array(z.string())).nullish(),
					Score: z.number().nullish(),
				})
				.passthrough(),
		),
	),
	response: 'search',
	build: (input) => ({
		method: 'POST',
		path: api('/searchquery'),
		route: '/api/data/v9.2/searchquery',
		body: {
			search: input.search,
			entities: searchEntities(input.entities),
			filter: input.filter ?? null,
			facets: input.facets ? JSON.stringify(input.facets) : 'null',
			orderby: input.orderby ? JSON.stringify(input.orderby) : 'null',
			options: optionsText(input.options),
			...(input.top !== undefined ? { top: input.top } : {}),
			...(input.skip !== undefined ? { skip: input.skip } : {}),
			...(input.count !== undefined ? { count: input.count } : {}),
		},
		sensitive: [input.search, ...literalsIn(input.filter)],
	}),
});

const searchSuggest = define({
	input: z
		.object({
			search: z
				.string()
				.min(3)
				.max(100)
				.describe('The start of what the user typed (3 to 100 characters).'),
			entities: searchEntitiesField,
			filter: searchFilterField,
			fuzzy: z
				.boolean()
				.optional()
				.describe('Allow misspellings (default false).'),
			orderby: searchOrderbyField,
			top: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Suggestions to return (default 5).'),
			options: z
				.object({ advancedsuggestenabled: z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	output: searchResponseSchema(
		z.array(
			z
				.object({
					Text: z.string().nullish(),
					// `unknown` because the document holds the matched row's columns.
					Document: z.record(z.string(), z.unknown()).nullish(),
				})
				.passthrough(),
		),
	),
	response: 'search',
	build: (input) => ({
		method: 'POST',
		path: api('/searchsuggest'),
		route: '/api/data/v9.2/searchsuggest',
		body: {
			search: input.search,
			entities: searchEntities(input.entities),
			filter: input.filter ?? null,
			fuzzy: input.fuzzy ?? false,
			orderby: input.orderby ? JSON.stringify(input.orderby) : 'null',
			options: optionsText(input.options),
			...(input.top !== undefined ? { top: input.top } : {}),
		},
		sensitive: [input.search, ...literalsIn(input.filter)],
	}),
});

const searchAutocomplete = define({
	input: z
		.object({
			search: z
				.string()
				.min(1)
				.max(100)
				.describe('The text to complete (1 to 100 characters).'),
			entities: searchEntitiesField,
			filter: searchFilterField,
			fuzzy: z
				.boolean()
				.optional()
				.describe('Allow misspellings (default false).'),
		})
		.strict(),
	output: searchResponseSchema(z.string().nullish()),
	response: 'search',
	build: (input) => ({
		method: 'POST',
		path: api('/searchautocomplete'),
		route: '/api/data/v9.2/searchautocomplete',
		body: {
			search: input.search,
			entities: searchEntities(input.entities),
			filter: input.filter ?? null,
			fuzzy: input.fuzzy ?? false,
			options: 'null',
		},
		sensitive: [input.search, ...literalsIn(input.filter)],
	}),
});

export const dataverseOperations = {
	'actions.run': actionsRun,
	'columns.list': columnsList,
	'columns.listOptions': columnsListOptions,
	'files.delete': filesDelete,
	'files.download': filesDownload,
	'files.upload': filesUpload,
	'functions.run': functionsRun,
	'optionSets.get': optionSetsGet,
	'optionSets.list': optionSetsList,
	'organization.get': organizationGet,
	'organization.getVersion': organizationGetVersion,
	'records.associate': recordsAssociate,
	'records.create': recordsCreate,
	'records.createMany': recordsCreateMany,
	'records.delete': recordsDelete,
	'records.deleteMany': recordsDeleteMany,
	'records.disassociate': recordsDisassociate,
	'records.get': recordsGet,
	'records.list': recordsList,
	'records.listChanges': recordsListChanges,
	'records.listRelated': recordsListRelated,
	'records.queryFetchXml': recordsQueryFetchXml,
	'records.update': recordsUpdate,
	'records.updateConsent': recordsUpdateConsent,
	'records.updateMany': recordsUpdateMany,
	'records.upsert': recordsUpsert,
	'records.upsertMany': recordsUpsertMany,
	'relationships.list': relationshipsList,
	'search.autocomplete': searchAutocomplete,
	'search.query': searchQuery,
	'search.suggest': searchSuggest,
	'tables.countRows': tablesCountRows,
	'tables.get': tablesGet,
	'tables.list': tablesList,
	'users.getCurrent': usersGetCurrent,
} as const;

export type DataverseOperationId = keyof typeof dataverseOperations;

export const DATAVERSE_OPERATION_IDS = Object.keys(
	dataverseOperations,
) as DataverseOperationId[];
