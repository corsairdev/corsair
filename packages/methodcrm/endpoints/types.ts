import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
const table = z
	.string()
	.regex(/^[A-Za-z_]\w{0,127}$/)
	.describe('Name of the table, from tables.list.');
// A record write that takes any table must not hand out access to the account.
const RIGHTS =
	/^(users?|roles?|permissions?|api_?keys?|user_?(roles?|permissions?|rights?)(_?(links?|maps?|assignments?))?)$/i;
export const dataTable = table.refine(
	(v) => !RIGHTS.test(v),
	'Users and their rights are managed in Method itself',
);
// Lines of a table that belongs to the record, such as __InvoiceLine.
const linesOf = (v: Record<string, unknown>) =>
	Object.entries(v).filter(([name]) => name.startsWith('__'));
/** Looks at every field name in a record, also inside its lines and values. */
const hasName = (value: unknown, wrong: (name: string) => boolean): boolean => {
	if (typeof value !== 'object' || value === null) return false;
	if (Array.isArray(value)) return value.some((item) => hasName(item, wrong));
	return Object.entries(value).some(
		([name, item]) => wrong(name) || hasName(item, wrong),
	);
};
const isRow = (row: unknown) =>
	typeof row === 'object' && row !== null && !Array.isArray(row);
export const recordId = z
	.number()
	.int()
	.min(1)
	.describe('The RecordID of the record.');
export const fileId = segment.describe('The id of the file, from files.list.');
// The password of a customer's portal is in the same table as their phone number.
// Replies leave it out, so asking for it or searching in it is refused too.
const query = z
	.string()
	.min(1)
	.refine((v) => !/password/i.test(v), 'Passwords can not be read or searched');
const fieldName = z
	.string()
	.regex(/^\w[\w ]{0,127}$/)
	.refine((v) => !/password/i.test(v), 'Passwords can not be read or searched');
// People add fields of their own, so the names are open here. The plugin compares
// them with the fields of the table before it sends anything.
const fields = z
	.record(z.string().regex(/^\w[\w ]{0,127}$/), z.json())
	.refine(
		(v) => Object.values(v).some((x) => !Array.isArray(x)),
		'Send at least one field of the record itself',
	)
	.refine(
		(v) =>
			linesOf(v).reduce(
				(sum, [, rows]) =>
					sum + (Array.isArray(rows) && rows.every(isRow) ? rows.length : 51),
				0,
			) <= 50,
		'Send lines as a list of records, 50 at most in one request',
	)
	.refine(
		(v) =>
			!hasName(
				v,
				(name) => name.startsWith('__') && RIGHTS.test(name.slice(2)),
			),
		'Users and their rights are managed in Method itself',
	)
	.refine(
		// It would stay readable in the record of the approval.
		(v) => !hasName(v, (name) => /password/i.test(name)),
		'Set a portal password in Method itself',
	)
	.describe(
		'Field names from tables.getFields, and their values. Give links to other records as IDs, in the field that ends in _RecordID.',
	);
// The operations for one kind of record change only that record. Its user name for the
// customer portal and records of other tables need the ones that ask for approval.
const plainFields = fields
	.refine(
		(v) => !Object.keys(v).some((name) => /^portalusername$/i.test(name)),
		'Portal access is set with records.update',
	)
	.refine(
		// IsOptOutOfMarketing: false would write to someone again who said no.
		(v) =>
			!hasName(v, (name) =>
				/opt_?out|opt_?in(?![a-z])|unsubscri|consent/i.test(name),
			),
		'Consent to marketing and billing emails is changed with records.update',
	)
	.refine(
		(v) => !linesOf(v).length,
		'Lines of other tables go with records.create or records.update',
	);
const contactChange = plainFields.refine(
	(v) => !Object.keys(v).some((name) => /^entity(_recordid)?$/i.test(name)),
	'Moving a contact to another company is done with records.update',
);
// Name is required, and what makes it a lead is set by the plugin.
const leadFields = plainFields
	.refine(
		(v) => typeof v.Name === 'string' && v.Name.length > 0,
		'Give the Name of the lead',
	)
	.refine(
		(v) => !Object.keys(v).some((name) => /^isleadstatusonly$/i.test(name)),
		'Turn a lead into a customer with records.update',
	);

