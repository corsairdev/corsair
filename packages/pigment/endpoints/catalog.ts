// Generated with endpoints/operation-types.ts from Pigment's OpenAPI spec:
// one entry per operation in pigment-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pigmentSchemaEntry } from './openapi-schema';
import { createPigmentOperation as op } from './operations';

export const pigmentEndpointsNested = {
	dataFlows: {
		getStatus: op('dataFlows.getStatus'),
		list: op('dataFlows.list'),
		trigger: op('dataFlows.trigger'),
	},
	exports: {
		downloadList: op('exports.downloadList'),
		downloadMetric: op('exports.downloadMetric'),
		downloadTable: op('exports.downloadTable'),
		downloadView: op('exports.downloadView'),
	},
	files: {
		download: op('files.download'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	imports: {
		getStatus: op('imports.getStatus'),
		trigger: op('imports.trigger'),
		triggerLooker: op('imports.triggerLooker'),
		uploadCsv: op('imports.uploadCsv'),
	},
	metadata: {
		listApplications: op('metadata.listApplications'),
		listBlocks: op('metadata.listBlocks'),
		listImportConfigurations: op('metadata.listImportConfigurations'),
		listSnapshots: op('metadata.listSnapshots'),
		listViews: op('metadata.listViews'),
	},
} as const;

export const pigmentEndpointSchemas = {
	'dataFlows.getStatus': pigmentSchemaEntry('dataFlows.getStatus'),
	'dataFlows.list': pigmentSchemaEntry('dataFlows.list'),
	'dataFlows.trigger': pigmentSchemaEntry('dataFlows.trigger'),
	'exports.downloadList': pigmentSchemaEntry('exports.downloadList'),
	'exports.downloadMetric': pigmentSchemaEntry('exports.downloadMetric'),
	'exports.downloadTable': pigmentSchemaEntry('exports.downloadTable'),
	'exports.downloadView': pigmentSchemaEntry('exports.downloadView'),
	'files.download': pigmentSchemaEntry('files.download'),
	'files.list': pigmentSchemaEntry('files.list'),
	'files.upload': pigmentSchemaEntry('files.upload'),
	'imports.getStatus': pigmentSchemaEntry('imports.getStatus'),
	'imports.trigger': pigmentSchemaEntry('imports.trigger'),
	'imports.triggerLooker': pigmentSchemaEntry('imports.triggerLooker'),
	'imports.uploadCsv': pigmentSchemaEntry('imports.uploadCsv'),
	'metadata.listApplications': pigmentSchemaEntry('metadata.listApplications'),
	'metadata.listBlocks': pigmentSchemaEntry('metadata.listBlocks'),
	'metadata.listImportConfigurations': pigmentSchemaEntry(
		'metadata.listImportConfigurations',
	),
	'metadata.listSnapshots': pigmentSchemaEntry('metadata.listSnapshots'),
	'metadata.listViews': pigmentSchemaEntry('metadata.listViews'),
} satisfies RequiredPluginEndpointSchemas<typeof pigmentEndpointsNested>;

export const pigmentEndpointMeta = {
	'dataFlows.getStatus': {
		riskLevel: 'read',
		description: 'Check the state of a Data Flow execution by execution ID.',
	},
	'dataFlows.list': {
		riskLevel: 'read',
		description:
			'List Data Flows in an Application using a Data Flows API key.',
	},
	'dataFlows.trigger': {
		riskLevel: 'destructive',
		description:
			'Run a configured Data Flow and return its execution ID for polling.',
	},
	'exports.downloadList': {
		riskLevel: 'read',
		description:
			'Download a List Block in CSV format with the supplied export options.',
	},
	'exports.downloadMetric': {
		riskLevel: 'read',
		description:
			'Download a Metric Block in CSV format with the supplied export options.',
	},
	'exports.downloadTable': {
		riskLevel: 'read',
		description:
			'Download a Table Block in CSV format with the supplied export options.',
	},
	'exports.downloadView': {
		riskLevel: 'read',
		description:
			'Download the CSV for a saved View with an optional field delimiter.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Download the original content of a file in the selected Application.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'List files in an Application and use the returned cursor to continue.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload a file to an Application and return the newly created file metadata.',
	},
	'imports.getStatus': {
		riskLevel: 'read',
		description:
			'Check an import execution and optionally request the detailed import report.',
	},
	'imports.trigger': {
		riskLevel: 'destructive',
		description:
			'Start a saved integration or Pigment Metric or List import and return the import ID.',
	},
	'imports.triggerLooker': {
		riskLevel: 'destructive',
		description:
			'Run an existing Looker import configuration and return the import ID.',
	},
	'imports.uploadCsv': {
		riskLevel: 'destructive',
		description:
			'Send raw CSV bytes to a saved upload configuration and return the import ID.',
	},
	'metadata.listApplications': {
		riskLevel: 'read',
		description:
			'List Applications visible to the owner of the Modeling Metadata API key.',
	},
	'metadata.listBlocks': {
		riskLevel: 'read',
		description:
			'List Blocks available in the specified Application of the workspace.',
	},
	'metadata.listImportConfigurations': {
		riskLevel: 'read',
		description:
			'Find saved import configurations attached to a Block by its Application and Block IDs.',
	},
	'metadata.listSnapshots': {
		riskLevel: 'read',
		description:
			'List Application snapshots visible to the owner of the Modeling Metadata API key.',
	},
	'metadata.listViews': {
		riskLevel: 'read',
		description: 'List saved Views in the specified Block of an Application.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pigmentEndpointsNested>;
