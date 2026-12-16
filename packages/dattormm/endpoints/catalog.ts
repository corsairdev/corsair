// Generated with endpoints/operation-types.ts from DattoRmm's OpenAPI spec:
// one entry per operation in dattormm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dattormmSchemaEntry } from './openapi-schema';
import { createDattoRmmOperation as op } from './operations';

export const dattormmEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	alerts: {
		get: op('alerts.get'),
		listOpenForAccount: op('alerts.listOpenForAccount'),
		listOpenForDevice: op('alerts.listOpenForDevice'),
		listOpenForSite: op('alerts.listOpenForSite'),
		listResolvedForAccount: op('alerts.listResolvedForAccount'),
		listResolvedForDevice: op('alerts.listResolvedForDevice'),
		listResolvedForSite: op('alerts.listResolvedForSite'),
	},
	audits: {
		getHardware: op('audits.getHardware'),
		getPrinter: op('audits.getPrinter'),
		listSoftware: op('audits.listSoftware'),
	},
	devices: {
		get: op('devices.get'),
		list: op('devices.list'),
		listForSite: op('devices.listForSite'),
		setWarranty: op('devices.setWarranty'),
	},
	patches: {
		listForDevice: op('patches.listForDevice'),
		listForSite: op('patches.listForSite'),
	},
	sites: {
		get: op('sites.get'),
		list: op('sites.list'),
	},
	system: {
		getPagination: op('system.getPagination'),
		getRequestRate: op('system.getRequestRate'),
		getStatus: op('system.getStatus'),
	},
} as const;

export const dattormmEndpointSchemas = {
	'account.get': dattormmSchemaEntry('account.get'),
	'alerts.get': dattormmSchemaEntry('alerts.get'),
	'alerts.listOpenForAccount': dattormmSchemaEntry('alerts.listOpenForAccount'),
	'alerts.listOpenForDevice': dattormmSchemaEntry('alerts.listOpenForDevice'),
	'alerts.listOpenForSite': dattormmSchemaEntry('alerts.listOpenForSite'),
	'alerts.listResolvedForAccount': dattormmSchemaEntry(
		'alerts.listResolvedForAccount',
	),
	'alerts.listResolvedForDevice': dattormmSchemaEntry(
		'alerts.listResolvedForDevice',
	),
	'alerts.listResolvedForSite': dattormmSchemaEntry(
		'alerts.listResolvedForSite',
	),
	'audits.getHardware': dattormmSchemaEntry('audits.getHardware'),
	'audits.getPrinter': dattormmSchemaEntry('audits.getPrinter'),
	'audits.listSoftware': dattormmSchemaEntry('audits.listSoftware'),
	'devices.get': dattormmSchemaEntry('devices.get'),
	'devices.list': dattormmSchemaEntry('devices.list'),
	'devices.listForSite': dattormmSchemaEntry('devices.listForSite'),
	'devices.setWarranty': dattormmSchemaEntry('devices.setWarranty'),
	'patches.listForDevice': dattormmSchemaEntry('patches.listForDevice'),
	'patches.listForSite': dattormmSchemaEntry('patches.listForSite'),
	'sites.get': dattormmSchemaEntry('sites.get'),
	'sites.list': dattormmSchemaEntry('sites.list'),
	'system.getPagination': dattormmSchemaEntry('system.getPagination'),
	'system.getRequestRate': dattormmSchemaEntry('system.getRequestRate'),
	'system.getStatus': dattormmSchemaEntry('system.getStatus'),
} satisfies RequiredPluginEndpointSchemas<typeof dattormmEndpointsNested>;

export const dattormmEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Read account details and totals for managed, online, and offline devices.',
	},
	'alerts.get': {
		riskLevel: 'read',
		description: 'Read a single alert classification and source metadata.',
	},
	'alerts.listOpenForAccount': {
		riskLevel: 'read',
		description:
			'List open alerts for the account, with source identifiers and timestamps.',
	},
	'alerts.listOpenForDevice': {
		riskLevel: 'read',
		description:
			'List open alerts for the device, with source identifiers and timestamps.',
	},
	'alerts.listOpenForSite': {
		riskLevel: 'read',
		description:
			'List open alerts for the site, with source identifiers and timestamps.',
	},
	'alerts.listResolvedForAccount': {
		riskLevel: 'read',
		description:
			'List resolved alerts for the account, with source identifiers and timestamps.',
	},
	'alerts.listResolvedForDevice': {
		riskLevel: 'read',
		description:
			'List resolved alerts for the device, with source identifiers and timestamps.',
	},
	'alerts.listResolvedForSite': {
		riskLevel: 'read',
		description:
			'List resolved alerts for the site, with source identifiers and timestamps.',
	},
	'audits.getHardware': {
		riskLevel: 'read',
		description:
			'Read hardware, storage and operating system audit summaries for a device.',
	},
	'audits.getPrinter': {
		riskLevel: 'read',
		description:
			'Read printer hardware, counters and supply levels from its audit.',
	},
	'audits.listSoftware': {
		riskLevel: 'read',
		description: 'List software titles and versions from a device audit.',
	},
	'devices.get': {
		riskLevel: 'read',
		description: 'Read a device record with OS, connection and patch health.',
	},
	'devices.list': {
		riskLevel: 'read',
		description:
			'List managed devices across the account, with numbered pagination.',
	},
	'devices.listForSite': {
		riskLevel: 'read',
		description:
			'List managed device metadata for a site with numbered pagination.',
	},
	'devices.setWarranty': {
		riskLevel: 'destructive',
		description:
			'Set a device warranty date in yyyy-mm-dd format or clear the date with null. Clearing removes the previous value.',
	},
	'patches.listForDevice': {
		riskLevel: 'read',
		description: 'List patch IDs and installation states for one device.',
	},
	'patches.listForSite': {
		riskLevel: 'read',
		description: 'List patch statuses and affected device counts for a site.',
	},
	'sites.get': {
		riskLevel: 'read',
		description: 'Read site metadata and aggregate device counts by site UUID.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'List site metadata and device totals using page and max.',
	},
	'system.getPagination': {
		riskLevel: 'read',
		description: 'Read the platform maximum page size for paginated APIs.',
	},
	'system.getRequestRate': {
		riskLevel: 'read',
		description: 'Read current request usage, limits and window information.',
	},
	'system.getStatus': {
		riskLevel: 'read',
		description: 'Read the Datto platform version and status.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dattormmEndpointsNested>;
