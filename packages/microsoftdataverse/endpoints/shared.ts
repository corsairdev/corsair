import { z } from 'zod';
import { DATAVERSE_API_PATH } from '../auth';

/**
 * A table, entity set, column or navigation property name. Dataverse names
 * are letters, digits and underscores (`account`, `accounts`,
 * `primarycontactid`, `contoso_projects`).
 */
export const NAME = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/;

/** A row id (a GUID, with no braces). */
export const GUID =
	/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;

export const entitySetField = z
	.string()
	.regex(NAME, 'letters, digits and underscores only')
	.describe(
		"The table's entity set name, the plural name in Web API URLs: `accounts`, `contacts`, `incidents`, `contoso_projects`. tables.list returns each table's `EntitySetName`.",
	);

export const tableField = z
	.string()
	.regex(NAME, 'letters, digits and underscores only')
	.describe(
		"The table's logical name (singular, lowercase): `account`, `contact`, `contoso_project`.",
	);

export const columnField = z
	.string()
	.regex(NAME, 'letters, digits and underscores only');

export const idField = z
	.string()
	.regex(GUID, 'a GUID such as 00000000-0000-0000-0000-000000000001')
	.describe("The row's primary key (a GUID).");

/** A value an alternate key column can hold. */
const keyValue = z.union([z.string().min(1), z.number(), z.boolean()]);

export const alternateKeyField = z
	.record(
		z.string().regex(NAME, 'letters, digits and underscores only'),
		keyValue,
	)
	.refine(
		(value) => Object.keys(value).length > 0,
		'name at least one key column',
	)
	.describe(
		'An alternate key instead of `id`: the key columns and their values, such as `{ "accountnumber": "ACC-1042" }`. The table must define that alternate key.',
	);

/** A row's column values, as the Web API takes them (`name`, `revenue`, `primarycontactid@odata.bind`). */
// `unknown` because a column can hold any JSON value its type allows; Dataverse checks each one.
export const rowField = z
	.record(z.string().min(1), z.unknown())
	.refine((value) => Object.keys(value).length > 0, 'set at least one column')
	.describe(
		'Column values by logical name. Set a lookup with `<navigation property>@odata.bind`, such as `"primarycontactid@odata.bind": "/contacts(00000000-0000-0000-0000-000000000002)"`.',
	);

export const selectField = z
	.array(columnField)
	.min(1)
	.max(500)
	.describe(
		'Columns to return (`$select`). Leave it out and Dataverse returns every column, which is slow on wide tables.',
	);

export const filterField = z
	.string()
	.min(1)
	.max(20_000)
	.describe(
		"An OData filter (`$filter`): `statecode eq 0 and contains(name,'Contoso')`, `createdon ge 2026-01-01T00:00:00Z`, `_primarycontactid_value eq 00000000-0000-0000-0000-000000000002`.",
	);

export const orderbyField = z
	.array(z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*(?: (?:asc|desc))?$/))
	.min(1)
	.max(20)
	.describe('Sort order (`$orderby`): `["name asc", "createdon desc"]`.');

export const expandField = z
	.string()
	.min(1)
	.max(4000)
	.describe(
		'Related rows to include (`$expand`): `primarycontactid($select=fullname,emailaddress1)` or `contact_customer_accounts($select=fullname;$top=5)`.',
	);

export const maxPageSizeField = z
	.number()
	.int()
	.min(1)
	.max(5000)
	.describe(
		"Rows per page (the `Prefer: odata.maxpagesize` header). The plugin asks for 100 unless you set this or `top`; Dataverse's own default is 5,000 standard rows.",
	);

export const formattedValuesField = z
	.boolean()
	.describe(
		'Also return display values (`<column>@OData.Community.Display.V1.FormattedValue`: choice labels, formatted dates and money, lookup names) and lookup table names.',
	);

export const etagField = z
	.string()
	.regex(/^W\/"\d+"$/, 'the row\'s @odata.etag, such as W/"1234567"')
	.describe(
		'Only change the row if it still has this version (its `@odata.etag`, such as `W/"1234567"`). Otherwise Dataverse answers 412.',
	);

/** The plugin's page size when the caller sets neither `maxPageSize` nor `top`. */
export const DEFAULT_PAGE_SIZE = 100;

