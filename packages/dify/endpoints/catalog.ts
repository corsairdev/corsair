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
		riskLevel: 'destructive',
		description:
			'Creates an annotation. Annotations are predefined question-answer pairs the app returns directly on a match, instead of generating a fresh response. Available for Chatflow, Chatbot, Legacy Agent apps.',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an annotation and its associated hit history. Available for Chatflow, Chatbot, Legacy Agent apps.',
	},
	'annotations.getReplyJobStatus': {
		riskLevel: 'read',
		description:
			'Returns the status of an annotation reply configuration job started by Configure Annotation Reply. Available for Chatflow, Chatbot, Legacy Agent apps.',
	},
	'annotations.list': {
		riskLevel: 'read',
		description:
			"Lists the app's annotations, optionally filtered by keyword. Available for Chatflow, Chatbot, Legacy Agent apps.",
	},
	'annotations.setReply': {
		riskLevel: 'destructive',
		description:
			'Enables or disables annotation reply for the app. Runs asynchronously; track progress with Get Annotation Reply Job Status. The body is validated before the action runs, so `score_threshold`, `embedding_provider_name`, and `embedding_model_name` are required even for `disable`. Available for Chatflow, Chatbot, Legacy Agent apps. Enabling it embeds every annotation with the chosen embedding model, which uses model tokens.',
	},
	'annotations.update': {
		riskLevel: 'destructive',
		description:
			"Updates an annotation's question and answer. Available for Chatflow, Chatbot, Legacy Agent apps.",
	},
	'app.getInfo': {
		riskLevel: 'read',
		description:
			'Returns basic information about the app: name, description, tags, mode, and author. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'app.getMeta': {
		riskLevel: 'read',
		description:
			'Returns the display icons for the tools this app uses, keyed by tool name. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'app.getParameters': {
		riskLevel: 'read',
		description:
			"Returns the app's front-end configuration: the opening statement and suggested questions, feature toggles, the user input form, and file-upload limits. Use it to render the app's inputs and apply the correct upload limits. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'app.getWebAppSettings': {
		riskLevel: 'read',
		description:
			"Returns the branding and display settings for the app's hosted web app, such as its title, icon, theme colors, and default language. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'audio.synthesize': {
		riskLevel: 'destructive',
		description:
			"Converts text to speech audio. Pass `text` to synthesize arbitrary text, or `message_id` to voice an existing message's answer. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'audio.transcribe': {
		riskLevel: 'destructive',
		description:
			"Transcribes an uploaded audio file to text using the workspace's default speech-to-text model. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'chat.getSuggestedQuestions': {
		riskLevel: 'read',
		description:
			'Returns the follow-up questions suggested for a message. If the app has no usable model or generating the questions fails, the call returns `200` with an empty `data` array. Available for Chatflow, Agent, Chatbot, Legacy Agent apps. Needs the app\'s "Suggested Questions After Answer" feature on: otherwise 403 `app_suggested_questions_after_answer_disabled`.',
	},
	'chat.send': {
		riskLevel: 'destructive',
		description:
			"Sends a message to a chat app and returns the assistant's reply in one `blocking` response, the only mode here. Agent and Legacy Agent apps only stream (Dify answers a `blocking` request to them with `400`), and this plugin does not read Dify's Server-Sent Events, so it can't message those apps. Available for Chatflow, Chatbot apps.",
	},
	'chat.stop': {
		riskLevel: 'write',
		description:
			"Stops a chat message generation task. Only supported in `streaming` mode, or after a `blocking` call returns with a Chatflow run paused. This plugin's own calls are blocking, so here it stops a paused Chatflow run or a task a streaming client started. Available for Chatflow, Agent, Chatbot, Legacy Agent apps.",
	},
	'childChunks.create': {
		riskLevel: 'destructive',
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
		riskLevel: 'destructive',
		description: 'Update the content of an existing child chunk.',
	},
	'completions.create': {
		riskLevel: 'destructive',
		description:
			'Sends a request to a text-generation app and returns the generated text. Available for Text Generator apps.',
	},
	'completions.stop': {
		riskLevel: 'write',
		description:
			"Stops a completion message generation task. Only supported in `streaming` mode: this plugin's own calls are blocking, so it stops a task a streaming client started. Available for Text Generator apps.",
	},
	'conversations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a conversation. Available for Chatflow, Agent, Chatbot, Legacy Agent apps.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			"Lists an end user's conversations, most recently active first. Available for Chatflow, Agent, Chatbot, Legacy Agent apps.",
	},
	'conversations.listVariables': {
		riskLevel: 'read',
		description:
			'Lists the variables stored in a conversation. Available for Chatflow, Chatbot, Legacy Agent apps.',
	},
	'conversations.rename': {
		riskLevel: 'destructive',
		description:
			"Renames a conversation, or auto-generates a name from its messages when `auto_generate` is `true`. The name is what clients display in a multi-conversation list. Available for Chatflow, Agent, Chatbot, Legacy Agent apps. With `auto_generate: true` the app's model writes the name, which uses model credits.",
	},
	'conversations.updateVariable': {
		riskLevel: 'write',
		description:
			"Updates a conversation variable's value. The new value must match the variable's existing type. Available for Chatflow, Chatbot, Legacy Agent apps.",
	},
	'deletionJobs.get': {
		riskLevel: 'read',
		description:
			'Returns the progress of a deletion requested with Delete Document, Delete Document File, or Delete Source, or of one file in Delete Document Files in Batch. Poll it until `run_state` is `completed` or `failed`. Only the API key that requested the deletion can read its job. The job stays readable after the deletion completes. Get Document, Get Document File, or Get Source answers `404` for the deleted object from the moment the deletion is accepted. When a source is deleted with `documents=keep`, its documents are hidden while the job runs and come back when it completes, with `source_id` set to `null`. If the job fails, they stay hidden. A failed deletion cannot be retried over this API. For the deletion flow, see Delete Documents and Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'deletionJobs.getBatch': {
		riskLevel: 'read',
		description:
			"Returns a Delete Document Files in Batch request with each file's outcome and the current state of each accepted file's deletion job. Only the API key that sent the batch can read it. The batch is done when every entry in `results` is `rejected` or its `job.run_state` is `completed` or `failed`. Reading the batch never moves a `pending` file forward. Files left `pending` weren't accepted when the batch stopped partway. To retry them, send the original request again with the same `Idempotency-Key`. For the deletion flow, see Delete Documents and Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'documentFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Requests the deletion of a document file and returns the deletion job. Every revision built on the file stops returning chunks through List Chunks. To remove a whole document, use Delete Document. Avoid deleting the file of a document\'s active revision. The document is left `failed` with no active revision and drops out of List Documents and Dify\'s document list. It still counts toward the document quota. Send the JSON body with this `DELETE`. If your client omits bodies on DELETE requests, configure it to send the body explicitly. For the deletion flow, see Delete Documents and Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Requests the deletion of up to 100 document files in one call and reports an outcome for each file. As with Delete Document File, avoid files of active revisions. Send the JSON body with this `DELETE`. If your client omits bodies on DELETE requests, configure it to send the body explicitly. Files are sorted by `documentId`, then `expectedRevision`, and each is handled on its own. A file that does not exist, has a stale `expectedRevision`, is already being deleted, or cannot be deleted with this key comes back in `results` as `rejected`, and the other files proceed. An infrastructure failure stops the run and leaves the remaining files `pending`. To continue after an infrastructure failure, or after the call fails as a whole, send the same request again with the same `Idempotency-Key`. It returns the original batch with the jobs already accepted and retries only the `pending` files. This call creates no bulk task. For the deletion flow, see Delete Documents and Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.get': {
		riskLevel: 'read',
		description:
			'Returns one document file: the stored file behind a document, with its `version` and `parser_status`. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.getChunk': {
		riskLevel: 'read',
		description:
			'Returns one chunk of one revision of a document. Takes the document ID from List Documents, not the document file ID, plus the revision number and the chunk ID. The chunk must belong to that revision. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.getOutline': {
		riskLevel: 'read',
		description:
			'Returns the heading tree built for the current version of a document file. The outline exists only after indexing has built it, and not at all for a file whose indexing failed before that step. After a re-index, this operation returns the outline the new indexing task built, once that task publishes. The response is not paginated. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.list': {
		riskLevel: 'read',
		description:
			'Lists the document files stored in a knowledge base. Returns document file IDs, not document IDs. List Documents lists the documents. Nothing on a document file says whether the knowledge base still serves it. A revision\'s `state` says that, on List Document Revisions, which takes the document ID. For how document IDs and document file IDs relate, see Browse Documents and Chunks. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.listChunks': {
		riskLevel: 'read',
		description:
			'Lists the chunks of one revision of a document, ordered by chunk ID rather than by position. Takes the document ID from List Documents, not the document file ID, plus the revision number. To read chunks in document order, fetch every page and sort by `ordinal`. Any revision can be listed, including a superseded one, as long as the document file version behind it still exists. For how document IDs and document file IDs relate, see Browse Documents and Chunks. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.listRevisions': {
		riskLevel: 'read',
		description:
			'Lists a document\'s revisions, newest first. Takes the document ID from List Documents, not the document file ID. Each revision names the document file behind it. For how document IDs and document file IDs relate, see Browse Documents and Chunks. Revisions whose document file the key cannot read are left out before the page is filled. Follow `next_cursor` even when a page contains fewer than `limit` revisions. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.reindex': {
		riskLevel: 'destructive',
		description:
			'Queues an indexing task to rebuild each selected document\'s index from its current file. Returns a bulk task ID to follow the tasks together. Exactly one of `all: true` or `documentIds` must be given. No file is re-uploaded. Follow each task with Get Indexing Task using `compilation_job.id`, and the whole request with Get Bulk Task. For the re-index flow, see Re-index and Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.resolve': {
		riskLevel: 'read',
		description:
			'Returns the document ID and the revision built from one version of a document file. Use it to turn a citation into its document: query records and research task results cite a document file by `documentAssetId` and `documentVersion`. When several revisions were built from the same file version, the newest is returned, whatever its `state`. For the revision in use, read the document\'s active revision with Get Document. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documentFiles.updateMetadata': {
		riskLevel: 'write',
		description:
			'Merges keys into a document\'s `user_metadata` and returns the updated document. Unlike the other operations on this path, it takes the document ID, not a document file ID. Send the document\'s `row_version` as `expectedRowVersion`. Read the document right before updating it, and on `409` read it again and resend. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'documents.createFromFile': {
		riskLevel: 'destructive',
		description:
			'Creates a document in a knowledge base from an uploaded file. Common formats such as PDF, TXT, and DOCX are supported. Indexing runs asynchronously; track it with the returned `batch` ID via Get Document Indexing Status.',
	},
	'documents.createFromText': {
		riskLevel: 'destructive',
		description:
			'Creates a document in a knowledge base from raw text. Indexing runs asynchronously; track it with the returned `batch` ID via Get Document Indexing Status.',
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
		description:
			'Downloads one or more documents as a single ZIP archive. Only documents that were uploaded as files can be included.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Returns detailed information for a single document.',
	},
	'documents.getIndexingStatus': {
		riskLevel: 'read',
		description:
			'Returns indexing progress for every document in a batch: the current stage and chunk completion counts. Poll until each `indexing_status` reaches `completed` or `error`. Status advances through `waiting` → `parsing` → `cleaning` → `splitting` → `indexing` → `completed`.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of documents in a knowledge base.',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description:
			'Updates a document by uploading a new file, then re-indexes it. This is the canonical endpoint for file-based document updates. Track progress with the returned `batch` ID via Get Document Indexing Status.',
	},
	'documents.updateFromText': {
		riskLevel: 'destructive',
		description:
			"Updates a document's text content, name, or processing configuration. Re-indexes the document when its text changes.",
	},
	'documents.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Enables, disables, archives, or unarchives multiple documents in one request.',
	},
	'endUsers.get': {
		riskLevel: 'read',
		description:
			"Returns an end user's details by ID. Useful for resolving an end-user ID returned by another endpoint, such as `created_by` in the Upload File response. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'feedback.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of all feedback on the app's messages, including both end-user and admin submissions. Available for Chatflow, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'feedback.submit': {
		riskLevel: 'write',
		description:
			"Records a `like` or `dislike` rating, plus an optional comment, on a message. Submitting `null` for `rating` revokes the message's existing feedback. Available for Chatflow, Chatbot, Legacy Agent, Text Generator apps.",
	},
	'files.preview': {
		riskLevel: 'read',
		description:
			'Returns the raw bytes of a file previously returned by Upload File. A file is reachable only through the app whose messages reference it. Available for Chatflow, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Uploads a file and returns its `id` for later requests to reference. The file belongs to the uploading end user: only requests carrying the same `user` can reference it. Which file types an app actually consumes depends on its file-upload settings; read them from Get App Parameters. Available for Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps.',
	},
	'humanInput.getForm': {
		riskLevel: 'read',
		description:
			'Returns the contents of a paused Human Input form. Requires web app delivery on an old Human Input node, or Initiator among the recipients of a new one. For the full sequence of Human Input calls, see Human Input Flow. Available for Chatflow, Workflow apps.',
	},
	'humanInput.submitForm': {
		riskLevel: 'destructive',
		description:
			"Submits the recipient's response to a paused Human Input form. On acceptance the workflow resumes; follow the resumed run with workflows.getRun (Dify's Stream Workflow Events route sends Server-Sent Events and is not in this plugin). Requires web app delivery on an old Human Input node, or Initiator among the recipients of a new one. Available for Chatflow, Workflow apps.",
	},
	'indexingTasks.cancel': {
		riskLevel: 'destructive',
		description:
			'Requests cancellation of an indexing task and returns the updated task. If the task came from Re-index Documents, its bulk task counts the item as canceled. A bulk re-index has no cancel of its own, so stop one by canceling each of its tasks. For the re-index flow, see Re-index and Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'indexingTasks.get': {
		riskLevel: 'read',
		description:
			'Returns the state of one indexing task: the job that turns one version of a document file into an active revision. Poll until `stage` is `published`, `failed`, or `canceled`. While `stage` is unchanged, `run_state` says whether the task is waiting (`queued`, `dispatch_pending`, `retry_wait`) or `running`. For the re-index flow, see Re-index and Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'indexingTasks.getBulk': {
		riskLevel: 'read',
		description:
			'Returns the progress of the indexing tasks in a bulk task. In this API a bulk task comes from Re-index Documents, and only the API key that started it can read it. Items that Re-index Documents reported as `not_found` count as completed, so `completed_items` can equal `total_items` even when no document was re-indexed. Compare `total_items` with the number of `queued` items in that response to catch it. For the re-index flow, see Re-index and Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'indexingTasks.getForDocument': {
		riskLevel: 'read',
		description:
			'Returns one indexing task of a document, with its progress. Poll it until `state` is `succeeded`, `failed`, `canceled`, or `superseded`. For a task started by Re-index Documents, poll Get Indexing Task with `compilation_job.id` instead. For which task operation to use when, see Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'indexingTasks.listBackground': {
		riskLevel: 'read',
		description:
			"Lists the knowledge base's background work in one feed, or looks up specific tasks by ID: - Without `task_ids`: the newest indexing tasks, bulk tasks, and source runs, merged newest first. An indexing task that belongs to a bulk task appears as the bulk task. Follow `next_cursor` for older tasks. - With `task_ids`: up to 100 indexing task or bulk task IDs. Unknown IDs, tasks the key can't see, and source run IDs are left out. The list isn't paged. To follow a Re-index Documents request here, look up its `bulk_job_id`. For which task operation to use when, see Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'indexingTasks.listForDocument': {
		riskLevel: 'read',
		description:
			'Lists a document\'s indexing tasks from uploads and syncs, oldest first, each with its outcome. Failed and canceled tasks are included. The newest task is on the last page. For the task running now, read `latest_task` on Get Document instead. An unknown document ID, including a document file ID, answers `200` with an empty `data`. A page can hold fewer than `limit` tasks, so follow `next_cursor` until it is `null`. For which task operation to use when, see Track Indexing. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'indexingTasks.retry': {
		riskLevel: 'destructive',
		description:
			'Restarts an indexing task whose `run_state` is `failed` or `canceled` under the same task ID and returns the updated task. Poll Get Indexing Task with the same ID afterwards. To index the document again once the task is `published`, use Re-index Documents. For the re-index flow, see Re-index and Track Indexing. An attempt with `run_state: superseded` cannot be retried, even though its `stage` is `canceled`. If you saved a newer task ID from a re-index response, poll that task. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'knowledgeBases.create': {
		riskLevel: 'write',
		description:
			'Creates an empty knowledge base. Add documents to it with Create Document by Text or Create Document by File.',
	},
	'knowledgeBases.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a knowledge base, all of its documents, and any API key scoped only to it. Keys that also cover other knowledge bases keep working for those.',
	},
	'knowledgeBases.get': {
		riskLevel: 'read',
		description:
			'Returns detailed information about a knowledge base, including its embedding model, retrieval configuration, and document statistics.',
	},
	'knowledgeBases.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of the workspace's knowledge bases, whatever their permission settings, optionally filtered by keyword or tags.",
	},
	'knowledgeBases.retrieve': {
		riskLevel: 'read',
		description:
			'Searches a knowledge base and returns the chunks most relevant to the query, for both production retrieval and test retrieval. On a knowledge base whose index method is `economy`, retrieval always uses keyword search and ignores `retrieval_model.search_method`. On a `high_quality` knowledge base each call embeds the query, and reranking calls the rerank model; both use model tokens, and nothing is generated.',
	},
	'knowledgeBases.update': {
		riskLevel: 'destructive',
		description:
			'Updates a knowledge base. Only the fields included in the request body are changed.',
	},
	'logicalDocuments.delete': {
		riskLevel: 'destructive',
		description:
			'Requests the deletion of a document and returns the deletion job. It removes the document, every revision, and the document files that only this document uses. Once the job completes, the document no longer counts toward the document quota. Send the JSON body with this `DELETE`. If your client omits bodies on DELETE requests, configure it to send the body explicitly. For the deletion flow, see Delete Documents and Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'logicalDocuments.get': {
		riskLevel: 'read',
		description:
			'Returns one document: its status, custom metadata, `row_version`, active revision, and latest indexing task. For how document IDs and document file IDs relate, see Browse Documents and Chunks. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'logicalDocuments.list': {
		riskLevel: 'read',
		description:
			'Lists the documents in a knowledge base, oldest first, with each document\'s status, custom metadata, active revision, and latest indexing task. Disabled documents are listed with `enabled: false`. Documents being deleted, or whose file or source is being deleted, are left out. A page can hold fewer than `limit` documents, so follow `next_cursor` until it is `null`. For how document IDs and document file IDs relate, see Browse Documents and Chunks. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			"Returns a conversation's message history, newest first. Pass `first_id` to page backward into older messages. Available for Chatflow, Agent, Chatbot, Legacy Agent apps.",
	},
	'metadata.create': {
		riskLevel: 'write',
		description:
			'Create a custom metadata field for annotating documents in the knowledge base with structured information.',
	},
	'metadata.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a custom metadata field. Documents that used the field lose their values for it.',
	},
	'metadata.list': {
		riskLevel: 'read',
		description:
			'Returns all metadata fields for the knowledge base, both custom and built-in, with the count of documents using each field.',
	},
	'metadata.listBuiltIn': {
		riskLevel: 'read',
		description: 'Returns the built-in metadata fields provided by the system.',
	},
	'metadata.toggleBuiltIn': {
		riskLevel: 'write',
		description:
			'Enable or disable built-in metadata fields for the knowledge base.',
	},
	'metadata.update': {
		riskLevel: 'write',
		description: 'Rename a custom metadata field.',
	},
	'metadata.updateDocuments': {
		riskLevel: 'destructive',
		description:
			"Update metadata values for multiple documents in a single request. Without `partial_update: true` on an entry, Dify replaces that document's metadata with `metadata_list`: every other value on the document is removed and cannot be restored.",
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'Returns the available models of a given type. Use it to find the `text-embedding` and `rerank` models to configure on a knowledge base.',
	},
	'pipeline.listDatasourcePlugins': {
		riskLevel: 'read',
		description:
			'Returns the datasource nodes configured in the knowledge pipeline, each with the plugin it uses and the metadata needed to run it. Works only on a knowledge base built from a knowledge pipeline: a classic knowledge base gets 400 "Pipeline not found".',
	},
	'pipeline.run': {
		riskLevel: 'destructive',
		description:
			'Runs the full knowledge pipeline over one or more datasources and returns once it finishes. Only `blocking` mode is available here; Dify also has a streaming (Server-Sent Events) mode, which this plugin does not read.',
	},
	'pipeline.uploadFile': {
		riskLevel: 'write',
		description:
			'Uploads a file for use in a knowledge pipeline. Use the returned `id` as the `reference` of a `local_file` item in Run Pipeline.',
	},
	'queryRecords.get': {
		riskLevel: 'read',
		description:
			'Returns one query record in full: the query, the retrieval depth, who ran it, and the pipeline steps in execution order with their metadata. The `query.generate` step\'s metadata embeds every retrieved chunk, so the response can be large (up to 2 MiB). Chunks from documents deleted since the run show as unavailable. For paginated views of the same chunks, use List Query Chunks, List Query Conflicts, and List Missing Chunks. For the models and index versions the run used, read `profile` in List Query Records. For how to read a run\'s chunks, conflicts, and missing chunks together, see Investigate an Answer. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'queryRecords.list': {
		riskLevel: 'read',
		description:
			'Lists the query records of a knowledge base, newest first. Each Run Query call saves a record once its stream opens, including a run that then fails, unless the client disconnected or the run failed with `RETRIEVAL_EXECUTION_LEASE_LOST`. The list contains the records this key produced plus records produced by workflows, agents, MCP clients, and other API keys. A separate key for each tenant does not limit this list to that tenant\'s runs. Retrieval tests run in Dify are never listed. `source` is the only filter. Capture the `x-query-run-id` header of Run Query at query time to reach one run again. For how to read a run\'s chunks, conflicts, and missing chunks together, see Investigate an Answer. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'queryRecords.listConflicts': {
		riskLevel: 'read',
		description:
			'Lists every conflict recorded on the chunks a query run retrieved, one entry per conflict. Entries follow the order of the retrieved chunks, then conflict order within each chunk. An empty `data` with `truncated: false` means the run recorded no conflicts. Conflicts on a chunk that was deleted or is no longer readable are dropped, so this view under-reports once List Query Chunks shows that chunk as `unavailable`. That view reports `conflictCount` `0` for such a chunk, so it cannot recover the dropped total either. A conflict whose other chunk (`withNodeId`) is unavailable stays in this view, with `metadata.availability` `unavailable` and `metadata.unavailableReason` `evidence-unavailable`. For how to read a run\'s chunks, conflicts, and missing chunks together, see Investigate an Answer. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'queryRecords.listEvidence': {
		riskLevel: 'read',
		description:
			'Lists the chunks a query run retrieved, one entry per chunk, with its primary citation, scores, freshness, and text. Entries are in the order the run ranked them. An empty `data` with `truncated: false` means the run recorded no chunks. For how to read a run\'s chunks, conflicts, and missing chunks together, see Investigate an Answer. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'queryRecords.listMissing': {
		riskLevel: 'read',
		description:
			'Lists the chunks a query run expected but could not use, one entry per chunk. An empty `data` with `truncated: false` means the run recorded none. The entries carry the reason and the entry\'s metadata, not the missing text. To read the text, use Get Query Record and inspect `steps[].metadata.evidenceBundle.missingEvidence`. For how to read a run\'s chunks, conflicts, and missing chunks together, see Investigate an Answer. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'researchTasks.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a research task that has not finished and returns it with `stage` `canceled`. The record is kept and results already written stay readable with List Research Task Results. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'researchTasks.create': {
		riskLevel: 'destructive',
		description:
			'Creates a research task for a question and returns it with `stage` `queued`. The task then runs in the background. For the plan, create, poll, and read flow, see Run a Research Task. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'researchTasks.get': {
		riskLevel: 'read',
		description:
			'Returns the current state of a research task: `stage`, cost so far, limits, timestamps, and error details when it failed. Poll until `stage` is `completed`, `failed`, or `canceled`. The answer is not on this object. For the plan, create, poll, and read flow, see Run a Research Task. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'researchTasks.list': {
		riskLevel: 'read',
		description:
			'Lists the research tasks a knowledge base holds for the calling API key, newest first. Tasks created with another key, or from Dify, never appear. There is no stage or date filter. Keep the `id` from each Create Research Task response to follow the tasks that are still running. For the plan, create, poll, and read flow, see Run a Research Task. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'researchTasks.listPartials': {
		riskLevel: 'read',
		description:
			'Lists the results a research task has written so far, in ascending `sequence`. A task writes at most two results: a retrieval checkpoint when available, followed by a final result. Check the last result for `answer`. A task that stops early may have no results. For the plan, create, poll, and read flow, see Run a Research Task. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'researchTasks.plan': {
		riskLevel: 'read',
		description:
			'Estimates a research task without creating it. Returns the resolved retrieval depth and estimates of cost, latency, and work, including whether they fit the proposed budget. For the plan, create, poll, and read flow, see Run a Research Task. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'segments.create': {
		riskLevel: 'destructive',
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
		riskLevel: 'destructive',
		description:
			"Update a chunk's fields. The update re-triggers indexing for that chunk.",
	},
	'sourceRuns.cancel': {
		riskLevel: 'write',
		description:
			'Cancels a source run that has not finished and returns it. A canceled run stops before it updates the source\'s page list. Items it finished stay until the next sync, which removes any not on the page list. Documents of items left out of an import aren\'t deleted, unless the cancel came while they were being removed. A run that already ended `completed`, `zero_results`, or `canceled` comes back unchanged. For how to follow, retry, and cancel runs, see Follow Source Runs. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sourceRuns.get': {
		riskLevel: 'read',
		description:
			'Returns one source run. Use it to follow any run by ID, including crawl previews and imports from them, which List Sources does not show. A run that ends `completed` has imported or refreshed every item, indexed it, and made it active. The run waits up to 10 minutes for each document\'s indexing, and a document that takes longer fails it. After `failed`, read `failure`, then call Retry Source Run or start a new run with a new `Idempotency-Key`. For how to follow, retry, and cancel runs, see Follow Source Runs. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sourceRuns.importSelected': {
		riskLevel: 'destructive',
		description:
			'Imports pages from a crawl preview into documents and returns the same run, now queued to import. Poll Get Source Run with the same `id` until `state` is `completed`, `failed`, or `canceled`. The pages are imported from what the preview staged, without crawling again. When the run completes, these pages become the source\'s page list. Each import sets the whole list, so include every page you want the source to keep. For the preview-and-import flow, see Import Website Pages. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sourceRuns.list': {
		riskLevel: 'read',
		description:
			'Lists the knowledge base\'s source runs (syncs, crawl previews, and imports), including those started by a schedule or in Dify. Only runs of sources this key can read are listed. To follow a run you started, keep its `id` and call Get Source Run. For how to follow, retry, and cancel runs, see Follow Source Runs. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sourceRuns.listPreviewPages': {
		riskLevel: 'read',
		description:
			'Lists the pages a crawl preview found, with the `page_id` to pass to Import Selected Pages. Page content is not returned. Pages are ordered by `page_id`, not by their place on the site. While the preview is still `crawling`, the list is partial. For the preview-and-import flow, see Import Website Pages. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sourceRuns.retry': {
		riskLevel: 'destructive',
		description:
			'Runs a `failed` or `canceled` source run again from the start, under the same run ID, and returns it queued. Progress is reset, so an import fetches every item again and a sync starts over. A crawl preview whose pages were already selected imports them again without crawling. To repeat a canceled crawl preview or a failed Import Website Pages run, don\'t retry it: start a new preview or import with a new `Idempotency-Key`. No request body. For how to follow, retry, and cancel runs, see Follow Source Runs. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.create': {
		riskLevel: 'write',
		description:
			'Adds a source that reads through an existing connection, found with List Source Connections. Nothing is crawled or imported. Repeating a successful creation creates another source. Add a unique `metadata.client_request_id` and keep it until you receive the source ID. To fill the source, call Preview Website Crawl or Import Website Pages for a `web` source, or Import Source Items for a `connector` source. For the steps, see Add a Source. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.delete': {
		riskLevel: 'destructive',
		description:
			'Requests deletion of a source and returns the deletion job. For what happens to a deleted source\'s documents, see Delete Documents and Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.get': {
		riskLevel: 'read',
		description:
			'Returns one source as stored. `last_synced_at`, `sync_policy`, and `sync_workflow` are always `null` here. Read the schedule with Get Sync Policy, follow runs with Get Source Run or List Source Runs, and read `last_synced_at` from List Sources. Do not overwrite a List Sources result with this response. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.getSyncPolicy': {
		riskLevel: 'read',
		description:
			'Returns a source\'s sync schedule and the `revision` that Update Sync Policy needs. A source that has never had a schedule answers `404`, the same as an unknown source. If Get Source finds the source, send `0` as `expectedRevision` to set its first schedule. For the read-then-save flow, see Sync and Schedule Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.importItems': {
		riskLevel: 'destructive',
		description:
			"Imports online document pages or online drive files into a connector source and returns the run. Poll Get Source Run with its `id` until `state` is `completed`, `failed`, or `canceled`. The items replace the source's documents: once they are imported, documents of the source's items not in `items` are deleted. Send every item you want the source to keep. After a source's first completed import, an import can name only items from that import. A new item fails the run with `SOURCE_OPERATION_FAILED`, which retrying does not fix: add new items to the source in Dify. The source must be a `connector` source, and `kind` must match its `metadata.providerKind`. A source runs one sync, preview, or import at a time, so wait for its active run to end first. For the browse-and-import flow, see Import Online Documents and Drive Files. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'sources.importWebsite': {
		riskLevel: 'destructive',
		description:
			"Imports known URLs into a website source and returns the run. Poll Get Source Run with its `id` until `state` is `completed`, `failed`, or `canceled`. Each URL is crawled on its own, and importing starts once every URL has been crawled. A URL that returns no page fails the run before any page is imported, and the source's documents don't change. When the run completes, `sourceUrls` becomes the source's page list. Each import sets the whole list, so send every URL you want the source to keep. The source must be a `web` source. A source runs one sync, preview, or import at a time. Wait for its active run to end before starting another, and cancel a crawl preview you won't import. For both ways to import website pages, see Import Website Pages. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'sources.list': {
		riskLevel: 'read',
		description:
			'Lists the sources of a knowledge base in ascending source ID order, with each source\'s sync schedule, its last completed sync or import, and its current run, or its latest sync when none is running. A source leaves this listing as soon as its deletion is accepted. For how to start and follow a sync, see Sync and Schedule Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.listConnections': {
		riskLevel: 'read',
		description:
			'Lists the connections of this knowledge base, oldest first. Pass a connection\'s `id` as `connectionId` to Create Source to add a source that reads through it. The list holds a connection only after a source from that provider has been added to the knowledge base in Dify. To use a new provider, add its first source in Dify. Each knowledge base has its own connections. Pick one whose `status` is `active` and whose `provider_id` and `configuration` match the provider and credential you want. For the steps to add a source, see Add a Source. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.listFiles': {
		riskLevel: 'read',
		description:
			'Lists the buckets and files an online drive source can see at its provider. The source must be a `connector` source with `metadata.providerKind` of `online-drive`. To open a returned folder, pass its `id` as `prefix`. When a bucket\'s `is_truncated` is `true`, pass its `continuation_token` as `continuationToken` to read the next page. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.listPages': {
		riskLevel: 'read',
		description:
			'Lists the pages an online document source can see at its provider, grouped by provider workspace. The source must be a `connector` source with `metadata.providerKind` of `online-document`. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.previewCrawl': {
		riskLevel: 'destructive',
		description:
			"Crawls a website source and stages the pages it finds for you to choose from, without importing anything. Returns the run. Poll Get Source Run with its `id` until `state` is `preview_ready`, `zero_results`, `failed`, or `canceled`. Then list the pages with List Crawl Preview Pages and import the ones you want with Import Selected Pages. The source must be a `web` source. The number of pages crawled follows the source's crawl settings. A crawl that returns more than 1,000 pages fails, so narrow those settings first. A preview counts as the source's active run until you import from it or cancel it with Cancel Source Run, so cancel one you won't import. Wait for any other run on the source to end before starting a preview. For the preview-and-import flow, see Import Website Pages. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'sources.sync': {
		riskLevel: 'destructive',
		description:
			"Starts a sync of a source now and returns the run. Poll Get Source Run with its `id` until `state` is `completed`, `failed`, or `canceled`. What a sync does depends on the source type: - `web`: re-crawls the pages in the source's page list and re-indexes those that changed. A source with no page list yet re-crawls the whole site and imports the pages it finds. Documents whose page no longer comes back are deleted, unless the source's `metadata.remoteDeletionPolicy` is `retain`. - `connector`: refreshes the items the source imported. - `upload` and `object-storage`: the run completes without changes. A `disabled` source can be synced this way: `disabled` stops only scheduled syncs. A source runs one sync, preview, or import at a time. Wait for its active run to end before starting another, and cancel a crawl preview you won't import. For how to start and follow a sync, see Sync and Schedule Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'sources.testCredentials': {
		riskLevel: 'read',
		description:
			'Asks the data source provider to validate the source\'s credentials and reports the result. It changes nothing on the source. Only a source bound to an `active` connection can be tested. No request body. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.update': {
		riskLevel: 'destructive',
		description:
			'Updates a source\'s name, status, URI, metadata, or provider parameters, and can start a sync when the configuration changed. Send at least one of `name`, `status`, `uri`, `metadata`, or `providerParameters`. `expectedVersion` and `syncAfterUpdate` alone are rejected. For how to start and follow a sync, see Sync and Schedule Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'sources.updateSyncPolicy': {
		riskLevel: 'destructive',
		description:
			"Sets a source's sync schedule, replacing the previous one, and returns it. Saving does not start a sync. The first scheduled sync is due one interval after the update, and each later one an interval after the previous one was queued. To sync now, call Sync Source. After each import into the source finishes, save the schedule again with the source's new `version`. An import changes `version`, and a schedule still bound to the old one turns itself off at its next due time. To pause scheduled syncs without changing the schedule, set the source's `status` to `disabled` with Update Source. A sync that came due meanwhile runs when the source is set back to `active`. For the read-then-save flow, see Sync and Schedule Sources. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 \"Invalid Agent Knowledge Base service credential\".",
	},
	'spaceSettings.get': {
		riskLevel: 'read',
		description:
			'Returns the knowledge base\'s embedding model, retrieval settings, readiness, and the `revision` to send in Update Knowledge Base Settings. For when models can be set over the API, see Change Models or Retrieval Settings. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'spaceSettings.getMigration': {
		riskLevel: 'read',
		description:
			'Returns the progress of the migration that Update Knowledge Base Settings started when it answered `202`. Poll it until `run_state` is `succeeded`, `failed`, or `canceled`. Once it has `succeeded`, read the new settings and their `revision` with Get Knowledge Base Settings. For the update-and-poll flow, see Change Models or Retrieval Settings. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'spaceSettings.update': {
		riskLevel: 'destructive',
		description:
			'Changes the knowledge base\'s embedding model or retrieval settings. For setting models before and after content is indexed, see Change Models or Retrieval Settings. What happens depends on whether models are active yet: - Before the first document is indexed, the settings are stored as pending, and the call answers `200`. They are validated and take effect when the first document is indexed. Omitting `embedding` or `retrieval` leaves that group at its pending value. - Once models are active, the call returns `202` and the change runs as a migration. Poll Get Settings Migration with `migration.id` until it ends, then read the final settings. A change that needs no migration, such as resending the active embedding model, returns `200`. An embedding model change re-embeds every document. Retrieval changes, the reasoning model included, take effect without a rebuild: documents already indexed keep what the previous model built until you re-index them with Re-index Documents. Rules: - Send at least one of `embedding` or `retrieval`. Once models are active, send only one of them per call. - `retrieval` needs an enabled rerank model: send `rerank.enabled: true` and a `rerank.model` with it. - `retrieval` needs an embedding model, sent in the same call or stored earlier. Otherwise the call answers `409`. - `scoreThreshold.enabled: true` requires a `scoreThreshold.value`. Takes an Agent Knowledge Base (Beta) API key: a classic knowledge base key gets 401 "Invalid Agent Knowledge Base service credential".',
	},
	'tags.bind': {
		riskLevel: 'write',
		description:
			'Bind one or more tags to a knowledge base. A knowledge base can have multiple tags.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create a tag for organizing knowledge bases.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a knowledge base tag. Does not delete the knowledge bases that were tagged.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Returns all knowledge base tags in the workspace.',
	},
	'tags.listForKnowledgeBase': {
		riskLevel: 'read',
		description: 'Returns the tags bound to a knowledge base.',
	},
	'tags.unbind': {
		riskLevel: 'write',
		description: 'Remove one or more tags from a knowledge base.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Rename a knowledge base tag.',
	},
	'workflows.getRun': {
		riskLevel: 'read',
		description:
			"Get a single workflow run's status, inputs, outputs, and execution metrics. Available for Chatflow, Workflow apps. Takes a workflow app's key: a chat app's key gets 400 \"Please check if your app mode matches the right API route\".",
	},
	'workflows.listLogs': {
		riskLevel: 'read',
		description:
			"List past workflow runs with optional filters. Each entry is a run-level summary (status, token usage, step count, and timing), not a node-by-node execution log. For one run's status and outputs, use workflows.getRun. Node-level events come only from Dify's streaming routes (a streaming run, or Stream Workflow Events), which send Server-Sent Events and are not in this plugin; a finished run's node-level logs aren't available through the Service API. Available for Chatflow, Workflow apps.",
	},
	'workflows.run': {
		riskLevel: 'destructive',
		description:
			"Run the app's published workflow and return its outputs in one `blocking` response, the only mode here (Dify's `streaming` Server-Sent Events feed is not read by this plugin). Requires a published workflow. Available for Workflow apps.",
	},
	'workflows.runVersion': {
		riskLevel: 'destructive',
		description:
			'Run a specific published workflow version, identified by the `workflow_id` in the path. Request body and response match workflows.run, in `blocking` mode only; only the executed version differs. Available for Workflow apps.',
	},
	'workflows.stop': {
		riskLevel: 'write',
		description:
			"Stop a running workflow task. Only supported in `streaming` mode, or after a `blocking` call returns with the run paused. This plugin's own calls are blocking, so here it stops a paused run or a task a streaming client started. Available for Workflow apps.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof difyEndpointsNested>;
