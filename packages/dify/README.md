# @corsair-dev/dify

Run Dify apps (chat, completion and workflow), manage their conversations, annotations and files, and manage Dify knowledge bases: documents, chunks, metadata, tags, sources and research tasks.

## Install

```bash
pnpm add @corsair-dev/dify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.create` | `dify.api.annotations.create` | `write` | **Available for**: Chatflow, Chatbot, Legacy Agent apps. |
| `annotations.delete` | `dify.api.annotations.delete` | `destructive` | **Available for**: Chatflow, Chatbot, Legacy Agent apps. |
| `annotations.getReplyJobStatus` | `dify.api.annotations.getReplyJobStatus` | `read` | Get Annotation Reply Job Status. |
| `annotations.list` | `dify.api.annotations.list` | `read` | **Available for**: Chatflow, Chatbot, Legacy Agent apps. |
| `annotations.setReply` | `dify.api.annotations.setReply` | `write` | Configure Annotation Reply. |
| `annotations.update` | `dify.api.annotations.update` | `write` | **Available for**: Chatflow, Chatbot, Legacy Agent apps. |
| `app.getInfo` | `dify.api.app.getInfo` | `read` | **Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps. |
| `app.getMeta` | `dify.api.app.getMeta` | `read` | **Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps. |
| `app.getParameters` | `dify.api.app.getParameters` | `read` | **Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps. |
| `app.getWebAppSettings` | `dify.api.app.getWebAppSettings` | `read` | Get App WebApp Settings. |
| `audio.synthesize` | `dify.api.audio.synthesize` | `destructive` | Convert Text to Audio. |
| `audio.transcribe` | `dify.api.audio.transcribe` | `destructive` | Convert Audio to Text. |
| `chat.getSuggestedQuestions` | `dify.api.chat.getSuggestedQuestions` | `read` | Get Next Suggested Questions. |
| `chat.send` | `dify.api.chat.send` | `destructive` | **Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps. |
| `chat.stop` | `dify.api.chat.stop` | `write` | Stop Chat Message Generation. |
| `childChunks.create` | `dify.api.childChunks.create` | `write` | Create a child chunk under a parent chunk. Intended for documents that use the parent-child (`hierarchical_model`) chunking mode. |
| `childChunks.delete` | `dify.api.childChunks.delete` | `destructive` | Permanently delete a child chunk from its parent chunk. |
| `childChunks.list` | `dify.api.childChunks.list` | `read` | Returns a paginated list of child chunks under a specific parent chunk. |
| `childChunks.update` | `dify.api.childChunks.update` | `write` | Update the content of an existing child chunk. |
| `completions.create` | `dify.api.completions.create` | `destructive` | Send Completion Message. |
| `completions.stop` | `dify.api.completions.stop` | `write` | Stop Completion Message Generation. |
| `conversations.delete` | `dify.api.conversations.delete` | `destructive` | **Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps. |
| `conversations.list` | `dify.api.conversations.list` | `read` | **Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps. |
| `conversations.listVariables` | `dify.api.conversations.listVariables` | `read` | List Conversation Variables. |
| `conversations.rename` | `dify.api.conversations.rename` | `write` | **Available for**: Chatflow, Agent, Chatbot, Legacy Agent apps. |
| `conversations.updateVariable` | `dify.api.conversations.updateVariable` | `write` | Update Conversation Variable. |
| `deletionJobs.get` | `dify.api.deletionJobs.get` | `read` | Returns the progress of a deletion requested with [Delete Document](/en/api-reference/documents-and-chunks/delete-document), [Delete Document File](/en/api-reference/documents-and-chunks/delete-document-file), or [Delete Source](/en/api-reference/sources/delete-source), or of one file in [Delete Document Files in Batch](/en/api-reference/documents-and-chunks/delete-document-files-in-batch). Poll it until `run_state` is `completed` or `failed`. |
| `deletionJobs.getBatch` | `dify.api.deletionJobs.getBatch` | `read` | Returns a [Delete Document Files in Batch](/en/api-reference/documents-and-chunks/delete-document-files-in-batch) request with each file's outcome and the current state of each accepted file's deletion job. Only the API key that sent the batch can read it. |
| `documentFiles.delete` | `dify.api.documentFiles.delete` | `destructive` | Delete Document File. |
| `documentFiles.deleteMany` | `dify.api.documentFiles.deleteMany` | `destructive` | Delete Document Files in Batch. |
| `documentFiles.get` | `dify.api.documentFiles.get` | `read` | Returns one document file: the stored file behind a document, with its `version` and `parser_status`. |
| `documentFiles.getChunk` | `dify.api.documentFiles.getChunk` | `read` | Returns one chunk of one revision of a document. Takes the document ID from [List Documents](/en/api-reference/documents-and-chunks/list-documents), not the document file ID, plus the revision number and the chunk ID. |
| `documentFiles.getOutline` | `dify.api.documentFiles.getOutline` | `read` | Get Document Outline. |
| `documentFiles.list` | `dify.api.documentFiles.list` | `read` | Lists the document files stored in a knowledge base. Returns document file IDs, not document IDs. [List Documents](/en/api-reference/documents-and-chunks/list-documents) lists the documents. |
| `documentFiles.listChunks` | `dify.api.documentFiles.listChunks` | `read` | Lists the chunks of one revision of a document, ordered by chunk ID rather than by position. Takes the document ID from [List Documents](/en/api-reference/documents-and-chunks/list-documents), not the document file ID, plus the revision number. |
| `documentFiles.listRevisions` | `dify.api.documentFiles.listRevisions` | `read` | List Document Revisions. |
| `documentFiles.reindex` | `dify.api.documentFiles.reindex` | `write` | Queues an indexing task to rebuild each selected document's index from its current file. Returns a bulk task ID to follow the tasks together. |
| `documentFiles.resolve` | `dify.api.documentFiles.resolve` | `read` | Get Document by File. |
| `documentFiles.updateMetadata` | `dify.api.documentFiles.updateMetadata` | `write` | Update Document Metadata. |
| `documents.createFromFile` | `dify.api.documents.createFromFile` | `write` | Create Document by File. |
| `documents.createFromText` | `dify.api.documents.createFromText` | `write` | Create Document by Text. |
| `documents.delete` | `dify.api.documents.delete` | `destructive` | Permanently deletes a document and all its chunks from the knowledge base. |
| `documents.download` | `dify.api.documents.download` | `read` | Returns a signed URL for downloading a document's original uploaded file. |
| `documents.downloadZip` | `dify.api.documents.downloadZip` | `read` | Download Documents as ZIP. |
| `documents.get` | `dify.api.documents.get` | `read` | Returns detailed information for a single document. |
| `documents.getIndexingStatus` | `dify.api.documents.getIndexingStatus` | `read` | Get Document Indexing Status. |
| `documents.list` | `dify.api.documents.list` | `read` | Returns a paginated list of documents in a knowledge base. |
| `documents.update` | `dify.api.documents.update` | `write` | Updates a document by uploading a new file, then re-indexes it. This is the canonical endpoint for file-based document updates. Track progress with the returned `batch` ID via [Get Document Indexing Status](/en/api-reference/documents/get-document-indexing-status). |
| `documents.updateFromText` | `dify.api.documents.updateFromText` | `write` | Update Document by Text. |
| `documents.updateStatus` | `dify.api.documents.updateStatus` | `write` | Update Document Status in Batch. |
| `endUsers.get` | `dify.api.endUsers.get` | `read` | **Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps. |
| `feedback.list` | `dify.api.feedback.list` | `read` | **Available for**: Chatflow, Chatbot, Legacy Agent, Text Generator apps. |
| `feedback.submit` | `dify.api.feedback.submit` | `write` | Submit Message Feedback. |
| `files.preview` | `dify.api.files.preview` | `read` | **Available for**: Chatflow, Chatbot, Legacy Agent, Text Generator apps. |
| `files.upload` | `dify.api.files.upload` | `write` | **Available for**: Chatflow, Workflow, Agent, Chatbot, Legacy Agent, Text Generator apps. |
| `humanInput.getForm` | `dify.api.humanInput.getForm` | `read` | Get Human Input Form. |
| `humanInput.submitForm` | `dify.api.humanInput.submitForm` | `destructive` | Submit Human Input Form. |
| `indexingTasks.cancel` | `dify.api.indexingTasks.cancel` | `destructive` | Cancel Indexing Task. |
| `indexingTasks.get` | `dify.api.indexingTasks.get` | `read` | Returns the state of one indexing task: the job that turns one version of a document file into an active revision. |
| `indexingTasks.getBulk` | `dify.api.indexingTasks.getBulk` | `read` | Returns the progress of the indexing tasks in a bulk task. In this API a bulk task comes from [Re-index Documents](/en/api-reference/documents-and-chunks/re-index-documents), and only the API key that started it can read it. |
| `indexingTasks.getForDocument` | `dify.api.indexingTasks.getForDocument` | `read` | Get Document Indexing Task. |
| `indexingTasks.listBackground` | `dify.api.indexingTasks.listBackground` | `read` | List Background Tasks. |
| `indexingTasks.listForDocument` | `dify.api.indexingTasks.listForDocument` | `read` | List Document Indexing Tasks. |
| `indexingTasks.retry` | `dify.api.indexingTasks.retry` | `write` | Restarts an indexing task whose `run_state` is `failed` or `canceled` under the same task ID and returns the updated task. Poll [Get Indexing Task](/en/api-reference/indexing-tasks/get-indexing-task) with the same ID afterwards. |
| `knowledgeBases.create` | `dify.api.knowledgeBases.create` | `write` | Create an Empty Knowledge Base. |
| `knowledgeBases.delete` | `dify.api.knowledgeBases.delete` | `destructive` | Delete Knowledge Base. |
| `knowledgeBases.get` | `dify.api.knowledgeBases.get` | `read` | Returns detailed information about a knowledge base, including its embedding model, retrieval configuration, and document statistics. |
| `knowledgeBases.list` | `dify.api.knowledgeBases.list` | `read` | List Knowledge Bases. |
| `knowledgeBases.retrieve` | `dify.api.knowledgeBases.retrieve` | `read` | Retrieve Chunks from a Knowledge Base / Test Retrieval. |
| `knowledgeBases.update` | `dify.api.knowledgeBases.update` | `write` | Update Knowledge Base. |
| `logicalDocuments.delete` | `dify.api.logicalDocuments.delete` | `destructive` | Requests the deletion of a document and returns the deletion job. It removes the document, every revision, and the document files that only this document uses. Once the job completes, the document no longer counts toward the document quota. |
| `logicalDocuments.get` | `dify.api.logicalDocuments.get` | `read` | Returns one document: its status, custom metadata, `row_version`, active revision, and latest indexing task. |
| `logicalDocuments.list` | `dify.api.logicalDocuments.list` | `read` | Lists the documents in a knowledge base, oldest first, with each document's status, custom metadata, active revision, and latest indexing task. |
| `messages.list` | `dify.api.messages.list` | `read` | List Conversation Messages. |
| `metadata.create` | `dify.api.metadata.create` | `write` | Create Metadata Field. |
| `metadata.delete` | `dify.api.metadata.delete` | `destructive` | Delete Metadata Field. |
| `metadata.list` | `dify.api.metadata.list` | `read` | List Metadata Fields. |
| `metadata.listBuiltIn` | `dify.api.metadata.listBuiltIn` | `read` | Get Built-in Metadata Fields. |
| `metadata.toggleBuiltIn` | `dify.api.metadata.toggleBuiltIn` | `write` | Update Built-in Metadata Field. |
| `metadata.update` | `dify.api.metadata.update` | `write` | Update Metadata Field. |
| `metadata.updateDocuments` | `dify.api.metadata.updateDocuments` | `write` | Update Document Metadata in Batch. |
| `models.list` | `dify.api.models.list` | `read` | Get Available Models. |
| `pipeline.listDatasourcePlugins` | `dify.api.pipeline.listDatasourcePlugins` | `read` | List Datasource Plugins. |
| `pipeline.run` | `dify.api.pipeline.run` | `destructive` | Runs the full knowledge pipeline over one or more datasources. `response_mode` selects a streaming or blocking response. |
| `pipeline.uploadFile` | `dify.api.pipeline.uploadFile` | `write` | Upload Pipeline File. |
| `queryRecords.get` | `dify.api.queryRecords.get` | `read` | Returns one query record in full: the query, the retrieval depth, who ran it, and the pipeline steps in execution order with their metadata. The `query.generate` step's metadata embeds every retrieved chunk, so the response can be large (up to 2 MiB). |
| `queryRecords.list` | `dify.api.queryRecords.list` | `read` | Lists the query records of a knowledge base, newest first. Each [Run Query](/en/api-reference/queries/run-query) call saves a record once its stream opens, including a run that then fails, unless the client disconnected or the run failed with `RETRIEVAL_EXECUTION_LEASE_LOST`. |
| `queryRecords.listConflicts` | `dify.api.queryRecords.listConflicts` | `read` | List Query Conflicts. |
| `queryRecords.listEvidence` | `dify.api.queryRecords.listEvidence` | `read` | Lists the chunks a query run retrieved, one entry per chunk, with its primary citation, scores, freshness, and text. |
| `queryRecords.listMissing` | `dify.api.queryRecords.listMissing` | `read` | Lists the chunks a query run expected but could not use, one entry per chunk. An empty `data` with `truncated: false` means the run recorded none. |
| `researchTasks.cancel` | `dify.api.researchTasks.cancel` | `destructive` | Cancel Research Task. |
| `researchTasks.create` | `dify.api.researchTasks.create` | `destructive` | Create Research Task. |
| `researchTasks.get` | `dify.api.researchTasks.get` | `read` | Returns the current state of a research task: `stage`, cost so far, limits, timestamps, and error details when it failed. |
| `researchTasks.list` | `dify.api.researchTasks.list` | `read` | Lists the research tasks a knowledge base holds for the calling API key, newest first. |
| `researchTasks.listPartials` | `dify.api.researchTasks.listPartials` | `read` | List Research Task Results. |
| `researchTasks.plan` | `dify.api.researchTasks.plan` | `read` | Estimates a research task without creating it. Returns the resolved retrieval depth and estimates of cost, latency, and work, including whether they fit the proposed budget. |
| `segments.create` | `dify.api.segments.create` | `write` | Create one or more chunks within a document. |
| `segments.delete` | `dify.api.segments.delete` | `destructive` | Permanently delete a chunk from the document. |
| `segments.get` | `dify.api.segments.get` | `read` | Retrieve the full details of a single chunk. |
| `segments.list` | `dify.api.segments.list` | `read` | Returns a paginated list of chunks within a document, optionally filtered by keyword or indexing status. |
| `segments.update` | `dify.api.segments.update` | `write` | Update a chunk's fields. The update re-triggers indexing for that chunk. |
| `sourceRuns.cancel` | `dify.api.sourceRuns.cancel` | `write` | Cancels a source run that has not finished and returns it. |
| `sourceRuns.get` | `dify.api.sourceRuns.get` | `read` | Returns one source run. Use it to follow any run by ID, including crawl previews and imports from them, which [List Sources](/en/api-reference/sources/list-sources) does not show. |
| `sourceRuns.importSelected` | `dify.api.sourceRuns.importSelected` | `write` | Import Selected Pages. |
| `sourceRuns.list` | `dify.api.sourceRuns.list` | `read` | Lists the knowledge base's source runs (syncs, crawl previews, and imports), including those started by a schedule or in Dify. Only runs of sources this key can read are listed. |
| `sourceRuns.listPreviewPages` | `dify.api.sourceRuns.listPreviewPages` | `read` | List Crawl Preview Pages. |
| `sourceRuns.retry` | `dify.api.sourceRuns.retry` | `write` | Runs a `failed` or `canceled` source run again from the start, under the same run ID, and returns it queued. Progress is reset, so an import fetches every item again and a sync starts over. A crawl preview whose pages were already selected imports them again without crawling. |
| `sources.create` | `dify.api.sources.create` | `write` | Adds a source that reads through an existing connection, found with [List Source Connections](/en/api-reference/sources/list-source-connections). Nothing is crawled or imported. |
| `sources.delete` | `dify.api.sources.delete` | `destructive` | Requests deletion of a source and returns the deletion job. |
| `sources.get` | `dify.api.sources.get` | `read` | Returns one source as stored. |
| `sources.getSyncPolicy` | `dify.api.sources.getSyncPolicy` | `read` | Returns a source's sync schedule and the `revision` that [Update Sync Policy](/en/api-reference/sources/update-sync-policy) needs. |
| `sources.importItems` | `dify.api.sources.importItems` | `write` | Imports online document pages or online drive files into a connector source and returns the run. Poll [Get Source Run](/en/api-reference/source-syncs-and-imports/get-source-run) with its `id` until `state` is `completed`, `failed`, or `canceled`. |
| `sources.importWebsite` | `dify.api.sources.importWebsite` | `write` | Import Website Pages. |
| `sources.list` | `dify.api.sources.list` | `read` | Lists the sources of a knowledge base in ascending source ID order, with each source's sync schedule, its last completed sync or import, and its current run, or its latest sync when none is running. |
| `sources.listConnections` | `dify.api.sources.listConnections` | `read` | List Source Connections. |
| `sources.listFiles` | `dify.api.sources.listFiles` | `read` | Lists the buckets and files an online drive source can see at its provider. |
| `sources.listPages` | `dify.api.sources.listPages` | `read` | Lists the pages an online document source can see at its provider, grouped by provider workspace. . |
| `sources.previewCrawl` | `dify.api.sources.previewCrawl` | `write` | Preview Website Crawl. |
| `sources.sync` | `dify.api.sources.sync` | `write` | Starts a sync of a source now and returns the run. Poll [Get Source Run](/en/api-reference/source-syncs-and-imports/get-source-run) with its `id` until `state` is `completed`, `failed`, or `canceled`. |
| `sources.testCredentials` | `dify.api.sources.testCredentials` | `read` | Test Source Credentials. |
| `sources.update` | `dify.api.sources.update` | `write` | Updates a source's name, status, URI, metadata, or provider parameters, and can start a sync when the configuration changed. |
| `sources.updateSyncPolicy` | `dify.api.sources.updateSyncPolicy` | `write` | Sets a source's sync schedule, replacing the previous one, and returns it. |
| `spaceSettings.get` | `dify.api.spaceSettings.get` | `read` | Get Knowledge Base Settings. |
| `spaceSettings.getMigration` | `dify.api.spaceSettings.getMigration` | `read` | Get Settings Migration. |
| `spaceSettings.update` | `dify.api.spaceSettings.update` | `write` | Update Knowledge Base Settings. |
| `tags.bind` | `dify.api.tags.bind` | `write` | Bind one or more tags to a knowledge base. A knowledge base can have multiple tags. |
| `tags.create` | `dify.api.tags.create` | `write` | Create Knowledge Tag. |
| `tags.delete` | `dify.api.tags.delete` | `destructive` | Delete Knowledge Tag. |
| `tags.list` | `dify.api.tags.list` | `read` | Returns all knowledge base tags in the workspace. |
| `tags.listForKnowledgeBase` | `dify.api.tags.listForKnowledgeBase` | `read` | Get Knowledge Base Tags. |
| `tags.unbind` | `dify.api.tags.unbind` | `write` | Remove one or more tags from a knowledge base. |
| `tags.update` | `dify.api.tags.update` | `write` | Update Knowledge Tag. |
| `workflows.getRun` | `dify.api.workflows.getRun` | `read` | Get Workflow Run Detail. |
| `workflows.listLogs` | `dify.api.workflows.listLogs` | `read` | **Available for**: Chatflow, Workflow apps. |
| `workflows.run` | `dify.api.workflows.run` | `destructive` | **Available for**: Workflow apps. |
| `workflows.runVersion` | `dify.api.workflows.runVersion` | `destructive` | **Available for**: Workflow apps. |
| `workflows.stop` | `dify.api.workflows.stop` | `write` | **Available for**: Workflow apps. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dify

## License

Apache-2.0