const accountGetInput = z.strictObject({});
const tablesListInput = z.strictObject({});
const tablesGetFieldsInput = z.strictObject({
	table: table.describe('Table name'),
});
const recordsQueryInput = z
	.strictObject({
		table: table.describe('Table name'),
		apply: query
			.optional()
			.describe(
				'Counts and sums, such as aggregate(Amount with sum as Total) or groupby((Customer), aggregate($count as Invoices)). filter then works on the result.',
			),
		select: z
			.array(fieldName)
			.min(1)
			.optional()
			.describe(
				'Only these fields. Without it every field comes back, which can be hundreds.',
			),
		filter: query
			.optional()
			.describe(
				"Such as FirstName eq 'Amy' and TotalBalance gt 100. There are eq, ne, gt, ge, lt, le, and, or, not, contains(Name,'RT'), startswith and endswith. Text and times go in single quotes. A time without an offset counts as UTC. For a dropdown, compare the field that ends in _RecordID.",
			),
		orderby: query
			.optional()
			.describe('Such as RecordID asc. Give one to keep the pages stable.'),
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, 100 at most. The default is 10.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out first. Take it from nextLink.'),
		skiptoken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Where the next page starts. Take it from nextLink, unchanged, and keep the other fields as they were.',
			),
	})
	.refine((v) => v.skip === undefined || v.skiptoken === undefined, {
		path: ['skiptoken'],
		message: 'Give either skip or skiptoken',
	});