/** Annotations `formattedValues` asks for. */
export const FORMATTED_ANNOTATIONS =
	'OData.Community.Display.V1.FormattedValue,Microsoft.Dynamics.CRM.lookuplogicalname,Microsoft.Dynamics.CRM.associatednavigationproperty';

/** An OData string literal: single quotes doubled. */
export function stringLiteral(value: string): string {
	return `'${value.replaceAll("'", "''")}'`;
}

/** A key value inside a path segment: a string is quoted and percent-encoded. */
export function keyLiteral(value: string | number | boolean): string {
	if (typeof value !== 'string') return String(value);
	return `'${encodeURIComponent(value.replaceAll("'", "''"))}'`;
}

/** `(<guid>)` or `(accountnumber='ACC-1042')`. */
export function rowKeySegment(input: {
	id?: string;
	alternateKey?: Record<string, string | number | boolean>;
}): string {
	if (input.id) return `(${input.id})`;
	const parts = Object.entries(input.alternateKey ?? {}).map(
		([name, value]) => `${name}=${keyLiteral(value)}`,
	);
	return `(${parts.join(',')})`;
}

/** The values of an alternate key (customer data, scrubbed from errors). */
export function keyValues(
	alternateKey: Record<string, string | number | boolean> | undefined,
): string[] {
	// Numbers stay in error reasons (Y49), as in `leafValues`.
	return Object.values(alternateKey ?? {}).filter(
		(value): value is string => typeof value === 'string',
	);
}

export function api(path: string): string {
	return `${DATAVERSE_API_PATH}${path}`;
}

/** Exactly one of `id` and `alternateKey`. */
export function oneRowKey(
	input: { id?: string; alternateKey?: Record<string, unknown> },
	ctx: z.RefinementCtx,
) {
	const given = (input.id ? 1 : 0) + (input.alternateKey ? 1 : 0);
	if (given !== 1) {
		ctx.addIssue({
			code: 'custom',
			message: 'pass exactly one of id and alternateKey',
			path: ['id'],
		});
	}
}

/** A Dataverse row: column values plus OData annotations. */
// `unknown` because a row's columns depend on the table and the environment's customizations.
export const RowSchema = z.record(z.string(), z.unknown());

export const PageSchema = z
	.object({
		value: z.array(RowSchema),
		'@odata.context': z.string().nullish(),
		'@odata.nextLink': z
			.string()
			.nullish()
			.describe('Pass it as `nextLink` to read the next page.'),
		'@odata.count': z.number().nullish(),
		'@Microsoft.Dynamics.CRM.totalrecordcount': z.number().nullish(),
		'@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded': z
			.boolean()
			.nullish(),
	})
	.passthrough();

export const EmptySchema = z
	.object({
		success: z
			.literal(true)
			.describe('Dataverse accepted the call; it answered 204 with no body.'),
	})
	.strict();

/**
 * Tables the generic row writes (create, update, upsert, associate) refuse:
 * they hold users, security roles, teams and business units (access changes),
 * automation and integration registrations (workflows and flows, webhooks and
 * plug-in steps, connection references, environment variables, custom APIs)
 * and environment settings. Changing them can lock people out, grant access
 * or send the environment's events to another address, so they need a
 * person's own tools. Deletes are destructive (approval) and are not limited.
 */
export const PROTECTED_ENTITY_SETS: ReadonlySet<string> = new Set([
	'systemusers',
	'teams',
	'roles',
	'businessunits',
	'teammemberships',
	'positions',
	'fieldsecurityprofiles',
	'fieldpermissions',
	'principalobjectattributeaccessset',
	'privileges',
	'workflows',
	'asyncoperations',
	'bulkdeleteoperations',
	'callbackregistrations',
	'serviceendpoints',
	'sdkmessageprocessingsteps',
	'sdkmessageprocessingstepimages',
	'sdkmessageprocessingstepsecureconfigs',
	'pluginassemblies',
	'plugintypes',
	'pluginpackages',
	'environmentvariabledefinitions',
	'environmentvariablevalues',
	'connectionreferences',
	'connectors',
	'customapis',
	'customapirequestparameters',
	'customapiresponseproperties',
	'managedidentities',
	'keyvaultreferences',
	'organizations',
	'solutions',
	'solutioncomponents',
	'publishers',
	'appmodules',
	// The organization's mail server profiles (server locations and their
	// passwords) and mailboxes: a change repoints where mail is sent and read.
	'emailserverprofiles',
	'mailboxes',
]);

