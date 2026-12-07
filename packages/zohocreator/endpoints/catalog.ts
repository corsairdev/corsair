// Generated with endpoints/operation-types.ts from the ZohoCreator API reference:
// one entry per operation in zohocreator-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohocreatorSchemaEntry } from './openapi-schema';
import { createZohoCreatorOperation as op } from './operations';

export const zohocreatorEndpointsNested = {
	applications: {
		list: op('applications.list'),
		listByWorkspace: op('applications.listByWorkspace'),
	},
	bulkInsert: {
		create: op('bulkInsert.create'),
		download: op('bulkInsert.download'),
		get: op('bulkInsert.get'),
		setAction: op('bulkInsert.setAction'),
		upload: op('bulkInsert.upload'),
	},
	bulkRead: {
		create: op('bulkRead.create'),
		download: op('bulkRead.download'),
		get: op('bulkRead.get'),
	},
	fields: {
		list: op('fields.list'),
	},
	files: {
		download: op('files.download'),
		downloadFromSubform: op('files.downloadFromSubform'),
		upload: op('files.upload'),
	},
	forms: {
		list: op('forms.list'),
	},
	pages: {
		list: op('pages.list'),
	},
	publishedRecords: {
		create: op('publishedRecords.create'),
		get: op('publishedRecords.get'),
		list: op('publishedRecords.list'),
	},
	records: {
		create: op('records.create'),
		delete: op('records.delete'),
		deleteMany: op('records.deleteMany'),
		get: op('records.get'),
		list: op('records.list'),
		update: op('records.update'),
		updateMany: op('records.updateMany'),
	},
	reports: {
		list: op('reports.list'),
	},
	sections: {
		list: op('sections.list'),
	},
} as const;

export const zohocreatorEndpointSchemas = {
	'applications.list': zohocreatorSchemaEntry('applications.list'),
	'applications.listByWorkspace': zohocreatorSchemaEntry(
		'applications.listByWorkspace',
	),
	'bulkInsert.create': zohocreatorSchemaEntry('bulkInsert.create'),
	'bulkInsert.download': zohocreatorSchemaEntry('bulkInsert.download'),
	'bulkInsert.get': zohocreatorSchemaEntry('bulkInsert.get'),
	'bulkInsert.setAction': zohocreatorSchemaEntry('bulkInsert.setAction'),
	'bulkInsert.upload': zohocreatorSchemaEntry('bulkInsert.upload'),
	'bulkRead.create': zohocreatorSchemaEntry('bulkRead.create'),
	'bulkRead.download': zohocreatorSchemaEntry('bulkRead.download'),
	'bulkRead.get': zohocreatorSchemaEntry('bulkRead.get'),
	'fields.list': zohocreatorSchemaEntry('fields.list'),
	'files.download': zohocreatorSchemaEntry('files.download'),
	'files.downloadFromSubform': zohocreatorSchemaEntry(
		'files.downloadFromSubform',
	),
	'files.upload': zohocreatorSchemaEntry('files.upload'),
	'forms.list': zohocreatorSchemaEntry('forms.list'),
	'pages.list': zohocreatorSchemaEntry('pages.list'),
	'publishedRecords.create': zohocreatorSchemaEntry('publishedRecords.create'),
	'publishedRecords.get': zohocreatorSchemaEntry('publishedRecords.get'),
	'publishedRecords.list': zohocreatorSchemaEntry('publishedRecords.list'),
	'records.create': zohocreatorSchemaEntry('records.create'),
	'records.delete': zohocreatorSchemaEntry('records.delete'),
	'records.deleteMany': zohocreatorSchemaEntry('records.deleteMany'),
	'records.get': zohocreatorSchemaEntry('records.get'),
	'records.list': zohocreatorSchemaEntry('records.list'),
	'records.update': zohocreatorSchemaEntry('records.update'),
	'records.updateMany': zohocreatorSchemaEntry('records.updateMany'),
	'reports.list': zohocreatorSchemaEntry('reports.list'),
	'sections.list': zohocreatorSchemaEntry('sections.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zohocreatorEndpointsNested>;

export const zohocreatorEndpointMeta = {
	'applications.list': {
		riskLevel: 'read',
		description: 'Get Applications.',
	},
	'applications.listByWorkspace': {
		riskLevel: 'read',
		description: 'Get Applications by Workspace.',
	},
	'bulkInsert.create': {
		riskLevel: 'write',
		description: 'Create Bulk Insert Job.',
	},
	'bulkInsert.download': {
		riskLevel: 'read',
		description: 'Download Bulk Insert Result.',
	},
	'bulkInsert.get': {
		riskLevel: 'read',
		description: 'Get the Status of the Bulk Insert Job.',
	},
	'bulkInsert.setAction': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Start or abort a bulk insert job after uploading its input file.',
	},
	'bulkInsert.upload': {
		riskLevel: 'write',
		description:
			'Upload a CSV or a ZIP containing one CSV. Use the job ID returned by bulkInsert.create.',
	},
	'bulkRead.create': {
		riskLevel: 'write',
		description: 'Create Bulk Read job.',
	},
	'bulkRead.download': {
		riskLevel: 'read',
		description: 'Download Bulk Read Result.',
	},
	'bulkRead.get': {
		riskLevel: 'read',
		description: 'Get the Status of the Bulk Read Job.',
	},
	'fields.list': {
		riskLevel: 'read',
		description: 'Get Fields.',
	},
	'files.download': {
		riskLevel: 'read',
		description: 'Download File.',
	},
	'files.downloadFromSubform': {
		riskLevel: 'read',
		description: 'Download File from Subform.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description: 'Upload File.',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'Get Forms.',
	},
	'pages.list': {
		riskLevel: 'read',
		description: 'Get Pages.',
	},
	'publishedRecords.create': {
		riskLevel: 'destructive',
		description: 'Publish API Add Records.',
	},
	'publishedRecords.get': {
		riskLevel: 'read',
		description: 'Publish API Get Record Detail View.',
	},
	'publishedRecords.list': {
		riskLevel: 'read',
		description:
			'Supply the published report private link. Pass nextCursor as recordCursor to continue.',
	},
	'records.create': {
		riskLevel: 'destructive',
		description: 'Add Records.',
	},
	'records.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Record by ID.',
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete records matching criteria. When process_until_limit is true, check more_records and repeat as needed.',
	},
	'records.get': {
		riskLevel: 'read',
		description: 'Get Record Detail View.',
	},
	'records.list': {
		riskLevel: 'read',
		description:
			'Pass the response nextCursor back as recordCursor to fetch the next page.',
	},
	'records.update': {
		riskLevel: 'destructive',
		description: 'Update Record by ID.',
	},
	'records.updateMany': {
		riskLevel: 'destructive',
		description:
			'Update records matching criteria. When process_until_limit is true, check more_records and repeat as needed.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'Get Reports.',
	},
	'sections.list': {
		riskLevel: 'read',
		description: 'Get Sections.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohocreatorEndpointsNested
>;