const recordsGetInput = z.strictObject({
	table: table.describe('Table name'),
	recordId: recordId.describe('RecordId of the record'),
	select: z
		.array(fieldName)
		.min(1)
		.optional()
		.describe(
			'Only these fields. Without it every field comes back, which can be hundreds.',
		),
	expand: fieldName
		.optional()
		.describe('One table whose records point at this one.'),
});
const recordsCountInput = z.strictObject({
	table: table.describe('Table name'),
	filter: query
		.optional()
		.describe(
			"Such as FirstName eq 'Amy' and TotalBalance gt 100. There are eq, ne, gt, ge, lt, le, and, or, not, contains(Name,'RT'), startswith and endswith. Text and times go in single quotes. A time without an offset counts as UTC. For a dropdown, compare the field that ends in _RecordID.",
		),
});
const leadsCreateInput = z.strictObject({ body: leadFields });
const contactsCreateInput = z.strictObject({ body: plainFields });
const contactsUpdateInput = z.strictObject({
	recordId: recordId.describe('RecordId of the record'),
	body: contactChange,
});
const activitiesCreateInput = z.strictObject({ body: plainFields });
const activitiesUpdateInput = z.strictObject({
	recordId: recordId.describe('RecordId of the record'),
	body: plainFields,
});
const recordsCreateInput = z.strictObject({
	table: dataTable.describe('Table name'),
	body: fields,
});
const recordsUpdateInput = z.strictObject({
	table: dataTable.describe('Table name'),
	recordId: recordId.describe('RecordId of the record'),
	body: fields,
});
const recordsDeleteInput = z.strictObject({
	table: dataTable.describe('Table name'),
	recordId: recordId.describe('RecordId of the record'),
});
const recordsSyncInput = z.strictObject({
	table: dataTable.describe('TableName'),
	recordId: recordId.describe('RecordId of the record'),
});
const filesListInput = z.strictObject({
	table: table.describe('Table name'),
	recordId: recordId.describe('RecordId of the record'),
});
const filesGetUrlInput = z.strictObject({ fileId: fileId.describe('Id') });
const filesSetAttachToEmailInput = z.strictObject({
	fileId: fileId.describe('Id'),
	body: z.strictObject({
		tableName: table,
		recordId: recordId,
		attachToEmail: z.boolean(),
	}),
});
const filesDeleteInput = z.strictObject({ fileId: fileId.describe('Id') });
export const methodcrmEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'tables.list': typeof tablesListInput;
	'tables.getFields': typeof tablesGetFieldsInput;
	'records.query': typeof recordsQueryInput;
	'records.get': typeof recordsGetInput;
	'records.count': typeof recordsCountInput;
	'leads.create': typeof leadsCreateInput;
	'contacts.create': typeof contactsCreateInput;
	'contacts.update': typeof contactsUpdateInput;
	'activities.create': typeof activitiesCreateInput;
	'activities.update': typeof activitiesUpdateInput;
	'records.create': typeof recordsCreateInput;
	'records.update': typeof recordsUpdateInput;
	'records.delete': typeof recordsDeleteInput;
	'records.sync': typeof recordsSyncInput;
	'files.list': typeof filesListInput;
	'files.getUrl': typeof filesGetUrlInput;
	'files.setAttachToEmail': typeof filesSetAttachToEmailInput;
	'files.delete': typeof filesDeleteInput;
} = {
	'account.get': accountGetInput,
	'tables.list': tablesListInput,
	'tables.getFields': tablesGetFieldsInput,
	'records.query': recordsQueryInput,
	'records.get': recordsGetInput,
	'records.count': recordsCountInput,
	'leads.create': leadsCreateInput,
	'contacts.create': contactsCreateInput,
	'contacts.update': contactsUpdateInput,
	'activities.create': activitiesCreateInput,
	'activities.update': activitiesUpdateInput,
	'records.create': recordsCreateInput,
	'records.update': recordsUpdateInput,
	'records.delete': recordsDeleteInput,
	'records.sync': recordsSyncInput,
	'files.list': filesListInput,
	'files.getUrl': filesGetUrlInput,
	'files.setAttachToEmail': filesSetAttachToEmailInput,
	'files.delete': filesDeleteInput,
};
const accountGetOutput = z.looseObject({});
const tablesListOutput = z.looseObject({
	count: numeric.nullish(),
	value: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				source: z.string().nullish(),
				canCreate: z.boolean().nullish(),
				canUpdate: z.boolean().nullish(),
				canDelete: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const tablesGetFieldsOutput = z.looseObject({
	name: z.string().nullish(),
	source: z.string().nullish(),
	canCreate: z.boolean().nullish(),
	canUpdate: z.boolean().nullish(),
	canDelete: z.boolean().nullish(),
	fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				required: z.boolean().nullish(),
				unique: z.boolean().nullish(),
				creatable: z.boolean().nullish(),
				mutable: z.boolean().nullish(),
				maxSize: numeric.nullish(),
				defaultValue: z.string().nullish(),
				references: z.string().nullish(),
				referencesField: z.string().nullish(),
				source: z.string().nullish(),
			}),
		)
		.nullish(),
});
const recordsQueryOutput = z.looseObject({
	count: z.number().int().nullish(),
	nextLink: z.string().nullish(),
	value: z.array(z.record(z.string(), z.json())),
});
const recordsGetOutput = z.record(z.string(), z.json());
const recordsCountOutput = z.number();
const leadsCreateOutput = z.number().int().min(1);
const contactsCreateOutput = z.number().int().min(1);
const contactsUpdateOutput = z.null();
const activitiesCreateOutput = z.number().int().min(1);
const activitiesUpdateOutput = z.null();
const recordsCreateOutput = z.number().int().min(1);
const recordsUpdateOutput = z.null();
const recordsDeleteOutput = z.null();
const recordsSyncOutput = z.null();
const filesListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		filename: z.string().nullish(),
		fileExtension: z.string().nullish(),
		size: numeric.nullish(),
		createdBy: z.string().nullish(),
		modifiedBy: z.string().nullish(),
		createdDate: z.string().nullish(),
		lastModifiedDate: z.string().nullish(),
		tenantId: reference.nullish(),
		links: z
			.array(
				z.looseObject({
					tableName: z.string().nullish(),
					recordId: reference.nullish(),
					attachToEmail: z.boolean().nullish(),
				}),
			)
			.nullish(),
	}),
);
const filesGetUrlOutput = z.string().min(1);
const filesSetAttachToEmailOutput = z.null();
const filesDeleteOutput = z.null();
export const methodcrmEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'tables.list': typeof tablesListOutput;
	'tables.getFields': typeof tablesGetFieldsOutput;
	'records.query': typeof recordsQueryOutput;
	'records.get': typeof recordsGetOutput;
	'records.count': typeof recordsCountOutput;
	'leads.create': typeof leadsCreateOutput;
	'contacts.create': typeof contactsCreateOutput;
	'contacts.update': typeof contactsUpdateOutput;
	'activities.create': typeof activitiesCreateOutput;
	'activities.update': typeof activitiesUpdateOutput;
	'records.create': typeof recordsCreateOutput;
	'records.update': typeof recordsUpdateOutput;
	'records.delete': typeof recordsDeleteOutput;
	'records.sync': typeof recordsSyncOutput;
	'files.list': typeof filesListOutput;
	'files.getUrl': typeof filesGetUrlOutput;
	'files.setAttachToEmail': typeof filesSetAttachToEmailOutput;
	'files.delete': typeof filesDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'tables.list': tablesListOutput,
	'tables.getFields': tablesGetFieldsOutput,
	'records.query': recordsQueryOutput,
	'records.get': recordsGetOutput,
	'records.count': recordsCountOutput,
	'leads.create': leadsCreateOutput,
	'contacts.create': contactsCreateOutput,
	'contacts.update': contactsUpdateOutput,
	'activities.create': activitiesCreateOutput,
	'activities.update': activitiesUpdateOutput,
	'records.create': recordsCreateOutput,
	'records.update': recordsUpdateOutput,
	'records.delete': recordsDeleteOutput,
	'records.sync': recordsSyncOutput,
	'files.list': filesListOutput,
	'files.getUrl': filesGetUrlOutput,
	'files.setAttachToEmail': filesSetAttachToEmailOutput,
	'files.delete': filesDeleteOutput,
};