export function refuseProtected(
	entitySet: string,
	ctx: z.RefinementCtx,
	field = 'entitySet',
) {
	if (PROTECTED_ENTITY_SETS.has(entitySet.toLowerCase())) {
		ctx.addIssue({
			code: 'custom',
			message:
				'this table holds users, security roles, automation or integration settings; the plugin does not change it (see the plugin overview)',
			path: [field],
		});
	}
}

/**
 * Columns that record a person's opt-out (`donotemail`, `donotbulkemail`,
 * `donotphone`, `donotpostalmail`, `donotfax`, `donotsendmm`,
 * `msdyn_gdproptout`). Setting one to false undoes the opt-out, so the row
 * writes refuse that (Y71); opting a person out (true) is allowed.
 * records.updateConsent changes them either way, with approval.
 */
export const CONSENT_COLUMN = /^(donot[a-z]+|msdyn_gdproptout)$/i;

// `unknown` because a column holds any JSON value.
function undoesOptOut(value: unknown): boolean {
	return value === false || value === 0 || value === 'false';
}

/** Refuses a row (or rows) that would undo a person's opt-out. */
/** Columns that set who owns a row: changing them is a reassignment. */
const OWNER_COLUMN =
	/^(ownerid|owninguser|owningteam|owningbusinessunit)(@odata\.bind)?$/i;

/**
 * Updates and upserts don't reassign rows: Dataverse assigns by updating
 * `ownerid`, which changes who can see the row and cascades to its related
 * rows (an access change, like GrantAccess, which is destructive). A create
 * can still set its first owner.
 */
export function refuseOwnerChange(
	rows: Record<string, unknown> | Record<string, unknown>[],
	ctx: z.RefinementCtx,
	field: string,
) {
	const list = Array.isArray(rows) ? rows : [rows];
	list.forEach((row, index) => {
		for (const column of Object.keys(row)) {
			if (OWNER_COLUMN.test(column)) {
				ctx.addIssue({
					code: 'custom',
					message: `${column}: reassigning a row changes who can see it and its related rows; the plugin does not reassign rows (a create can set the first owner)`,
					path: Array.isArray(rows) ? [field, index, column] : [field, column],
				});
			}
		}
	});
}

/**
 * Columns and fields that hold a credential Dataverse stores or issues
 * (Y84): plug-in secure configuration, credential and mail server
 * passwords, certificates, the data encryption key, and service endpoint
 * keys. Masked in every answer at any depth, including rows reached through
 * `$expand` and function results, with their formatted-value annotations.
 */
const STORED_SECRET = new Set([
	'secureconfig',
	'password',
	'incomingpassword',
	'outgoingpassword',
	'certificate',
	'encryptionkey',
	'clientsecret',
	'authvalue',
	'saskey',
	'sastoken',
	'connectionstring',
]);

/** The answer with every stored credential replaced by `[REDACTED]`; the rest unchanged. */
// `unknown` because the answer is untrusted JSON until its schema parses it.
export function withoutStoredSecrets(value: unknown, depth = 0): unknown {
	if (depth > 64 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutStoredSecrets(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		const column = key.split('@')[0]?.toLowerCase() ?? '';
		result[key] =
			STORED_SECRET.has(column) && typeof inner === 'string'
				? '[REDACTED]'
				: withoutStoredSecrets(inner, depth + 1);
	}
	return result;
}

export function refuseOptIn(
	rows: Record<string, unknown> | Record<string, unknown>[],
	ctx: z.RefinementCtx,
	field: string,
) {
	const list = Array.isArray(rows) ? rows : [rows];
	list.forEach((row, index) => {
		for (const [column, value] of Object.entries(row)) {
			if (CONSENT_COLUMN.test(column) && undoesOptOut(value)) {
				ctx.addIssue({
					code: 'custom',
					message: `${column}: setting an opt-out column to false undoes the person's opt-out; use records.updateConsent (needs approval)`,
					path: Array.isArray(rows) ? [field, index, column] : [field, column],
				});
			}
		}
	});
}
