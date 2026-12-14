import { z } from 'zod';

const Id = z.string();
const Name = z.string();
const Description = z.string().optional();
const Limit = z.number().optional();
const Offset = z.number().optional();
const FieldValue = z.object({
	key: z.string(),
	value: z.union([z.string(), z.number(), z.boolean()]),
});

export const EmptyInput = z.object({});
export const DatabaseInput = z.object({ database_id: Id });
export const CreateDatabaseInput = z.object({
	workspace_id: Id,
	name: Name,
	description: Description,
});
export const UpdateDatabaseInput = DatabaseInput.extend({
	name: Name.optional(),
	description: Description,
});
export const TableInput = z.object({
	database_id: Id,
	table_id: Id,
});
export const CreateTableInput = z.object({
	database_id: Id,
	name: Name,
	description: Description,
	primary_field_name: Name.optional(),
});
export const UpdateTableInput = TableInput.extend({
	name: Name.optional(),
	description: Description,
});
export const DeleteTableInput = TableInput.extend({
	force: z.boolean().optional(),
});
export const FieldInput = TableInput.extend({ field_id: Id });
export const CreateFieldInput = TableInput.extend({
	name: Name,
	type: z.string(),
});
export const UpdateFieldInput = FieldInput.extend({
	name: Name.optional(),
	type: z.string().optional(),
});
export const ListRecordsInput = TableInput.extend({
	limit: Limit,
	offset: Offset,
	view_id: Id.optional(),
});
export const RecordInput = TableInput.extend({ record_id: Id });
export const WriteRecordInput = TableInput.extend({
	fields: z.array(FieldValue),
});
export const UpdateRecordInput = RecordInput.extend({
	fields: z.array(FieldValue),
});
export const SearchRecordsInput = TableInput.extend({
	field_id: Id,
	query: z.string(),
	limit: Limit,
	offset: Offset,
});

const Database = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	tables_count: z.number().optional(),
});
const Table = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});
const Field = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	type: z.string().optional(),
});
const View = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});
const Record = z.object({
	id: z.string().optional(),
	fields: z.array(z.object({ key: z.string(), value: z.string() })),
});
const Ok = z.object({ ok: z.boolean() });

export const EndpointInputSchemas = {
	'databases.list': EmptyInput,
	'databases.get': DatabaseInput,
	'databases.create': CreateDatabaseInput,
	'databases.update': UpdateDatabaseInput,
	'databases.delete': DatabaseInput,
	'tables.list': DatabaseInput,
	'tables.get': TableInput,
	'tables.create': CreateTableInput,
	'tables.update': UpdateTableInput,
	'tables.delete': DeleteTableInput,
	'tables.views': TableInput,
	'fields.get': FieldInput,
	'fields.create': CreateFieldInput,
	'fields.update': UpdateFieldInput,
	'fields.delete': FieldInput,
	'records.list': ListRecordsInput,
	'records.get': RecordInput,
	'records.create': WriteRecordInput,
	'records.update': UpdateRecordInput,
	'records.delete': RecordInput,
	'records.search': SearchRecordsInput,
} as const;

export const EndpointOutputSchemas = {
	'databases.list': z.object({ databases: z.array(Database) }),
	'databases.get': z.object({ databases: z.array(Database) }),
	'databases.create': z.object({ databases: z.array(Database) }),
	'databases.update': z.object({ databases: z.array(Database) }),
	'databases.delete': Ok,
	'tables.list': z.object({ tables: z.array(Table) }),
	'tables.get': z.object({ tables: z.array(Table) }),
	'tables.create': z.object({ tables: z.array(Table) }),
	'tables.update': z.object({ tables: z.array(Table) }),
	'tables.delete': Ok,
	'tables.views': z.object({ views: z.array(View) }),
	'fields.get': z.object({ fields: z.array(Field) }),
	'fields.create': z.object({ fields: z.array(Field) }),
	'fields.update': z.object({ fields: z.array(Field) }),
	'fields.delete': Ok,
	'records.list': z.object({
		records: z.array(Record),
		total: z.number().optional(),
	}),
	'records.get': z.object({
		records: z.array(Record),
		total: z.number().optional(),
	}),
	'records.create': z.object({
		records: z.array(Record),
		total: z.number().optional(),
	}),
	'records.update': z.object({
		records: z.array(Record),
		total: z.number().optional(),
	}),
	'records.delete': Ok,
	'records.search': z.object({
		records: z.array(Record),
		total: z.number().optional(),
	}),
} as const;
