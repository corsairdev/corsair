// Generated with endpoints/operation-types.ts from Docupilot's OpenAPI spec:
// one entry per operation in docupilot-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { docupilotSchemaEntry } from './openapi-schema';
import { createDocupilotOperation as op } from './operations';

export const docupilotEndpointsNested = {
	batches: {
		cancel: op('batches.cancel'),
		get: op('batches.get'),
		getDraft: op('batches.getDraft'),
		getMapping: op('batches.getMapping'),
		list: op('batches.list'),
	},
	contentBlocks: {
		copy: op('contentBlocks.copy'),
		create: op('contentBlocks.create'),
		delete: op('contentBlocks.delete'),
		download: op('contentBlocks.download'),
		get: op('contentBlocks.get'),
		getByKey: op('contentBlocks.getByKey'),
		getSchema: op('contentBlocks.getSchema'),
		getTestData: op('contentBlocks.getTestData'),
		list: op('contentBlocks.list'),
		listTemplates: op('contentBlocks.listTemplates'),
		preview: op('contentBlocks.preview'),
		setEditorVersion: op('contentBlocks.setEditorVersion'),
		test: op('contentBlocks.test'),
		update: op('contentBlocks.update'),
		updateContent: op('contentBlocks.updateContent'),
	},
	deliveries: {
		addAttachments: op('deliveries.addAttachments'),
		create: op('deliveries.create'),
		delete: op('deliveries.delete'),
		deleteAttachment: op('deliveries.deleteAttachment'),
		downloadAttachment: op('deliveries.downloadAttachment'),
		get: op('deliveries.get'),
		list: op('deliveries.list'),
		update: op('deliveries.update'),
		upgradeDocusign: op('deliveries.upgradeDocusign'),
	},
	documents: {
		generate: op('documents.generate'),
		getTestData: op('documents.getTestData'),
		suggestTestData: op('documents.suggestTestData'),
		test: op('documents.test'),
	},
	domains: {
		get: op('domains.get'),
		verify: op('domains.verify'),
	},
	envelopeDocuments: {
		add: op('envelopeDocuments.add'),
		delete: op('envelopeDocuments.delete'),
		download: op('envelopeDocuments.download'),
		downloadAttachment: op('envelopeDocuments.downloadAttachment'),
		preview: op('envelopeDocuments.preview'),
		update: op('envelopeDocuments.update'),
	},
	envelopeRecipients: {
		create: op('envelopeRecipients.create'),
		delete: op('envelopeRecipients.delete'),
		downloadAttachments: op('envelopeRecipients.downloadAttachments'),
		list: op('envelopeRecipients.list'),
		update: op('envelopeRecipients.update'),
	},
	envelopes: {
		cancel: op('envelopes.cancel'),
		countByStatus: op('envelopes.countByStatus'),
		create: op('envelopes.create'),
		delete: op('envelopes.delete'),
		export: op('envelopes.export'),
		get: op('envelopes.get'),
		getHistory: op('envelopes.getHistory'),
		getResponses: op('envelopes.getResponses'),
		getSigningLink: op('envelopes.getSigningLink'),
		list: op('envelopes.list'),
		listTrash: op('envelopes.listTrash'),
		restore: op('envelopes.restore'),
		send: op('envelopes.send'),
		sendCopy: op('envelopes.sendCopy'),
		sendReminder: op('envelopes.sendReminder'),
		trash: op('envelopes.trash'),
		update: op('envelopes.update'),
	},
	extensions: {
		get: op('extensions.get'),
		run: op('extensions.run'),
	},
	files: {
		append: op('files.append'),
		convert: op('files.convert'),
		transformPdf: op('files.transformPdf'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		list: op('folders.list'),
		update: op('folders.update'),
	},
	history: {
		export: op('history.export'),
		list: op('history.list'),
		listExports: op('history.listExports'),
		listMerges: op('history.listMerges'),
		retryDelivery: op('history.retryDelivery'),
	},
	mergeLinks: {
		create: op('mergeLinks.create'),
		delete: op('mergeLinks.delete'),
		list: op('mergeLinks.list'),
	},
	organization: {
		get: op('organization.get'),
	},
	team: {
		list: op('team.list'),
	},
	templateVersions: {
		copy: op('templateVersions.copy'),
		download: op('templateVersions.download'),
		get: op('templateVersions.get'),
		list: op('templateVersions.list'),
		listMinor: op('templateVersions.listMinor'),
		publish: op('templateVersions.publish'),
		rename: op('templateVersions.rename'),
		restore: op('templateVersions.restore'),
		toggleStarred: op('templateVersions.toggleStarred'),
	},
	templates: {
		copy: op('templates.copy'),
		create: op('templates.create'),
		delete: op('templates.delete'),
		download: op('templates.download'),
		get: op('templates.get'),
		getSchema: op('templates.getSchema'),
		list: op('templates.list'),
		listAll: op('templates.listAll'),
		listTrash: op('templates.listTrash'),
		migrateNativeSyntax: op('templates.migrateNativeSyntax'),
		moveMany: op('templates.moveMany'),
		preview: op('templates.preview'),
		publish: op('templates.publish'),
		restore: op('templates.restore'),
		setEditorVersion: op('templates.setEditorVersion'),
		trash: op('templates.trash'),
		update: op('templates.update'),
		updateContent: op('templates.updateContent'),
	},
	users: {
		getMe: op('users.getMe'),
	},
	workflows: {
		run: op('workflows.run'),
	},
	workspaces: {
		list: op('workspaces.list'),
	},
} as const;

export const docupilotEndpointSchemas = {
	'batches.cancel': docupilotSchemaEntry('batches.cancel'),
	'batches.get': docupilotSchemaEntry('batches.get'),
	'batches.getDraft': docupilotSchemaEntry('batches.getDraft'),
	'batches.getMapping': docupilotSchemaEntry('batches.getMapping'),
	'batches.list': docupilotSchemaEntry('batches.list'),
	'contentBlocks.copy': docupilotSchemaEntry('contentBlocks.copy'),
	'contentBlocks.create': docupilotSchemaEntry('contentBlocks.create'),
	'contentBlocks.delete': docupilotSchemaEntry('contentBlocks.delete'),
	'contentBlocks.download': docupilotSchemaEntry('contentBlocks.download'),
	'contentBlocks.get': docupilotSchemaEntry('contentBlocks.get'),
	'contentBlocks.getByKey': docupilotSchemaEntry('contentBlocks.getByKey'),
	'contentBlocks.getSchema': docupilotSchemaEntry('contentBlocks.getSchema'),
	'contentBlocks.getTestData': docupilotSchemaEntry(
		'contentBlocks.getTestData',
	),
	'contentBlocks.list': docupilotSchemaEntry('contentBlocks.list'),
	'contentBlocks.listTemplates': docupilotSchemaEntry(
		'contentBlocks.listTemplates',
	),
	'contentBlocks.preview': docupilotSchemaEntry('contentBlocks.preview'),
	'contentBlocks.setEditorVersion': docupilotSchemaEntry(
		'contentBlocks.setEditorVersion',
	),
	'contentBlocks.test': docupilotSchemaEntry('contentBlocks.test'),
	'contentBlocks.update': docupilotSchemaEntry('contentBlocks.update'),
	'contentBlocks.updateContent': docupilotSchemaEntry(
		'contentBlocks.updateContent',
	),
	'deliveries.addAttachments': docupilotSchemaEntry(
		'deliveries.addAttachments',
	),
	'deliveries.create': docupilotSchemaEntry('deliveries.create'),
	'deliveries.delete': docupilotSchemaEntry('deliveries.delete'),
	'deliveries.deleteAttachment': docupilotSchemaEntry(
		'deliveries.deleteAttachment',
	),
	'deliveries.downloadAttachment': docupilotSchemaEntry(
		'deliveries.downloadAttachment',
	),
	'deliveries.get': docupilotSchemaEntry('deliveries.get'),
	'deliveries.list': docupilotSchemaEntry('deliveries.list'),
	'deliveries.update': docupilotSchemaEntry('deliveries.update'),
	'deliveries.upgradeDocusign': docupilotSchemaEntry(
		'deliveries.upgradeDocusign',
	),
	'documents.generate': docupilotSchemaEntry('documents.generate'),
	'documents.getTestData': docupilotSchemaEntry('documents.getTestData'),
	'documents.suggestTestData': docupilotSchemaEntry(
		'documents.suggestTestData',
	),
	'documents.test': docupilotSchemaEntry('documents.test'),
	'domains.get': docupilotSchemaEntry('domains.get'),
	'domains.verify': docupilotSchemaEntry('domains.verify'),
	'envelopeDocuments.add': docupilotSchemaEntry('envelopeDocuments.add'),
	'envelopeDocuments.delete': docupilotSchemaEntry('envelopeDocuments.delete'),
	'envelopeDocuments.download': docupilotSchemaEntry(
		'envelopeDocuments.download',
	),
	'envelopeDocuments.downloadAttachment': docupilotSchemaEntry(
		'envelopeDocuments.downloadAttachment',
	),
	'envelopeDocuments.preview': docupilotSchemaEntry(
		'envelopeDocuments.preview',
	),
	'envelopeDocuments.update': docupilotSchemaEntry('envelopeDocuments.update'),
	'envelopeRecipients.create': docupilotSchemaEntry(
		'envelopeRecipients.create',
	),
	'envelopeRecipients.delete': docupilotSchemaEntry(
		'envelopeRecipients.delete',
	),
	'envelopeRecipients.downloadAttachments': docupilotSchemaEntry(
		'envelopeRecipients.downloadAttachments',
	),
	'envelopeRecipients.list': docupilotSchemaEntry('envelopeRecipients.list'),
	'envelopeRecipients.update': docupilotSchemaEntry(
		'envelopeRecipients.update',
	),
	'envelopes.cancel': docupilotSchemaEntry('envelopes.cancel'),
	'envelopes.countByStatus': docupilotSchemaEntry('envelopes.countByStatus'),
	'envelopes.create': docupilotSchemaEntry('envelopes.create'),
	'envelopes.delete': docupilotSchemaEntry('envelopes.delete'),
	'envelopes.export': docupilotSchemaEntry('envelopes.export'),
	'envelopes.get': docupilotSchemaEntry('envelopes.get'),
	'envelopes.getHistory': docupilotSchemaEntry('envelopes.getHistory'),
	'envelopes.getResponses': docupilotSchemaEntry('envelopes.getResponses'),
	'envelopes.getSigningLink': docupilotSchemaEntry('envelopes.getSigningLink'),
	'envelopes.list': docupilotSchemaEntry('envelopes.list'),
	'envelopes.listTrash': docupilotSchemaEntry('envelopes.listTrash'),
	'envelopes.restore': docupilotSchemaEntry('envelopes.restore'),
	'envelopes.send': docupilotSchemaEntry('envelopes.send'),
	'envelopes.sendCopy': docupilotSchemaEntry('envelopes.sendCopy'),
	'envelopes.sendReminder': docupilotSchemaEntry('envelopes.sendReminder'),
	'envelopes.trash': docupilotSchemaEntry('envelopes.trash'),
	'envelopes.update': docupilotSchemaEntry('envelopes.update'),
	'extensions.get': docupilotSchemaEntry('extensions.get'),
	'extensions.run': docupilotSchemaEntry('extensions.run'),
	'files.append': docupilotSchemaEntry('files.append'),
	'files.convert': docupilotSchemaEntry('files.convert'),
	'files.transformPdf': docupilotSchemaEntry('files.transformPdf'),
	'folders.create': docupilotSchemaEntry('folders.create'),
	'folders.delete': docupilotSchemaEntry('folders.delete'),
	'folders.list': docupilotSchemaEntry('folders.list'),
	'folders.update': docupilotSchemaEntry('folders.update'),
	'history.export': docupilotSchemaEntry('history.export'),
	'history.list': docupilotSchemaEntry('history.list'),
	'history.listExports': docupilotSchemaEntry('history.listExports'),
	'history.listMerges': docupilotSchemaEntry('history.listMerges'),
	'history.retryDelivery': docupilotSchemaEntry('history.retryDelivery'),
	'mergeLinks.create': docupilotSchemaEntry('mergeLinks.create'),
	'mergeLinks.delete': docupilotSchemaEntry('mergeLinks.delete'),
	'mergeLinks.list': docupilotSchemaEntry('mergeLinks.list'),
	'organization.get': docupilotSchemaEntry('organization.get'),
	'team.list': docupilotSchemaEntry('team.list'),
	'templateVersions.copy': docupilotSchemaEntry('templateVersions.copy'),
	'templateVersions.download': docupilotSchemaEntry(
		'templateVersions.download',
	),
	'templateVersions.get': docupilotSchemaEntry('templateVersions.get'),
	'templateVersions.list': docupilotSchemaEntry('templateVersions.list'),
	'templateVersions.listMinor': docupilotSchemaEntry(
		'templateVersions.listMinor',
	),
	'templateVersions.publish': docupilotSchemaEntry('templateVersions.publish'),
	'templateVersions.rename': docupilotSchemaEntry('templateVersions.rename'),
	'templateVersions.restore': docupilotSchemaEntry('templateVersions.restore'),
	'templateVersions.toggleStarred': docupilotSchemaEntry(
		'templateVersions.toggleStarred',
	),
	'templates.copy': docupilotSchemaEntry('templates.copy'),
	'templates.create': docupilotSchemaEntry('templates.create'),
	'templates.delete': docupilotSchemaEntry('templates.delete'),
	'templates.download': docupilotSchemaEntry('templates.download'),
	'templates.get': docupilotSchemaEntry('templates.get'),
	'templates.getSchema': docupilotSchemaEntry('templates.getSchema'),
	'templates.list': docupilotSchemaEntry('templates.list'),
	'templates.listAll': docupilotSchemaEntry('templates.listAll'),
	'templates.listTrash': docupilotSchemaEntry('templates.listTrash'),
	'templates.migrateNativeSyntax': docupilotSchemaEntry(
		'templates.migrateNativeSyntax',
	),
	'templates.moveMany': docupilotSchemaEntry('templates.moveMany'),
	'templates.preview': docupilotSchemaEntry('templates.preview'),
	'templates.publish': docupilotSchemaEntry('templates.publish'),
	'templates.restore': docupilotSchemaEntry('templates.restore'),
	'templates.setEditorVersion': docupilotSchemaEntry(
		'templates.setEditorVersion',
	),
	'templates.trash': docupilotSchemaEntry('templates.trash'),
	'templates.update': docupilotSchemaEntry('templates.update'),
	'templates.updateContent': docupilotSchemaEntry('templates.updateContent'),
	'users.getMe': docupilotSchemaEntry('users.getMe'),
	'workflows.run': docupilotSchemaEntry('workflows.run'),
	'workspaces.list': docupilotSchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof docupilotEndpointsNested>;

export const docupilotEndpointMeta = {
	'batches.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a bulk generation task in the connected Docupilot workspace.',
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Get bulk generation task in the connected Docupilot workspace.',
	},
	'batches.getDraft': {
		riskLevel: 'read',
		description:
			'Get a task saved as draft in the connected Docupilot workspace.',
	},
	'batches.getMapping': {
		riskLevel: 'read',
		description:
			'Get Mapping Data based on Delimiter in the connected Docupilot workspace.',
	},
	'batches.list': {
		riskLevel: 'read',
		description:
			'List bulk generation tasks in the connected Docupilot workspace.',
	},
	'contentBlocks.copy': {
		riskLevel: 'destructive',
		description: 'Copy content block in the connected Docupilot workspace.',
	},
	'contentBlocks.create': {
		riskLevel: 'destructive',
		description: 'Create content_block in the connected Docupilot workspace.',
	},
	'contentBlocks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a content block in the connected Docupilot workspace.',
	},
	'contentBlocks.download': {
		riskLevel: 'destructive',
		description:
			'Download content block file in the connected Docupilot workspace.',
	},
	'contentBlocks.get': {
		riskLevel: 'read',
		description: 'Get one content_block in the connected Docupilot workspace.',
	},
	'contentBlocks.getByKey': {
		riskLevel: 'read',
		description:
			'Get content block detail by API name (key) in the connected Docupilot workspace.',
	},
	'contentBlocks.getSchema': {
		riskLevel: 'read',
		description:
			'Get content block schema in the connected Docupilot workspace.',
	},
	'contentBlocks.getTestData': {
		riskLevel: 'read',
		description:
			'Get test data used for testing content block in the connected Docupilot workspace.',
	},
	'contentBlocks.list': {
		riskLevel: 'read',
		description:
			'Get list of content blocks in the connected Docupilot workspace.',
	},
	'contentBlocks.listTemplates': {
		riskLevel: 'read',
		description:
			'List content block templates in the connected Docupilot workspace.',
	},
	'contentBlocks.preview': {
		riskLevel: 'destructive',
		description:
			'Preview content block file in the connected Docupilot workspace.',
	},
	'contentBlocks.setEditorVersion': {
		riskLevel: 'write',
		description:
			'Update the content block editor version between v1 and v2 in the connected Docupilot workspace.',
	},
	'contentBlocks.test': {
		riskLevel: 'destructive',
		description: 'Test a content block in the connected Docupilot workspace.',
	},
	'contentBlocks.update': {
		riskLevel: 'destructive',
		description: 'Update content_block in the connected Docupilot workspace.',
	},
	'contentBlocks.updateContent': {
		riskLevel: 'destructive',
		description:
			'Update content block data in the connected Docupilot workspace.',
	},
	'deliveries.addAttachments': {
		riskLevel: 'destructive',
		description:
			'upload email delivery attachments in the connected Docupilot workspace.',
	},
	'deliveries.create': {
		riskLevel: 'destructive',
		description: 'Create delivery in the connected Docupilot workspace.',
	},
	'deliveries.delete': {
		riskLevel: 'destructive',
		description: 'Delete delivery in the connected Docupilot workspace.',
	},
	'deliveries.deleteAttachment': {
		riskLevel: 'destructive',
		description:
			'delete email delivery attachment in the connected Docupilot workspace.',
	},
	'deliveries.downloadAttachment': {
		riskLevel: 'destructive',
		description:
			'download delivery attachment in the connected Docupilot workspace.',
	},
	'deliveries.get': {
		riskLevel: 'read',
		description: 'Get delivery in the connected Docupilot workspace.',
	},
	'deliveries.list': {
		riskLevel: 'read',
		description:
			'Get deliveries configured under this template in the connected Docupilot workspace.',
	},
	'deliveries.update': {
		riskLevel: 'destructive',
		description: 'Update delivery in the connected Docupilot workspace.',
	},
	'deliveries.upgradeDocusign': {
		riskLevel: 'destructive',
		description:
			'Upgrade docusign delivery api version in the connected Docupilot workspace.',
	},
	'documents.generate': {
		riskLevel: 'destructive',
		description:
			'Generate document from template in the connected Docupilot workspace.',
	},
	'documents.getTestData': {
		riskLevel: 'read',
		description:
			'Get test data used for testing template in the connected Docupilot workspace.',
	},
	'documents.suggestTestData': {
		riskLevel: 'read',
		description:
			'Generates a test data used for testing template in the connected Docupilot workspace.',
	},
	'documents.test': {
		riskLevel: 'destructive',
		description:
			'Test document generation in the connected Docupilot workspace.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Get one domain in the connected Docupilot workspace.',
	},
	'domains.verify': {
		riskLevel: 'destructive',
		description: 'verify domain in the connected Docupilot workspace.',
	},
	'envelopeDocuments.add': {
		riskLevel: 'destructive',
		description:
			'Add documents to an envelope in the connected Docupilot workspace.',
	},
	'envelopeDocuments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an envelope document in the connected Docupilot workspace.',
	},
	'envelopeDocuments.download': {
		riskLevel: 'destructive',
		description: 'Download envelope file in the connected Docupilot workspace.',
	},
	'envelopeDocuments.downloadAttachment': {
		riskLevel: 'destructive',
		description:
			'Download an individual attachment in the connected Docupilot workspace.',
	},
	'envelopeDocuments.preview': {
		riskLevel: 'destructive',
		description: 'Preview Envelope in the connected Docupilot workspace.',
	},
	'envelopeDocuments.update': {
		riskLevel: 'destructive',
		description:
			'Update envelope document in the connected Docupilot workspace.',
	},
	'envelopeRecipients.create': {
		riskLevel: 'destructive',
		description:
			'Create a new envelope recipient in the connected Docupilot workspace.',
	},
	'envelopeRecipients.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an envelope recipient in the connected Docupilot workspace.',
	},
	'envelopeRecipients.downloadAttachments': {
		riskLevel: 'destructive',
		description:
			'Download all attachments of an envelope recipient as a zip file in the connected Docupilot workspace.',
	},
	'envelopeRecipients.list': {
		riskLevel: 'read',
		description:
			'Get list of envelope recipients in the connected Docupilot workspace.',
	},
	'envelopeRecipients.update': {
		riskLevel: 'destructive',
		description:
			'Partial update of envelope recipient in the connected Docupilot workspace.',
	},
	'envelopes.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an Envelope in the connected Docupilot workspace.',
	},
	'envelopes.countByStatus': {
		riskLevel: 'read',
		description:
			'Get envelope count grouped by status in the connected Docupilot workspace.',
	},
	'envelopes.create': {
		riskLevel: 'destructive',
		description: 'Create a new envelope in the connected Docupilot workspace.',
	},
	'envelopes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a envelope permanently from trash in the connected Docupilot workspace.',
	},
	'envelopes.export': {
		riskLevel: 'destructive',
		description:
			'Export envelope documents in the connected Docupilot workspace.',
	},
	'envelopes.get': {
		riskLevel: 'read',
		description: 'details of an envelope in the connected Docupilot workspace.',
	},
	'envelopes.getHistory': {
		riskLevel: 'read',
		description: 'envelope history in the connected Docupilot workspace.',
	},
	'envelopes.getResponses': {
		riskLevel: 'destructive',
		description:
			'Get consolidated field responses for an envelope in the connected Docupilot workspace.',
	},
	'envelopes.getSigningLink': {
		riskLevel: 'destructive',
		description:
			'Get signing link for the envelope (sender self-sign) in the connected Docupilot workspace.',
	},
	'envelopes.list': {
		riskLevel: 'read',
		description: 'Get list of envelopes in the connected Docupilot workspace.',
	},
	'envelopes.listTrash': {
		riskLevel: 'read',
		description:
			'List all envelopes in trash in the connected Docupilot workspace.',
	},
	'envelopes.restore': {
		riskLevel: 'destructive',
		description:
			'Restore a envelope from trash in the connected Docupilot workspace.',
	},
	'envelopes.send': {
		riskLevel: 'destructive',
		description: 'Send an Envelope in the connected Docupilot workspace.',
	},
	'envelopes.sendCopy': {
		riskLevel: 'destructive',
		description: 'send copy via email in the connected Docupilot workspace.',
	},
	'envelopes.sendReminder': {
		riskLevel: 'destructive',
		description:
			'Send a reminder for Envelope Signers in the connected Docupilot workspace.',
	},
	'envelopes.trash': {
		riskLevel: 'destructive',
		description: 'Move envelope to trash in the connected Docupilot workspace.',
	},
	'envelopes.update': {
		riskLevel: 'destructive',
		description: 'Update envelope config in the connected Docupilot workspace.',
	},
	'extensions.get': {
		riskLevel: 'read',
		description:
			'Get extension config by unique id in the connected Docupilot workspace.',
	},
	'extensions.run': {
		riskLevel: 'destructive',
		description:
			'Execute extension by unique id in the connected Docupilot workspace.',
	},
	'files.append': {
		riskLevel: 'destructive',
		description:
			'Append supported files into a single PDF and return the configured output. Processing may consume workspace document credits.',
	},
	'files.convert': {
		riskLevel: 'destructive',
		description:
			'Convert source files to the selected format using the workspace document service. Processing may consume workspace document credits.',
	},
	'files.transformPdf': {
		riskLevel: 'destructive',
		description:
			'Create an output PDF using the supplied page transformations. Processing may consume workspace document credits.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder in the connected Docupilot workspace.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'This operation moves all templates under this folder to home directory.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Get list of folders in the connected Docupilot workspace.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Updates a folder in the connected Docupilot workspace.',
	},
	'history.export': {
		riskLevel: 'destructive',
		description:
			'Create export history task in the connected Docupilot workspace.',
	},
	'history.list': {
		riskLevel: 'read',
		description:
			'Get created documents history in the connected Docupilot workspace.',
	},
	'history.listExports': {
		riskLevel: 'read',
		description:
			'Get created export history in the connected Docupilot workspace.',
	},
	'history.listMerges': {
		riskLevel: 'read',
		description:
			'Get created documents merge history in the connected Docupilot workspace.',
	},
	'history.retryDelivery': {
		riskLevel: 'destructive',
		description:
			'retry failed documents delivery in the connected Docupilot workspace.',
	},
	'mergeLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create a link that anyone who knows the path can use to generate documents.',
	},
	'mergeLinks.delete': {
		riskLevel: 'destructive',
		description:
			'delete a Docupilot mergeLinks resource in the connected Docupilot workspace.',
	},
	'mergeLinks.list': {
		riskLevel: 'destructive',
		description: 'URL to create document will be {host}/{path}.',
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'get current organization details in the connected Docupilot workspace.',
	},
	'team.list': {
		riskLevel: 'read',
		description: 'List all team members in the connected Docupilot workspace.',
	},
	'templateVersions.copy': {
		riskLevel: 'destructive',
		description:
			'Copy template from version including preferences, deliveries in the connected Docupilot workspace.',
	},
	'templateVersions.download': {
		riskLevel: 'destructive',
		description:
			'Download template version file in the connected Docupilot workspace.',
	},
	'templateVersions.get': {
		riskLevel: 'read',
		description:
			'Get one template version in the connected Docupilot workspace.',
	},
	'templateVersions.list': {
		riskLevel: 'read',
		description:
			'Get list of template versions in the connected Docupilot workspace.',
	},
	'templateVersions.listMinor': {
		riskLevel: 'read',
		description:
			'Get template minor versions in the connected Docupilot workspace.',
	},
	'templateVersions.publish': {
		riskLevel: 'destructive',
		description:
			'Set a template version to live version in the connected Docupilot workspace.',
	},
	'templateVersions.rename': {
		riskLevel: 'write',
		description:
			'Update template version name in the connected Docupilot workspace.',
	},
	'templateVersions.restore': {
		riskLevel: 'destructive',
		description:
			'Restore template version in the connected Docupilot workspace.',
	},
	'templateVersions.toggleStarred': {
		riskLevel: 'write',
		description:
			'Toggle template version starred in the connected Docupilot workspace.',
	},
	'templates.copy': {
		riskLevel: 'destructive',
		description:
			'Copy template including preferences, deliveries in the connected Docupilot workspace.',
	},
	'templates.create': {
		riskLevel: 'destructive',
		description: 'Create template in the connected Docupilot workspace.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a template permanently from trash in the connected Docupilot workspace.',
	},
	'templates.download': {
		riskLevel: 'destructive',
		description: 'Download template file in the connected Docupilot workspace.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Get one template in the connected Docupilot workspace.',
	},
	'templates.getSchema': {
		riskLevel: 'read',
		description: 'Get template schema in the connected Docupilot workspace.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Get list of templates in the connected Docupilot workspace.',
	},
	'templates.listAll': {
		riskLevel: 'read',
		description:
			'Will return all templates without pagination, excluding templates in trashed.',
	},
	'templates.listTrash': {
		riskLevel: 'read',
		description:
			'List all templates in trash in the connected Docupilot workspace.',
	},
	'templates.migrateNativeSyntax': {
		riskLevel: 'destructive',
		description:
			'Migrate DocuSign template to native signature delivery in the connected Docupilot workspace.',
	},
	'templates.moveMany': {
		riskLevel: 'destructive',
		description: 'Move templates to another folder.',
	},
	'templates.preview': {
		riskLevel: 'destructive',
		description: 'Preview template in the connected Docupilot workspace.',
	},
	'templates.publish': {
		riskLevel: 'destructive',
		description:
			'Publish latest template version in the connected Docupilot workspace.',
	},
	'templates.restore': {
		riskLevel: 'destructive',
		description:
			'Restore a template from trash in the connected Docupilot workspace.',
	},
	'templates.setEditorVersion': {
		riskLevel: 'write',
		description:
			'Update the template editor version between v1 and v2 in the connected Docupilot workspace.',
	},
	'templates.trash': {
		riskLevel: 'destructive',
		description: 'Move template to trash in the connected Docupilot workspace.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description: 'Update template in the connected Docupilot workspace.',
	},
	'templates.updateContent': {
		riskLevel: 'destructive',
		description:
			'Update template content in the connected Docupilot workspace.',
	},
	'users.getMe': {
		riskLevel: 'read',
		description: 'Return profile details for the authenticated Docupilot user.',
	},
	'workflows.run': {
		riskLevel: 'destructive',
		description:
			'Queue a published workflow with its JSON input fields and return its run ID.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List workspaces available to the authenticated user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof docupilotEndpointsNested
>;
