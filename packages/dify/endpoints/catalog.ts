// Generated with endpoints/operation-types.ts from Dify's OpenAPI spec:
// one entry per operation in dify-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { difySchemaEntry } from './openapi-schema';
import { createDifyOperation as op } from './operations';

export const difyEndpointsNested = {
	annotations: {
		create: op('annotations.create'),
		delete: op('annotations.delete'),
		getReplyJobStatus: op('annotations.getReplyJobStatus'),
		list: op('annotations.list'),
		setReply: op('annotations.setReply'),
		update: op('annotations.update'),
	},
	app: {
		getInfo: op('app.getInfo'),
		getMeta: op('app.getMeta'),
		getParameters: op('app.getParameters'),
		getWebAppSettings: op('app.getWebAppSettings'),
	},
	audio: {
		synthesize: op('audio.synthesize'),
		transcribe: op('audio.transcribe'),
	},
	chat: {
		getSuggestedQuestions: op('chat.getSuggestedQuestions'),
		send: op('chat.send'),
		stop: op('chat.stop'),
	},
	childChunks: {
		create: op('childChunks.create'),
		delete: op('childChunks.delete'),
		list: op('childChunks.list'),
		update: op('childChunks.update'),
	},
	completions: {
		create: op('completions.create'),
		stop: op('completions.stop'),
	},
	conversations: {
		delete: op('conversations.delete'),
		list: op('conversations.list'),
		listVariables: op('conversations.listVariables'),
		rename: op('conversations.rename'),
		updateVariable: op('conversations.updateVariable'),
	},
	deletionJobs: {
		get: op('deletionJobs.get'),
		getBatch: op('deletionJobs.getBatch'),
	},
	documentFiles: {
		delete: op('documentFiles.delete'),
		deleteMany: op('documentFiles.deleteMany'),
		get: op('documentFiles.get'),
		getChunk: op('documentFiles.getChunk'),
		getOutline: op('documentFiles.getOutline'),
		list: op('documentFiles.list'),
		listChunks: op('documentFiles.listChunks'),
		listRevisions: op('documentFiles.listRevisions'),
		reindex: op('documentFiles.reindex'),
		resolve: op('documentFiles.resolve'),
		updateMetadata: op('documentFiles.updateMetadata'),
	},
	documents: {
		createFromFile: op('documents.createFromFile'),
		createFromText: op('documents.createFromText'),
		delete: op('documents.delete'),
		download: op('documents.download'),
		downloadZip: op('documents.downloadZip'),
		get: op('documents.get'),
		getIndexingStatus: op('documents.getIndexingStatus'),
		list: op('documents.list'),
		update: op('documents.update'),
		updateFromText: op('documents.updateFromText'),
		updateStatus: op('documents.updateStatus'),
	},
	endUsers: {
		get: op('endUsers.get'),
	},
	feedback: {
		list: op('feedback.list'),
		submit: op('feedback.submit'),
	},
	files: {
		preview: op('files.preview'),
		upload: op('files.upload'),
	},
	humanInput: {
		getForm: op('humanInput.getForm'),
		submitForm: op('humanInput.submitForm'),
	},
	indexingTasks: {
		cancel: op('indexingTasks.cancel'),
		get: op('indexingTasks.get'),
		getBulk: op('indexingTasks.getBulk'),
		getForDocument: op('indexingTasks.getForDocument'),
		listBackground: op('indexingTasks.listBackground'),
		listForDocument: op('indexingTasks.listForDocument'),
		retry: op('indexingTasks.retry'),
	},
	knowledgeBases: {
		create: op('knowledgeBases.create'),
		delete: op('knowledgeBases.delete'),
		get: op('knowledgeBases.get'),
		list: op('knowledgeBases.list'),
		retrieve: op('knowledgeBases.retrieve'),
		update: op('knowledgeBases.update'),
	},
	logicalDocuments: {
		delete: op('logicalDocuments.delete'),
		get: op('logicalDocuments.get'),
		list: op('logicalDocuments.list'),
	},
	messages: {
		list: op('messages.list'),
	},
	metadata: {
		create: op('metadata.create'),
		delete: op('metadata.delete'),
		list: op('metadata.list'),
		listBuiltIn: op('metadata.listBuiltIn'),
		toggleBuiltIn: op('metadata.toggleBuiltIn'),
		update: op('metadata.update'),
		updateDocuments: op('metadata.updateDocuments'),
	},
	models: {
		list: op('models.list'),
	},
	pipeline: {
		listDatasourcePlugins: op('pipeline.listDatasourcePlugins'),
		run: op('pipeline.run'),
		uploadFile: op('pipeline.uploadFile'),
	},
	queryRecords: {
		get: op('queryRecords.get'),
		list: op('queryRecords.list'),
		listConflicts: op('queryRecords.listConflicts'),
		listEvidence: op('queryRecords.listEvidence'),
		listMissing: op('queryRecords.listMissing'),
	},
	researchTasks: {
		cancel: op('researchTasks.cancel'),
		create: op('researchTasks.create'),
		get: op('researchTasks.get'),
		list: op('researchTasks.list'),
		listPartials: op('researchTasks.listPartials'),
		plan: op('researchTasks.plan'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		list: op('segments.list'),
		update: op('segments.update'),
	},
	sourceRuns: {
		cancel: op('sourceRuns.cancel'),
		get: op('sourceRuns.get'),
		importSelected: op('sourceRuns.importSelected'),
		list: op('sourceRuns.list'),
		listPreviewPages: op('sourceRuns.listPreviewPages'),
		retry: op('sourceRuns.retry'),
	},
	sources: {
		create: op('sources.create'),
		delete: op('sources.delete'),
		get: op('sources.get'),
		getSyncPolicy: op('sources.getSyncPolicy'),
		importItems: op('sources.importItems'),
		importWebsite: op('sources.importWebsite'),
		list: op('sources.list'),
		listConnections: op('sources.listConnections'),
		listFiles: op('sources.listFiles'),
		listPages: op('sources.listPages'),
		previewCrawl: op('sources.previewCrawl'),
		sync: op('sources.sync'),
		testCredentials: op('sources.testCredentials'),
		update: op('sources.update'),
		updateSyncPolicy: op('sources.updateSyncPolicy'),
	},
	spaceSettings: {
		get: op('spaceSettings.get'),
		getMigration: op('spaceSettings.getMigration'),
		update: op('spaceSettings.update'),
	},
	tags: {
		bind: op('tags.bind'),
		create: op('tags.create'),
		delete: op('tags.delete'),
		list: op('tags.list'),
		listForKnowledgeBase: op('tags.listForKnowledgeBase'),
		unbind: op('tags.unbind'),
		update: op('tags.update'),
	},
	workflows: {
		getRun: op('workflows.getRun'),
		listLogs: op('workflows.listLogs'),
		run: op('workflows.run'),
		runVersion: op('workflows.runVersion'),
		stop: op('workflows.stop'),
	},
} as const;

export const difyEndpointSchemas = {
	'annotations.create': difySchemaEntry('annotations.create'),
	'annotations.delete': difySchemaEntry('annotations.delete'),
	'annotations.getReplyJobStatus': difySchemaEntry(
		'annotations.getReplyJobStatus',
	),
	'annotations.list': difySchemaEntry('annotations.list'),
	'annotations.setReply': difySchemaEntry('annotations.setReply'),
	'annotations.update': difySchemaEntry('annotations.update'),
	'app.getInfo': difySchemaEntry('app.getInfo'),
	'app.getMeta': difySchemaEntry('app.getMeta'),
	'app.getParameters': difySchemaEntry('app.getParameters'),
	'app.getWebAppSettings': difySchemaEntry('app.getWebAppSettings'),
	'audio.synthesize': difySchemaEntry('audio.synthesize'),
	'audio.transcribe': difySchemaEntry('audio.transcribe'),
	'chat.getSuggestedQuestions': difySchemaEntry('chat.getSuggestedQuestions'),
	'chat.send': difySchemaEntry('chat.send'),
	'chat.stop': difySchemaEntry('chat.stop'),
	'childChunks.create': difySchemaEntry('childChunks.create'),
	'childChunks.delete': difySchemaEntry('childChunks.delete'),
	'childChunks.list': difySchemaEntry('childChunks.list'),
	'childChunks.update': difySchemaEntry('childChunks.update'),
	'completions.create': difySchemaEntry('completions.create'),
	'completions.stop': difySchemaEntry('completions.stop'),
	'conversations.delete': difySchemaEntry('conversations.delete'),
	'conversations.list': difySchemaEntry('conversations.list'),
	'conversations.listVariables': difySchemaEntry('conversations.listVariables'),
	'conversations.rename': difySchemaEntry('conversations.rename'),
	'conversations.updateVariable': difySchemaEntry(
		'conversations.updateVariable',
	),
	'deletionJobs.get': difySchemaEntry('deletionJobs.get'),
	'deletionJobs.getBatch': difySchemaEntry('deletionJobs.getBatch'),
	'documentFiles.delete': difySchemaEntry('documentFiles.delete'),
	'documentFiles.deleteMany': difySchemaEntry('documentFiles.deleteMany'),
	'documentFiles.get': difySchemaEntry('documentFiles.get'),
	'documentFiles.getChunk': difySchemaEntry('documentFiles.getChunk'),
	'documentFiles.getOutline': difySchemaEntry('documentFiles.getOutline'),
	'documentFiles.list': difySchemaEntry('documentFiles.list'),
	'documentFiles.listChunks': difySchemaEntry('documentFiles.listChunks'),
	'documentFiles.listRevisions': difySchemaEntry('documentFiles.listRevisions'),
	'documentFiles.reindex': difySchemaEntry('documentFiles.reindex'),
	'documentFiles.resolve': difySchemaEntry('documentFiles.resolve'),
	'documentFiles.updateMetadata': difySchemaEntry(
		'documentFiles.updateMetadata',
	),
	'documents.createFromFile': difySchemaEntry('documents.createFromFile'),
	'documents.createFromText': difySchemaEntry('documents.createFromText'),
	'documents.delete': difySchemaEntry('documents.delete'),
	'documents.download': difySchemaEntry('documents.download'),
	'documents.downloadZip': difySchemaEntry('documents.downloadZip'),
	'documents.get': difySchemaEntry('documents.get'),
	'documents.getIndexingStatus': difySchemaEntry('documents.getIndexingStatus'),
	'documents.list': difySchemaEntry('documents.list'),
	'documents.update': difySchemaEntry('documents.update'),
	'documents.updateFromText': difySchemaEntry('documents.updateFromText'),
	'documents.updateStatus': difySchemaEntry('documents.updateStatus'),
	'endUsers.get': difySchemaEntry('endUsers.get'),
	'feedback.list': difySchemaEntry('feedback.list'),
	'feedback.submit': difySchemaEntry('feedback.submit'),
	'files.preview': difySchemaEntry('files.preview'),
	'files.upload': difySchemaEntry('files.upload'),
	'humanInput.getForm': difySchemaEntry('humanInput.getForm'),
	'humanInput.submitForm': difySchemaEntry('humanInput.submitForm'),
	'indexingTasks.cancel': difySchemaEntry('indexingTasks.cancel'),
	'indexingTasks.get': difySchemaEntry('indexingTasks.get'),
	'indexingTasks.getBulk': difySchemaEntry('indexingTasks.getBulk'),
	'indexingTasks.getForDocument': difySchemaEntry(
		'indexingTasks.getForDocument',
	),
	'indexingTasks.listBackground': difySchemaEntry(
		'indexingTasks.listBackground',
	),
	'indexingTasks.listForDocument': difySchemaEntry(
		'indexingTasks.listForDocument',
	),
	'indexingTasks.retry': difySchemaEntry('indexingTasks.retry'),
	'knowledgeBases.create': difySchemaEntry('knowledgeBases.create'),
	'knowledgeBases.delete': difySchemaEntry('knowledgeBases.delete'),
	'knowledgeBases.get': difySchemaEntry('knowledgeBases.get'),
	'knowledgeBases.list': difySchemaEntry('knowledgeBases.list'),
	'knowledgeBases.retrieve': difySchemaEntry('knowledgeBases.retrieve'),
	'knowledgeBases.update': difySchemaEntry('knowledgeBases.update'),
	'logicalDocuments.delete': difySchemaEntry('logicalDocuments.delete'),
	'logicalDocuments.get': difySchemaEntry('logicalDocuments.get'),
	'logicalDocuments.list': difySchemaEntry('logicalDocuments.list'),
	'messages.list': difySchemaEntry('messages.list'),
	'metadata.create': difySchemaEntry('metadata.create'),
	'metadata.delete': difySchemaEntry('metadata.delete'),
	'metadata.list': difySchemaEntry('metadata.list'),
	'metadata.listBuiltIn': difySchemaEntry('metadata.listBuiltIn'),
	'metadata.toggleBuiltIn': difySchemaEntry('metadata.toggleBuiltIn'),
	'metadata.update': difySchemaEntry('metadata.update'),
	'metadata.updateDocuments': difySchemaEntry('metadata.updateDocuments'),
	'models.list': difySchemaEntry('models.list'),
	'pipeline.listDatasourcePlugins': difySchemaEntry(
		'pipeline.listDatasourcePlugins',
	),
	'pipeline.run': difySchemaEntry('pipeline.run'),
	'pipeline.uploadFile': difySchemaEntry('pipeline.uploadFile'),
	'queryRecords.get': difySchemaEntry('queryRecords.get'),
	'queryRecords.list': difySchemaEntry('queryRecords.list'),
	'queryRecords.listConflicts': difySchemaEntry('queryRecords.listConflicts'),
	'queryRecords.listEvidence': difySchemaEntry('queryRecords.listEvidence'),
	'queryRecords.listMissing': difySchemaEntry('queryRecords.listMissing'),
	'researchTasks.cancel': difySchemaEntry('researchTasks.cancel'),
	'researchTasks.create': difySchemaEntry('researchTasks.create'),
	'researchTasks.get': difySchemaEntry('researchTasks.get'),
	'researchTasks.list': difySchemaEntry('researchTasks.list'),
	'researchTasks.listPartials': difySchemaEntry('researchTasks.listPartials'),
	'researchTasks.plan': difySchemaEntry('researchTasks.plan'),
	'segments.create': difySchemaEntry('segments.create'),
	'segments.delete': difySchemaEntry('segments.delete'),
	'segments.get': difySchemaEntry('segments.get'),
	'segments.list': difySchemaEntry('segments.list'),
	'segments.update': difySchemaEntry('segments.update'),
	'sourceRuns.cancel': difySchemaEntry('sourceRuns.cancel'),
	'sourceRuns.get': difySchemaEntry('sourceRuns.get'),
	'sourceRuns.importSelected': difySchemaEntry('sourceRuns.importSelected'),
	'sourceRuns.list': difySchemaEntry('sourceRuns.list'),
	'sourceRuns.listPreviewPages': difySchemaEntry('sourceRuns.listPreviewPages'),
	'sourceRuns.retry': difySchemaEntry('sourceRuns.retry'),
	'sources.create': difySchemaEntry('sources.create'),
	'sources.delete': difySchemaEntry('sources.delete'),
	'sources.get': difySchemaEntry('sources.get'),
	'sources.getSyncPolicy': difySchemaEntry('sources.getSyncPolicy'),
	'sources.importItems': difySchemaEntry('sources.importItems'),
	'sources.importWebsite': difySchemaEntry('sources.importWebsite'),
	'sources.list': difySchemaEntry('sources.list'),
	'sources.listConnections': difySchemaEntry('sources.listConnections'),
	'sources.listFiles': difySchemaEntry('sources.listFiles'),
	'sources.listPages': difySchemaEntry('sources.listPages'),
	'sources.previewCrawl': difySchemaEntry('sources.previewCrawl'),
	'sources.sync': difySchemaEntry('sources.sync'),
	'sources.testCredentials': difySchemaEntry('sources.testCredentials'),
	'sources.update': difySchemaEntry('sources.update'),
	'sources.updateSyncPolicy': difySchemaEntry('sources.updateSyncPolicy'),
	'spaceSettings.get': difySchemaEntry('spaceSettings.get'),
	'spaceSettings.getMigration': difySchemaEntry('spaceSettings.getMigration'),
	'spaceSettings.update': difySchemaEntry('spaceSettings.update'),
	'tags.bind': difySchemaEntry('tags.bind'),
	'tags.create': difySchemaEntry('tags.create'),
	'tags.delete': difySchemaEntry('tags.delete'),
	'tags.list': difySchemaEntry('tags.list'),
	'tags.listForKnowledgeBase': difySchemaEntry('tags.listForKnowledgeBase'),
	'tags.unbind': difySchemaEntry('tags.unbind'),
	'tags.update': difySchemaEntry('tags.update'),
	'workflows.getRun': difySchemaEntry('workflows.getRun'),
	'workflows.listLogs': difySchemaEntry('workflows.listLogs'),
	'workflows.run': difySchemaEntry('workflows.run'),
	'workflows.runVersion': difySchemaEntry('workflows.runVersion'),
	'workflows.stop': difySchemaEntry('workflows.stop'),
} satisfies RequiredPluginEndpointSchemas<typeof difyEndpointsNested>;

export const difyEndpointMeta = {
	'annotations.create': {
		riskLevel: 'write',
		description: '**Available for**: Chatflow, Chatbot, Legacy Agent apps.',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		description: '**Available for**: Chatflow, Chatbot, Legacy Agent apps.',
	},
	'annotations.getReplyJobStatus': {
		riskLevel: 'read',
		description: 'Get Annotation Reply Job Status.',
	},
	'annotations.list': {
		riskLevel: 'read',
		description: '**Available for**: Chatflow, Chatbot, Legacy Agent apps.',
	},
	'annotations.setReply': {
		riskLevel: 'write',
		description: 'Configure Annotation Reply.',
	},
	'annotations.update': {
		riskLevel: 'write',
		description: '**Available for**: Chatflow, Chatbot, Legacy Agent apps.',
	},
	'app.getInfo': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'app.getMeta': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'app.getParameters': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'app.getWebAppSettings': {
		riskLevel: 'read',
		description: 'Get App WebApp Settings.',
	},
	'audio.synthesize': {
		riskLevel: 'destructive',
		description: 'Convert Text to Audio.',
	},
	'audio.transcribe': {
		riskLevel: 'destructive',
		description: 'Convert Audio to Text.',
	},
	'chat.getSuggestedQuestions': {
		riskLevel: 'read',
		description: 'Get Next Suggested Questions.',
	},
	'chat.send': {
		riskLevel: 'destructive',
		description:
			'**Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps.',
	},
	'chat.stop': {
		riskLevel: 'write',
		description: 'Stop Chat Message Generation.',
	},
	'childChunks.create': {
		riskLevel: 'write',
		description:
			'Create a child chunk under a parent chunk. Intended for documents that use the parent-child (`hierarchical_model`) chunking mode.',
	},
	'childChunks.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a child chunk from its parent chunk.',
	},
	'childChunks.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of child chunks under a specific parent chunk.',
	},
	'childChunks.update': {
		riskLevel: 'write',
		description: 'Update the content of an existing child chunk.',
	},
	'completions.create': {
		riskLevel: 'destructive',
		description: 'Send Completion Message.',
	},
	'completions.stop': {
		riskLevel: 'write',
		description: 'Stop Completion Message Generation.',
	},
	'conversations.delete': {
		riskLevel: 'destructive',
		description:
			'**Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps.',
	},
	'conversations.listVariables': {
		riskLevel: 'read',
		description: 'List Conversation Variables.',
	},
	'conversations.rename': {
		riskLevel: 'write',
		description:
			'**Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps.',
	},
	'conversations.updateVariable': {
		riskLevel: 'write',
		description: 'Update Conversation Variable.',
	},
	'deletionJobs.get': {
		riskLevel: 'read',
		description:
			'Returns the progress of a deletion requested with [Delete Document](/en/api-reference/documents-and-chunks/delete-document), [Delete Document File](/en/api-reference/documents-and-chunks/delete-document-file), or [Delete Source](/en/api-reference/sources/delete-source), or of one file in [Delete Document Files in Batch](/en/api-reference/documents-and-chunks/delete-document-files-in-batch). Poll it until `run_state` is `completed` or `failed`.',
	},
	'deletionJobs.getBatch': {
		riskLevel: 'read',
		description:
			"Returns a [Delete Document Files in Batch](/en/api-reference/documents-and-chunks/delete-document-files-in-batch) request with each file's outcome and the current state of each accepted file's deletion job. Only the API key that sent the batch can read it.",
	},
	'documentFiles.delete': {
		riskLevel: 'destructive',
		description: 'Delete Document File.',
	},
	'documentFiles.deleteMany': {
		riskLevel: 'destructive',
		description: 'Delete Document Files in Batch.',
	},
	'documentFiles.get': {
		riskLevel: 'read',
		description:
			'Returns one document file: the stored file behind a document, with its `version` and `parser_status`.',
	},
	'documentFiles.getChunk': {
		riskLevel: 'read',
		description:
			'Returns one chunk of one revision of a document. Takes the document ID from [List Documents](/en/api-reference/documents-and-chunks/list-documents), not the document file ID, plus the revision number and the chunk ID.',
	},
	'documentFiles.getOutline': {
		riskLevel: 'read',
		description: 'Get Document Outline.',
	},
	'documentFiles.list': {
		riskLevel: 'read',
		description:
			'Lists the document files stored in a knowledge base. Returns document file IDs, not document IDs. [List Documents](/en/api-reference/documents-and-chunks/list-documents) lists the documents.',
	},
	'documentFiles.listChunks': {
		riskLevel: 'read',
		description:
			'Lists the chunks of one revision of a document, ordered by chunk ID rather than by position. Takes the document ID from [List Documents](/en/api-reference/documents-and-chunks/list-documents), not the document file ID, plus the revision number.',
	},
	'documentFiles.listRevisions': {
		riskLevel: 'read',
		description: 'List Document Revisions.',
	},
	'documentFiles.reindex': {
		riskLevel: 'write',
		description:
			"Queues an indexing task to rebuild each selected document's index from its current file. Returns a bulk task ID to follow the tasks together.",
	},
	'documentFiles.resolve': {
		riskLevel: 'read',
		description: 'Get Document by File.',
	},
	'documentFiles.updateMetadata': {
		riskLevel: 'write',
		description: 'Update Document Metadata.',
	},
	'documents.createFromFile': {
		riskLevel: 'write',
		description: 'Create Document by File.',
	},
	'documents.createFromText': {
		riskLevel: 'write',
		description: 'Create Document by Text.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a document and all its chunks from the knowledge base.',
	},
	'documents.download': {
		riskLevel: 'read',
		description:
			"Returns a signed URL for downloading a document's original uploaded file.",
	},
	'documents.downloadZip': {
		riskLevel: 'read',
		description: 'Download Documents as ZIP.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Returns detailed information for a single document.',
	},
	'documents.getIndexingStatus': {
		riskLevel: 'read',
		description: 'Get Document Indexing Status.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of documents in a knowledge base.',
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Updates a document by uploading a new file, then re-indexes it. This is the canonical endpoint for file-based document updates. Track progress with the returned `batch` ID via [Get Document Indexing Status](/en/api-reference/documents/get-document-indexing-status).',
	},
	'documents.updateFromText': {
		riskLevel: 'write',
		description: 'Update Document by Text.',
	},
	'documents.updateStatus': {
		riskLevel: 'write',
		description: 'Update Document Status in Batch.',
	},
	'endUsers.get': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'feedback.submit': {
		riskLevel: 'write',
		description: 'Submit Message Feedback.',
	},
	'files.preview': {
		riskLevel: 'read',
		description:
			'**Available for**: Chatflow, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'**Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'humanInput.getForm': {
		riskLevel: 'read',
		description: 'Get Human Input Form.',
	},
	'humanInput.submitForm': {
		riskLevel: 'destructive',
		description: 'Submit Human Input Form.',
	},
	'indexingTasks.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel Indexing Task.',
	},
	'indexingTasks.get': {
		riskLevel: 'read',
		description:
			'Returns the state of one indexing task: the job that turns one version of a document file into an active revision.',
	},
	'indexingTasks.getBulk': {
		riskLevel: 'read',
		description:
			'Returns the progress of the indexing tasks in a bulk task. In this API a bulk task comes from [Re-index Documents](/en/api-reference/documents-and-chunks/re-index-documents), and only the API key that started it can read it.',
	},
	'indexingTasks.getForDocument': {
		riskLevel: 'read',
		description: 'Get Document Indexing Task.',
	},
	'indexingTasks.listBackground': {
		riskLevel: 'read',
		description: 'List Background Tasks.',
	},
	'indexingTasks.listForDocument': {
		riskLevel: 'read',
		description: 'List Document Indexing Tasks.',
	},
	'indexingTasks.retry': {
		riskLevel: 'write',
		description:
			'Restarts an indexing task whose `run_state` is `failed` or `canceled` under the same task ID and returns the updated task. Poll [Get Indexing Task](/en/api-reference/indexing-tasks/get-indexing-task) with the same ID afterwards.',
	},
	'knowledgeBases.create': {
		riskLevel: 'write',
		description: 'Create an Empty Knowledge Base.',
	},
	'knowledgeBases.delete': {
		riskLevel: 'destructive',
		description: 'Delete Knowledge Base.',
	},
	'knowledgeBases.get': {
		riskLevel: 'read',
		description:
			'Returns detailed information about a knowledge base, including its embedding model, retrieval configuration, and document statistics.',
	},
	'knowledgeBases.list': {
		riskLevel: 'read',
		description: 'List Knowledge Bases.',
	},
	'knowledgeBases.retrieve': {
		riskLevel: 'read',
		description: 'Retrieve Chunks from a Knowledge Base / Test Retrieval.',
	},
	'knowledgeBases.update': {
		riskLevel: 'write',
		description: 'Update Knowledge Base.',
	},
	'logicalDocuments.delete': {
		riskLevel: 'destructive',
		description:
			'Requests the deletion of a document and returns the deletion job. It removes the document, every revision, and the document files that only this document uses. Once the job completes, the document no longer counts toward the document quota.',
	},
	'logicalDocuments.get': {
		riskLevel: 'read',
		description:
			'Returns one document: its status, custom metadata, `row_version`, active revision, and latest indexing task.',
	},
	'logicalDocuments.list': {
		riskLevel: 'read',
		description:
			"Lists the documents in a knowledge base, oldest first, with each document's status, custom metadata, active revision, and latest indexing task.",
	},
	'messages.list': {
		riskLevel: 'read',
		description: 'List Conversation Messages.',
	},
	'metadata.create': {
		riskLevel: 'write',
		description: 'Create Metadata Field.',
	},
	'metadata.delete': {
		riskLevel: 'destructive',
		description: 'Delete Metadata Field.',
	},
	'metadata.list': {
		riskLevel: 'read',
		description: 'List Metadata Fields.',
	},
	'metadata.listBuiltIn': {
		riskLevel: 'read',
		description: 'Get Built-in Metadata Fields.',
	},
	'metadata.toggleBuiltIn': {
		riskLevel: 'write',
		description: 'Update Built-in Metadata Field.',
	},
	'metadata.update': {
		riskLevel: 'write',
		description: 'Update Metadata Field.',
	},
	'metadata.updateDocuments': {
		riskLevel: 'write',
		description: 'Update Document Metadata in Batch.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'Get Available Models.',
	},
	'pipeline.listDatasourcePlugins': {
		riskLevel: 'read',
		description: 'List Datasource Plugins.',
	},
	'pipeline.run': {
		riskLevel: 'destructive',
		description:
			'Runs the full knowledge pipeline over one or more datasources. `response_mode` selects a streaming or blocking response.',
	},
	'pipeline.uploadFile': {
		riskLevel: 'write',
		description: 'Upload Pipeline File.',
	},
	'queryRecords.get': {
		riskLevel: 'read',
		description:
			"Returns one query record in full: the query, the retrieval depth, who ran it, and the pipeline steps in execution order with their metadata. The `query.generate` step's metadata embeds every retrieved chunk, so the response can be large (up to 2 MiB).",
	},
	'queryRecords.list': {
		riskLevel: 'read',
		description:
			'Lists the query records of a knowledge base, newest first. Each [Run Query](/en/api-reference/queries/run-query) call saves a record once its stream opens, including a run that then fails, unless the client disconnected or the run failed with `RETRIEVAL_EXECUTION_LEASE_LOST`.',
	},
	'queryRecords.listConflicts': {
		riskLevel: 'read',
		description: 'List Query Conflicts.',
	},
	'queryRecords.listEvidence': {
		riskLevel: 'read',
		description:
			'Lists the chunks a query run retrieved, one entry per chunk, with its primary citation, scores, freshness, and text.',
	},
	'queryRecords.listMissing': {
		riskLevel: 'read',
		description:
			'Lists the chunks a query run expected but could not use, one entry per chunk. An empty `data` with `truncated: false` means the run recorded none.',
	},
	'researchTasks.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel Research Task.',
	},
	'researchTasks.create': {
		riskLevel: 'destructive',
		description: 'Create Research Task.',
	},
	'researchTasks.get': {
		riskLevel: 'read',
		description:
			'Returns the current state of a research task: `stage`, cost so far, limits, timestamps, and error details when it failed.',
	},
	'researchTasks.list': {
		riskLevel: 'read',
		description:
			'Lists the research tasks a knowledge base holds for the calling API key, newest first.',
	},
	'researchTasks.listPartials': {
		riskLevel: 'read',
		description: 'List Research Task Results.',
	},
	'researchTasks.plan': {
		riskLevel: 'read',
		description:
			'Estimates a research task without creating it. Returns the resolved retrieval depth and estimates of cost, latency, and work, including whether they fit the proposed budget.',
	},
	'segments.create': {
		riskLevel: 'write',
		description: 'Create one or more chunks within a document.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a chunk from the document.',
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Retrieve the full details of a single chunk.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of chunks within a document, optionally filtered by keyword or indexing status.',
	},
	'segments.update': {
		riskLevel: 'write',
		description:
			"Update a chunk's fields. The update re-triggers indexing for that chunk.",
	},
	'sourceRuns.cancel': {
		riskLevel: 'write',
		description: 'Cancels a source run that has not finished and returns it.',
	},
	'sourceRuns.get': {
		riskLevel: 'read',
		description:
			'Returns one source run. Use it to follow any run by ID, including crawl previews and imports from them, which [List Sources](/en/api-reference/sources/list-sources) does not show.',
	},
	'sourceRuns.importSelected': {
		riskLevel: 'write',
		description: 'Import Selected Pages.',
	},
	'sourceRuns.list': {
		riskLevel: 'read',
		description:
			"Lists the knowledge base's source runs (syncs, crawl previews, and imports), including those started by a schedule or in Dify. Only runs of sources this key can read are listed.",
	},
	'sourceRuns.listPreviewPages': {
		riskLevel: 'read',
		description: 'List Crawl Preview Pages.',
	},
	'sourceRuns.retry': {
		riskLevel: 'write',
		description:
			'Runs a `failed` or `canceled` source run again from the start, under the same run ID, and returns it queued. Progress is reset, so an import fetches every item again and a sync starts over. A crawl preview whose pages were already selected imports them again without crawling.',
	},
	'sources.create': {
		riskLevel: 'write',
		description:
			'Adds a source that reads through an existing connection, found with [List Source Connections](/en/api-reference/sources/list-source-connections). Nothing is crawled or imported.',
	},
	'sources.delete': {
		riskLevel: 'destructive',
		description: 'Requests deletion of a source and returns the deletion job.',
	},
	'sources.get': {
		riskLevel: 'read',
		description: 'Returns one source as stored.',
	},
	'sources.getSyncPolicy': {
		riskLevel: 'read',
		description:
			"Returns a source's sync schedule and the `revision` that [Update Sync Policy](/en/api-reference/sources/update-sync-policy) needs.",
	},
	'sources.importItems': {
		riskLevel: 'write',
		description:
			'Imports online document pages or online drive files into a connector source and returns the run. Poll [Get Source Run](/en/api-reference/source-syncs-and-imports/get-source-run) with its `id` until `state` is `completed`, `failed`, or `canceled`.',
	},
	'sources.importWebsite': {
		riskLevel: 'write',
		description: 'Import Website Pages.',
	},
	'sources.list': {
		riskLevel: 'read',
		description:
			"Lists the sources of a knowledge base in ascending source ID order, with each source's sync schedule, its last completed sync or import, and its current run, or its latest sync when none is running.",
	},
	'sources.listConnections': {
		riskLevel: 'read',
		description: 'List Source Connections.',
	},
	'sources.listFiles': {
		riskLevel: 'read',
		description:
			'Lists the buckets and files an online drive source can see at its provider.',
	},
	'sources.listPages': {
		riskLevel: 'read',
		description:
			'Lists the pages an online document source can see at its provider, grouped by provider workspace. .',
	},
	'sources.previewCrawl': {
		riskLevel: 'write',
		description: 'Preview Website Crawl.',
	},
	'sources.sync': {
		riskLevel: 'write',
		description:
			'Starts a sync of a source now and returns the run. Poll [Get Source Run](/en/api-reference/source-syncs-and-imports/get-source-run) with its `id` until `state` is `completed`, `failed`, or `canceled`.',
	},
	'sources.testCredentials': {
		riskLevel: 'read',
		description: 'Test Source Credentials.',
	},
	'sources.update': {
		riskLevel: 'write',
		description:
			"Updates a source's name, status, URI, metadata, or provider parameters, and can start a sync when the configuration changed.",
	},
	'sources.updateSyncPolicy': {
		riskLevel: 'write',
		description:
			"Sets a source's sync schedule, replacing the previous one, and returns it.",
	},
	'spaceSettings.get': {
		riskLevel: 'read',
		description: 'Get Knowledge Base Settings.',
	},
	'spaceSettings.getMigration': {
		riskLevel: 'read',
		description: 'Get Settings Migration.',
	},
	'spaceSettings.update': {
		riskLevel: 'write',
		description: 'Update Knowledge Base Settings.',
	},
	'tags.bind': {
		riskLevel: 'write',
		description:
			'Bind one or more tags to a knowledge base. A knowledge base can have multiple tags.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create Knowledge Tag.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Delete Knowledge Tag.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Returns all knowledge base tags in the workspace.',
	},
	'tags.listForKnowledgeBase': {
		riskLevel: 'read',
		description: 'Get Knowledge Base Tags.',
	},
	'tags.unbind': {
		riskLevel: 'write',
		description: 'Remove one or more tags from a knowledge base.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update Knowledge Tag.',
	},
	'workflows.getRun': {
		riskLevel: 'read',
		description: 'Get Workflow Run Detail.',
	},
	'workflows.listLogs': {
		riskLevel: 'read',
		description: '**Available for**: Chatflow, Workflow apps.',
	},
	'workflows.run': {
		riskLevel: 'destructive',
		description: '**Available for**: Workflow apps.',
	},
	'workflows.runVersion': {
		riskLevel: 'destructive',
		description: '**Available for**: Workflow apps.',
	},
	'workflows.stop': {
		riskLevel: 'write',
		description: '**Available for**: Workflow apps.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof difyEndpointsNested>;
