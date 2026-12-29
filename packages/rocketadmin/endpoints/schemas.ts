import { z } from 'zod';

const denied =
	/^(?:authorization|password|pwd|(?:access|refresh|session|agent)[-_]?token|token|(?:x[-_])?api[-_]?key|(?:private|signing|secret|ssh)[-_]?key|secret|credentials?|masterpwd|master[-_]?password|__proto__|constructor|prototype)$/i;
const column = z
	.string()
	.min(1)
	.max(255)
	.refine(
		(name) => !denied.test(name),
		'Credential and reserved column names are excluded',
	);
const tableName = z
	.string()
	.min(1)
	.max(255)
	.refine(
		(name) =>
			!/(?:^|[._-])(?:credentials|secrets|passwords|api[-_]?keys|tokens|sessions)(?:$|[._-])/i.test(
				name,
			),
		'Credential tables are excluded',
	);
const jsonObject = z.record(z.string(), z.json());
const values = z
	.record(column, z.json())
	.refine(
		(record) => Object.keys(record).length > 0,
		'Provide at least one column value',
	);
const keyName = column.refine(
	(name) => !/^(?:tableName|_uncached)$/i.test(name) && !/[\[\]]/.test(name),
	'Use a primary-key column outside the reserved query fields',
);
const keys = z
	.record(keyName, z.union([z.string().min(1), z.number(), z.boolean()]))
	.refine(
		(record) => Object.keys(record).length > 0,
		'Provide each primary-key column',
	);
const connection = { connectionId: z.string().regex(/^[A-Za-z0-9_-]{1,38}$/) };
const table = { ...connection, tableName };
const uncached = { _uncached: z.boolean().optional() };
export const listConnections = z.strictObject({});
export const listTables = z.strictObject({
	...connection,
	hidden: z.boolean().optional(),
});
export const structureInput = z.strictObject({
	...table,
	fresh: z.boolean().optional(),
});
export const readRow = z.strictObject({
	...table,
	...uncached,
	primaryKey: keys,
});
export const createRow = z.strictObject({ ...table, values });
export const updateRow = z.strictObject({ ...readRow.shape, values });
export const deleteRows = z.strictObject({
	...table,
	primaryKeys: z.array(keys).min(1),
});
export const updateRows = z.strictObject({
	...deleteRows.shape,
	newValues: values,
});
const comparison = z.union([z.string(), z.number(), z.boolean()]);
const filter = z
	.strictObject({
		startswith: z.string().optional(),
		endswith: z.string().optional(),
		contains: z.string().optional(),
		icontains: z.string().optional(),
		gt: comparison.optional(),
		lt: comparison.optional(),
		gte: comparison.optional(),
		lte: comparison.optional(),
		eq: comparison.nullable().optional(),
		empty: z.boolean().optional(),
		in: z.array(comparison).min(1).optional(),
		between: z.tuple([comparison, comparison]).optional(),
	})
	.refine(
		(value) => Object.keys(value).length > 0,
		'Provide one or more filter conditions',
	);
export const listRows = z
	.strictObject({
		...table,
		...uncached,
		page: z.int().min(1).optional(),
		perPage: z.int().min(1).optional(),
		search: z.string().optional(),
		sort_by: column.optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		filters: z.record(column, filter).optional(),
	})
	.refine(
		({ page, perPage }) => (page === undefined) === (perPage === undefined),
		'Pass page and perPage together',
	)
	.refine(
		({ sort_by, sort_order }) =>
			(sort_by === undefined) === (sort_order === undefined),
		'Pass sort_by and sort_order together',
	);

export const connections = z.object({
	connections: z.array(
		z.object({
			connection: z.object({
				id: z.string(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				database: z.string().nullish(),
				schema: z.string().nullish(),
				isTestConnection: z.boolean().optional(),
				isFrozen: z.boolean().optional(),
				masterEncryption: z.boolean().optional(),
			}),
			accessLevel: z.string().optional(),
		}),
	),
	connectionsCount: z.number().optional(),
});
export const tables = z.object({
	tables: z.array(
		z.object({
			table: z.string(),
			display_name: z.string().nullish(),
			isView: z.boolean().optional(),
		}),
	),
	table_categories: z
		.array(
			z.object({
				category_id: z.string(),
				category_name: z.string().nullish(),
				category_color: z.string().nullish(),
				tables: z.array(z.string()).optional(),
			}),
		)
		.nullish(),
});
const primaryColumns = z.array(z.object({ column_name: z.string() }));
const structure = z.array(
	z.object({
		column_name: z.string(),
		data_type: z.string().optional(),
		auto_increment: z.boolean().optional(),
		allow_null: z.boolean().optional(),
		isExcluded: z.boolean().optional(),
		character_maximum_length: z.number().nullish(),
	}),
);
export const tableStructure = z.object({
	structure,
	primaryColumns: primaryColumns.nullish(),
});
export const rows = z.object({
	rows: z.array(jsonObject),
	primaryColumns: primaryColumns.nullish(),
	structure: structure.nullish(),
	pagination: z
		.object({
			total: z.number(),
			lastPage: z.number(),
			perPage: z.number(),
			currentPage: z.number(),
		})
		.nullish(),
});
export const row = z.object({
	row: jsonObject,
	primaryColumns: primaryColumns.nullish(),
	structure: structure.nullish(),
});
export const success = z.object({ success: z.boolean() });
