import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { QuickbaseContext } from '../index';

function operation<
	// Operations have different nested inputs. I retains each concrete schema while the transport needs named fields.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		QuickbaseContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.code;
			throw new Error(
				`Invalid Quickbase ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Quickbase ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const dbid = z.string().regex(/^[a-zA-Z0-9]+$/);
const appInput = z.strictObject({ appId: dbid });
const tableInput = z.strictObject({ tableId: dbid });
const id = z.int().positive();
const app = z.object({
	id: dbid,
	name: z.string(),
	description: z.string().nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	timeZone: z.string().nullish(),
	dateFormat: z.string().nullish(),
});
const table = z.object({
	id: dbid,
	name: z.string(),
	alias: z.string().nullish(),
	description: z.string().nullish(),
	keyFieldId: z.int().nullish(),
	singleRecordName: z.string().nullish(),
	pluralRecordName: z.string().nullish(),
});
const field = z.object({
	properties: z
		.object({
			comments: z.string().nullish(),
			doesTotal: z.boolean().nullish(),
			autoSave: z.boolean().nullish(),
			defaultValueLuid: z.int().nullish(),
			useI18NFormat: z.boolean().nullish(),
			maxVersions: z.int().nullish(),
			carryChoices: z.boolean().nullish(),
			format: z.int().nullish(),
			maxLength: z.int().nullish(),
			linkText: z.string().nullish(),
			parentFieldId: z.int().nullish(),
			displayTimezone: z.boolean().nullish(),
			summaryTargetFieldId: z.int().nullish(),
			allowNewChoices: z.boolean().nullish(),
			masterChoiceFieldId: z.int().nullish(),
			defaultToday: z.boolean().nullish(),
			units: z.string().nullish(),
			lookupTargetFieldId: z.int().nullish(),
			summaryFunction: z.string().nullish(),
			sourceFieldId: z.int().nullish(),
			masterTableTag: z.string().nullish(),
			doesAverage: z.boolean().nullish(),
			formula: z.string().nullish(),
			decimalPlaces: z.int().nullish(),
			defaultCountryCode: z.string().nullish(),
			seeVersions: z.boolean().nullish(),
			displayMonth: z.string().nullish(),
			numLines: z.int().nullish(),
			displayEmail: z.string().nullish(),
			defaultKind: z.string().nullish(),
			coverText: z.string().nullish(),
			currencySymbol: z.string().nullish(),
			masterChoiceTableId: z.string().nullish(),
			targetFieldId: z.int().nullish(),
			displayUser: z.string().nullish(),
			blankIsZero: z.boolean().nullish(),
			exact: z.boolean().nullish(),
			startField: z.int().nullish(),
			defaultDomain: z.string().nullish(),
			defaultValue: z.string().nullish(),
			// Quickbase specifies an array without a stable choice item schema.
			choicesLuid: z.array(z.unknown()).nullish(),
			abbreviate: z.boolean().nullish(),
			xmlTag: z.string().nullish(),
			targetTableName: z.string().nullish(),
			numberFormat: z.int().nullish(),
			appearsAs: z.string().nullish(),
			width: z.int().nullish(),
			currencyFormat: z.string().nullish(),
			foreignKey: z.boolean().nullish(),
			displayDayOfWeek: z.boolean().nullish(),
			summaryReferenceFieldId: z.int().nullish(),
			commaStart: z.int().nullish(),
			choices: z.array(z.string()).nullish(),
			targetTableId: z.string().nullish(),
			displayRelative: z.boolean().nullish(),
			// Composite parts vary by field type. Preserve them without assuming one part shape.
			compositeFields: z.array(z.unknown()).nullish(),
			displayCheckboxAsText: z.boolean().nullish(),
			versionMode: z.string().nullish(),
			displayTime: z.boolean().nullish(),
			durationField: z.int().nullish(),
			snapFieldId: z.int().nullish(),
			hours24: z.boolean().nullish(),
			sortAlpha: z.boolean().nullish(),
			sortAsGiven: z.boolean().nullish(),
			hasExtension: z.boolean().nullish(),
			workWeek: z.int().nullish(),
			useNewWindow: z.boolean().nullish(),
			postTempToken: z.boolean().nullish(),
			appendOnly: z.boolean().nullish(),
			displayAsLink: z.boolean().nullish(),
			allowHTML: z.boolean().nullish(),
			allowMentions: z.boolean().nullish(),
			lookupReferenceFieldId: z.int().nullish(),
		})
		.nullish(),
	id,
	label: z.string().nullish(),
	fieldType: z.string().nullish(),
	mode: z.string().nullish(),
	required: z.boolean().nullish(),
	unique: z.boolean().nullish(),
	fieldHelp: z.string().nullish(),
});
const report = z.object({
	query: z
		.object({
			tableId: z.string().nullish(),
			filter: z.string().nullish(),
			formulaFields: z
				.array(
					z.object({
						id: z.int().nullish(),
						label: z.string().nullish(),
						fieldType: z.string().nullish(),
						formula: z.string().nullish(),
						decimalPrecision: z.int().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	// Each report type defines its own property values, so only the property names are shared.
	properties: z.record(z.string(), z.unknown()).nullish(),
	id: z.union([z.string(), z.int()]),
	name: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	usedCount: z.int().nullish(),
});
const direction = z.enum(['ASC', 'DESC', 'equal-values']);
const query = z.strictObject({
	from: dbid,
	select: z.array(id).optional(),
	where: z.union([z.string().min(1), z.array(id).min(1).max(50000)]).optional(),
	sortBy: z
		.union([
			z.literal(false),
			z.array(z.strictObject({ fieldId: id, order: direction })),
		])
		.optional(),
	groupBy: z
		.array(z.strictObject({ fieldId: id, grouping: direction }))
		.optional(),
	options: z
		.strictObject({
			skip: z.int().nonnegative().optional(),
			top: z.int().nonnegative().optional(),
			compareWithAppLocalTime: z.boolean().optional(),
		})
		.optional(),
});
const results = z.object({
	fields: z.array(
		z.object({ id, label: z.string().nullish(), type: z.string().nullish() }),
	),
	data: z.array(
		z.record(z.string().regex(/^[0-9]+$/), z.object({ value: z.json() })),
	),
	metadata: z.object({
		skip: z.int().nullish(),
		top: z.int().nullish(),
		numFields: z.int().nullish(),
		numRecords: z.int(),
		totalRecords: z.int(),
	}),
});

const operations = {
	'apps.get': operation(
		'apps.get',
		'GET',
		'/v1/apps/{appId}',
		appInput,
		app,
		'Read an application by its database ID.',
	),
	'tables.list': operation(
		'tables.list',
		'GET',
		'/v1/tables',
		appInput,
		z.array(table),
		'List all tables in an application.',
	),
	'tables.get': operation(
		'tables.get',
		'GET',
		'/v1/tables/{tableId}',
		appInput.extend({ tableId: dbid }),
		table,
		'Read one table and identify its key field.',
	),
	'fields.list': operation(
		'fields.list',
		'GET',
		'/v1/fields',
		tableInput,
		z.array(field),
		'List field IDs, labels and types for a table.',
	),
	'fields.get': operation(
		'fields.get',
		'GET',
		'/v1/fields/{fieldId}',
		tableInput.extend({ fieldId: id }),
		field,
		'Read one field definition.',
	),
	'reports.list': operation(
		'reports.list',
		'GET',
		'/v1/reports',
		tableInput,
		z.array(report),
		'List saved reports in a table.',
	),
	'reports.get': operation(
		'reports.get',
		'GET',
		'/v1/reports/{reportId}',
		tableInput.extend({ reportId: id }),
		report,
		'Read one saved report definition.',
	),
	'records.query': operation(
		'records.query',
		'POST',
		'/v1/records/query',
		query,
		results,
		'Select and filter records using Quickbase field IDs. Page with options.skip and options.top.',
	),
};
export const quickbaseEndpoints = {
	apps: { get: operations['apps.get'].endpoint },
	tables: {
		list: operations['tables.list'].endpoint,
		get: operations['tables.get'].endpoint,
	},
	fields: {
		list: operations['fields.list'].endpoint,
		get: operations['fields.get'].endpoint,
	},
	reports: {
		list: operations['reports.list'].endpoint,
		get: operations['reports.get'].endpoint,
	},
	records: { query: operations['records.query'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const quickbaseEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const quickbaseEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const quickbaseEndpointInputSchemas = project('input');
export const quickbaseEndpointOutputSchemas = project('output');
