// Generated with endpoints/operation-types.ts from WorkdayAdaptivePlanning's OpenAPI spec:
// one entry per operation in workdayadaptiveplanning-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { workdayadaptiveplanningSchemaEntry } from './openapi-schema';
import { createWorkdayAdaptivePlanningOperation as op } from './operations';

export const workdayadaptiveplanningEndpointsNested = {
	accounts: {
		create: op('accounts.create'),
		list: op('accounts.list'),
	},
	data: {
		export: op('data.export'),
		exportModeledSheet: op('data.exportModeledSheet'),
	},
	dimensions: {
		create: op('dimensions.create'),
		createValue: op('dimensions.createValue'),
		list: op('dimensions.list'),
		listFamilies: op('dimensions.listFamilies'),
	},
	levels: {
		create: op('levels.create'),
		list: op('levels.list'),
	},
	model: {
		getCalendar: op('model.getCalendar'),
		getTime: op('model.getTime'),
		getTransactionDefinition: op('model.getTransactionDefinition'),
		listAttributes: op('model.listAttributes'),
		listCurrencies: op('model.listCurrencies'),
		listInstances: op('model.listInstances'),
		listLocales: op('model.listLocales'),
	},
	sheets: {
		getDefinition: op('sheets.getDefinition'),
		list: op('sheets.list'),
	},
	versions: {
		list: op('versions.list'),
	},
} as const;

export const workdayadaptiveplanningEndpointSchemas = {
	'accounts.create': workdayadaptiveplanningSchemaEntry('accounts.create'),
	'accounts.list': workdayadaptiveplanningSchemaEntry('accounts.list'),
	'data.export': workdayadaptiveplanningSchemaEntry('data.export'),
	'data.exportModeledSheet': workdayadaptiveplanningSchemaEntry(
		'data.exportModeledSheet',
	),
	'dimensions.create': workdayadaptiveplanningSchemaEntry('dimensions.create'),
	'dimensions.createValue': workdayadaptiveplanningSchemaEntry(
		'dimensions.createValue',
	),
	'dimensions.list': workdayadaptiveplanningSchemaEntry('dimensions.list'),
	'dimensions.listFamilies': workdayadaptiveplanningSchemaEntry(
		'dimensions.listFamilies',
	),
	'levels.create': workdayadaptiveplanningSchemaEntry('levels.create'),
	'levels.list': workdayadaptiveplanningSchemaEntry('levels.list'),
	'model.getCalendar': workdayadaptiveplanningSchemaEntry('model.getCalendar'),
	'model.getTime': workdayadaptiveplanningSchemaEntry('model.getTime'),
	'model.getTransactionDefinition': workdayadaptiveplanningSchemaEntry(
		'model.getTransactionDefinition',
	),
	'model.listAttributes': workdayadaptiveplanningSchemaEntry(
		'model.listAttributes',
	),
	'model.listCurrencies': workdayadaptiveplanningSchemaEntry(
		'model.listCurrencies',
	),
	'model.listInstances': workdayadaptiveplanningSchemaEntry(
		'model.listInstances',
	),
	'model.listLocales': workdayadaptiveplanningSchemaEntry('model.listLocales'),
	'sheets.getDefinition': workdayadaptiveplanningSchemaEntry(
		'sheets.getDefinition',
	),
	'sheets.list': workdayadaptiveplanningSchemaEntry('sheets.list'),
	'versions.list': workdayadaptiveplanningSchemaEntry('versions.list'),
} satisfies RequiredPluginEndpointSchemas<
	typeof workdayadaptiveplanningEndpointsNested
>;

export const workdayadaptiveplanningEndpointMeta = {
	'accounts.create': {
		riskLevel: 'write',
		description:
			'Create a GL, custom, or assumption account beneath the specified parent account.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List GL, custom, and assumption account metadata visible for the requested version or sheet.',
	},
	'data.export': {
		riskLevel: 'read',
		description:
			'Export values from a selected plan or actuals version, optionally filtered by account, level, or time span.',
	},
	'data.exportModeledSheet': {
		riskLevel: 'read',
		description:
			'Export modeled-sheet rows for a specified version and sheet, with optional paging and time filters.',
	},
	'dimensions.create': {
		riskLevel: 'write',
		description:
			'Create a model dimension using a name and optional display label.',
	},
	'dimensions.createValue': {
		riskLevel: 'write',
		description:
			'Create a value within an existing dimension and assign optional attributes.',
	},
	'dimensions.list': {
		riskLevel: 'read',
		description:
			'List model dimensions and optionally filter by version or dimension IDs and include dimension values.',
	},
	'dimensions.listFamilies': {
		riskLevel: 'read',
		description:
			'List the dimension families configured in the planning instance.',
	},
	'levels.create': {
		riskLevel: 'write',
		description:
			'Create an organization level beneath an existing parent level, with optional model attributes.',
	},
	'levels.list': {
		riskLevel: 'read',
		description:
			'List organization levels with optional version and sheet context.',
	},
	'model.getCalendar': {
		riskLevel: 'read',
		description:
			'Retrieve calendar metadata for the planning instance, including configured time structures.',
	},
	'model.getTime': {
		riskLevel: 'read',
		description:
			'Retrieve model time strata and periods with optional legacy and locale fields.',
	},
	'model.getTransactionDefinition': {
		riskLevel: 'read',
		description:
			'Retrieve the columns and metadata configured for transaction data in the planning instance.',
	},
	'model.listAttributes': {
		riskLevel: 'read',
		description:
			'List custom model attributes and associated attribute values in the planning instance.',
	},
	'model.listCurrencies': {
		riskLevel: 'read',
		description:
			'List the currencies currently enabled in the planning instance.',
	},
	'model.listInstances': {
		riskLevel: 'read',
		description:
			'List the planning instances and optionally limit the results to instances accessible to the authenticated user.',
	},
	'model.listLocales': {
		riskLevel: 'read',
		description: 'List locales configured for Workday Adaptive Planning.',
	},
	'sheets.getDefinition': {
		riskLevel: 'read',
		description:
			'Retrieve a modeled or cube sheet definition by ID, including columns or model dimensions.',
	},
	'sheets.list': {
		riskLevel: 'read',
		description:
			'List sheets accessible to the current user in the selected planning instance.',
	},
	'versions.list': {
		riskLevel: 'read',
		description:
			'List plan and actuals versions visible to the authenticated integration user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof workdayadaptiveplanningEndpointsNested
>;
