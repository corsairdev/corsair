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
	wordAddIn: {
		editTemplate: op('wordAddIn.editTemplate'),
		listPromptSuggestions: op('wordAddIn.listPromptSuggestions'),
	},
	batches: {
		cancel: op('batches.cancel'),
		get: op('batches.get'),
		getDraft: op('batches.getDraft'),
		getMapping: op('batches.getMapping'),
		list: op('batches.list'),
		trigger: op('batches.trigger'),
		updateDraft: op('batches.updateDraft'),
		upload: op('batches.upload'),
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
	'batches.updateDraft': docupilotSchemaEntry('batches.updateDraft'),
	'batches.trigger': docupilotSchemaEntry('batches.trigger'),
	'batches.upload': docupilotSchemaEntry('batches.upload'),
	'wordAddIn.editTemplate': docupilotSchemaEntry('wordAddIn.editTemplate'),
	'wordAddIn.listPromptSuggestions': docupilotSchemaEntry(
		'wordAddIn.listPromptSuggestions',
	),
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
	'batches.updateDraft': {
		riskLevel: 'write',
		description:
			'Update the delimiter and field mapping for an existing draft batch.',
	},
	'batches.trigger': {
		riskLevel: 'destructive',
		description:
			'Queue a prepared batch. Docupilot charges one document per row. Corsair checks the draft before submission and limits this operation to 100 rows.',
	},
	'batches.upload': {
		riskLevel: 'write',
		description:
			'Upload a CSV as a draft batch. The response returns row_count and the suggested field mapping for reviewing the batch before generation.',
	},
	'wordAddIn.editTemplate': {
		riskLevel: 'destructive',
		description:
			'Send selected Word content and editing instructions to Docupilot AI and return the proposed edit. The provider does not publish a per-request AI cost for this route.',
	},
	'wordAddIn.listPromptSuggestions': {
		riskLevel: 'destructive',
		description:
			'Generate prompt suggestions from a Word document title, headings and optional first page. The provider does not publish a per-request AI cost for this route.',
	},
	'batches.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a bulk generation task.',
	},
	'batches.get': {
		riskLevel: 'read',
		description: 'Get bulk generation task.',
	},
	'batches.getDraft': {
		riskLevel: 'read',
		description: 'Get a task saved as draft.',
	},
	'batches.getMapping': {
		riskLevel: 'read',
		description: 'Get the column mapping for a delimited bulk upload.',
	},
	'batches.list': {
		riskLevel: 'read',
		description: 'List bulk generation tasks.',
	},
	'contentBlocks.copy': {
		riskLevel: 'write',
		description: 'Create a copy of an existing reusable content block.',
	},
	'contentBlocks.create': {
		riskLevel: 'write',
		description: 'Create a reusable content block in a template library.',
	},
	'contentBlocks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a content block.',
	},
	'contentBlocks.download': {
		riskLevel: 'read',
		description: 'Download content block file.',
	},
	'contentBlocks.get': {
		riskLevel: 'read',
		description: 'Retrieve a reusable content block.',
	},
	'contentBlocks.getByKey': {
		riskLevel: 'read',
		description: 'Get content block detail by API name (key).',
	},
	'contentBlocks.getSchema': {
		riskLevel: 'read',
		description: 'Get content block schema.',
	},
	'contentBlocks.getTestData': {
		riskLevel: 'read',
		description: 'Get test data used for testing content block.',
	},
	'contentBlocks.list': {
		riskLevel: 'read',
		description: 'Get list of content blocks.',
	},
	'contentBlocks.listTemplates': {
		riskLevel: 'read',
		description: 'List content block templates.',
	},
	'contentBlocks.preview': {
		riskLevel: 'read',
		description: 'Preview content block file.',
	},
	'contentBlocks.setEditorVersion': {
		riskLevel: 'write',
		description: 'Update the content block editor version between v1 and v2.',
	},
	'contentBlocks.test': {
		riskLevel: 'destructive',
		description: 'Test a content block.',
	},
	'contentBlocks.update': {
		riskLevel: 'write',
		description: 'Update content_block.',
	},
	'contentBlocks.updateContent': {
		riskLevel: 'destructive',
		description: 'Update content block data.',
	},
	'deliveries.addAttachments': {
		riskLevel: 'destructive',
		description: 'upload email delivery attachments.',
	},
	'deliveries.create': {
		riskLevel: 'destructive',
		description:
			'Add a configured delivery to a document template. Email deliveries require an account ID and an array of recipient addresses.',
	},
	'deliveries.delete': {
		riskLevel: 'destructive',
		description: 'Remove a delivery from its document template.',
	},
	'deliveries.deleteAttachment': {
		riskLevel: 'destructive',
		description: 'delete email delivery attachment.',
	},
	'deliveries.downloadAttachment': {
		riskLevel: 'read',
		description: 'download delivery attachment.',
	},
	'deliveries.get': {
		riskLevel: 'read',
		description:
			'Retrieve delivery metadata for a document template. Callback credentials and webhook destinations are omitted.',
	},
	'deliveries.list': {
		riskLevel: 'read',
		description: 'Get deliveries configured under this template.',
	},
	'deliveries.update': {
		riskLevel: 'destructive',
		description:
			'Replace settings for a template delivery. Email deliveries require an account ID and an array of recipient addresses.',
	},
	'deliveries.upgradeDocusign': {
		riskLevel: 'destructive',
		description: 'Upgrade docusign delivery api version.',
	},
	'documents.generate': {
		riskLevel: 'destructive',
		description:
			'Generate document from template. Each generated or delivered document uses one document from the monthly quota.',
	},
	'documents.getTestData': {
		riskLevel: 'read',
		description: 'Get test data used for testing template.',
	},
	'documents.suggestTestData': {
		riskLevel: 'read',
		description: 'Generates a test data used for testing template.',
	},
	'documents.test': {
		riskLevel: 'destructive',
		description: 'Test document generation.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Get a configured domain and its current verification status.',
	},
	'domains.verify': {
		riskLevel: 'write',
		description: 'Verify a workspace domain using its configured DNS record.',
	},
	'envelopeDocuments.add': {
		riskLevel: 'destructive',
		description: 'Add documents to an envelope.',
	},
	'envelopeDocuments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an envelope document.',
	},
	'envelopeDocuments.download': {
		riskLevel: 'destructive',
		description: 'Download envelope file.',
	},
	'envelopeDocuments.downloadAttachment': {
		riskLevel: 'read',
		description: 'Download an individual attachment.',
	},
	'envelopeDocuments.preview': {
		riskLevel: 'read',
		description:
			'Download the preview bytes for a document in an eSignature envelope.',
	},
	'envelopeDocuments.update': {
		riskLevel: 'destructive',
		description: 'Update envelope document.',
	},
	'envelopeRecipients.create': {
		riskLevel: 'destructive',
		description: 'Create a new envelope recipient.',
	},
	'envelopeRecipients.delete': {
		riskLevel: 'destructive',
		description: 'Delete an envelope recipient.',
	},
	'envelopeRecipients.downloadAttachments': {
		riskLevel: 'read',
		description:
			'Download all attachments of an envelope recipient as a zip file.',
	},
	'envelopeRecipients.list': {
		riskLevel: 'read',
		description: 'Get list of envelope recipients.',
	},
	'envelopeRecipients.update': {
		riskLevel: 'destructive',
		description: 'Partial update of envelope recipient.',
	},
	'envelopes.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an eSignature envelope and stop the signing workflow.',
	},
	'envelopes.countByStatus': {
		riskLevel: 'read',
		description: 'Get envelope count grouped by status.',
	},
	'envelopes.create': {
		riskLevel: 'destructive',
		description: 'Create a new envelope.',
	},
	'envelopes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a envelope permanently from trash.',
	},
	'envelopes.export': {
		riskLevel: 'read',
		description: 'Export envelope documents.',
	},
	'envelopes.get': {
		riskLevel: 'read',
		description: 'details of an envelope.',
	},
	'envelopes.getHistory': {
		riskLevel: 'read',
		description:
			'List the recorded events and actions for an eSignature envelope.',
	},
	'envelopes.getResponses': {
		riskLevel: 'read',
		description: 'Get consolidated field responses for an envelope.',
	},
	'envelopes.getSigningLink': {
		riskLevel: 'destructive',
		description: 'Get signing link for the envelope (sender self-sign).',
	},
	'envelopes.list': {
		riskLevel: 'read',
		description: 'Get list of envelopes.',
	},
	'envelopes.listTrash': {
		riskLevel: 'read',
		description: 'List all envelopes in trash.',
	},
	'envelopes.restore': {
		riskLevel: 'destructive',
		description: 'Restore a envelope from trash.',
	},
	'envelopes.send': {
		riskLevel: 'destructive',
		description:
			'Send an Envelope. Sending an envelope uses one eSignature credit.',
	},
	'envelopes.sendCopy': {
		riskLevel: 'destructive',
		description: 'send copy via email.',
	},
	'envelopes.sendReminder': {
		riskLevel: 'destructive',
		description: 'Send a reminder for Envelope Signers.',
	},
	'envelopes.trash': {
		riskLevel: 'destructive',
		description: 'Move envelope to trash.',
	},
	'envelopes.update': {
		riskLevel: 'destructive',
		description: 'Update envelope config.',
	},
	'extensions.get': {
		riskLevel: 'read',
		description: 'Get extension config by unique id.',
	},
	'extensions.run': {
		riskLevel: 'destructive',
		description:
			'Execute extension by unique id. Each generated or delivered document uses one document from the monthly quota.',
	},
	'files.append': {
		riskLevel: 'destructive',
		description:
			'Append supported files into a single PDF and return the configured output. Processing may consume workspace document credits. Processing costs one merge credit. Use test=true for a watermarked result without deducting merge credits.',
	},
	'files.convert': {
		riskLevel: 'destructive',
		description:
			'Convert source files to the selected format using the workspace document service. Processing may consume workspace document credits. Processing costs one merge credit. Use test=true for a watermarked result without deducting merge credits.',
	},
	'files.transformPdf': {
		riskLevel: 'destructive',
		description:
			'Create an output PDF using the supplied page transformations. Processing may consume workspace document credits. Processing costs one merge credit. Use test=true for a watermarked result without deducting merge credits.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder to organize templates and documents.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'This operation moves all templates under this folder to home directory.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Get list of folders.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Update the settings of an existing workspace folder.',
	},
	'history.export': {
		riskLevel: 'write',
		description: 'Create export history task.',
	},
	'history.list': {
		riskLevel: 'read',
		description: 'Get created documents history.',
	},
	'history.listExports': {
		riskLevel: 'read',
		description: 'Get created export history.',
	},
	'history.listMerges': {
		riskLevel: 'read',
		description: 'Get created documents merge history.',
	},
	'history.retryDelivery': {
		riskLevel: 'destructive',
		description:
			'Retry delivery of a previously generated document. Each generated or delivered document uses one document from the monthly quota.',
	},
	'mergeLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create a link that anyone who knows the path can use to generate documents. A request to the public merge link uses one document from the monthly quota per generated file.',
	},
	'mergeLinks.delete': {
		riskLevel: 'destructive',
		description: 'delete a Docupilot mergeLinks resource.',
	},
	'mergeLinks.list': {
		riskLevel: 'destructive',
		description: 'URL to create document will be {host}/{path}.',
	},
	'organization.get': {
		riskLevel: 'read',
		description: 'get current organization details.',
	},
	'team.list': {
		riskLevel: 'read',
		description: 'List all team members.',
	},
	'templateVersions.copy': {
		riskLevel: 'destructive',
		description:
			'Copy template from version including preferences, deliveries.',
	},
	'templateVersions.download': {
		riskLevel: 'read',
		description: 'Download template version file.',
	},
	'templateVersions.get': {
		riskLevel: 'read',
		description: 'Get one template version.',
	},
	'templateVersions.list': {
		riskLevel: 'read',
		description: 'Get list of template versions.',
	},
	'templateVersions.listMinor': {
		riskLevel: 'read',
		description: 'Get template minor versions.',
	},
	'templateVersions.publish': {
		riskLevel: 'destructive',
		description: 'Set a template version to live version.',
	},
	'templateVersions.rename': {
		riskLevel: 'write',
		description: 'Update template version name.',
	},
	'templateVersions.restore': {
		riskLevel: 'destructive',
		description: 'Restore template version.',
	},
	'templateVersions.toggleStarred': {
		riskLevel: 'write',
		description: 'Toggle template version starred.',
	},
	'templates.copy': {
		riskLevel: 'write',
		description: 'Copy template including preferences, deliveries.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create a template to use for subsequent document generation.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: 'Delete a template permanently from trash.',
	},
	'templates.download': {
		riskLevel: 'read',
		description: 'Download template file.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Get the details of an existing document template.',
	},
	'templates.getSchema': {
		riskLevel: 'read',
		description: 'Get template schema.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Get list of templates.',
	},
	'templates.listAll': {
		riskLevel: 'read',
		description:
			'Will return all templates without pagination, excluding templates in trashed.',
	},
	'templates.listTrash': {
		riskLevel: 'read',
		description: 'List all templates in trash.',
	},
	'templates.migrateNativeSyntax': {
		riskLevel: 'destructive',
		description: 'Migrate DocuSign template to native signature delivery.',
	},
	'templates.moveMany': {
		riskLevel: 'write',
		description: 'Move templates to another folder.',
	},
	'templates.preview': {
		riskLevel: 'read',
		description: 'Download the rendered preview bytes for a document template.',
	},
	'templates.publish': {
		riskLevel: 'destructive',
		description: 'Publish latest template version.',
	},
	'templates.restore': {
		riskLevel: 'destructive',
		description: 'Restore a template from trash.',
	},
	'templates.setEditorVersion': {
		riskLevel: 'write',
		description: 'Update the template editor version between v1 and v2.',
	},
	'templates.trash': {
		riskLevel: 'destructive',
		description: 'Move template to trash.',
	},
	'templates.update': {
		riskLevel: 'write',
		description: 'Update the metadata and settings for an existing template.',
	},
	'templates.updateContent': {
		riskLevel: 'destructive',
		description: 'Update template content.',
	},
	'users.getMe': {
		riskLevel: 'read',
		description: 'Return profile details for the authenticated Docupilot user.',
	},
	'workflows.run': {
		riskLevel: 'destructive',
		description:
			'Queue a published workflow with its JSON input fields and return its run ID. Each generated or delivered document uses one document from the monthly quota.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List workspaces available to the authenticated user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof docupilotEndpointsNested
>;
