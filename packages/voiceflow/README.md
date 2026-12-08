# @corsair-dev/voiceflow

Build and run Voiceflow AI agents: projects, playbooks, workflows, tools, knowledge base documents, conversations, transcripts, evaluations, tests and analytics through the Voiceflow Platform API.

## Install

```bash
pnpm add @corsair-dev/voiceflow
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agent.addToolMessage` | `voiceflow.api.agent.addToolMessage` | `write` | Add agent tool message. |
| `agent.deleteToolMessage` | `voiceflow.api.agent.deleteToolMessage` | `destructive` | Delete agent tool message. |
| `agent.get` | `voiceflow.api.agent.get` | `read` | Returns the environment's agent: the global prompt, the instructions that route a turn, and the settings wrapping both. The prompt and instructions are plain Markdown strings, and each entry in the agent's playbook and workflow lists can carry a condition. |
| `agent.getInitializationWorkflow` | `voiceflow.api.agent.getInitializationWorkflow` | `read` | Get initialization workflow. |
| `agent.getInstructions` | `voiceflow.api.agent.getInstructions` | `read` | Read agent instructions. |
| `agent.getPrompt` | `voiceflow.api.agent.getPrompt` | `read` | Read the global prompt. |
| `agent.searchInstructions` | `voiceflow.api.agent.searchInstructions` | `read` | Search agent instructions. |
| `agent.searchPrompt` | `voiceflow.api.agent.searchPrompt` | `read` | Search the global prompt. |
| `agent.searchVoices` | `voiceflow.api.agent.searchVoices` | `read` | Search the ElevenLabs and Cartesia voice catalog. |
| `agent.setInitializationWorkflow` | `voiceflow.api.agent.setInitializationWorkflow` | `write` | Set initialization workflow. |
| `agent.update` | `voiceflow.api.agent.update` | `write` | Changes the agent that shapes every turn - its global prompt, its routing instructions, or its settings - in the environment named by the request. The prompt and instructions are sent as plain Markdown strings. |
| `agent.updateInstructions` | `voiceflow.api.agent.updateInstructions` | `write` | Patch agent instructions. |
| `agent.updatePrompt` | `voiceflow.api.agent.updatePrompt` | `write` | Patch the global prompt. |
| `agent.updatePronunciation` | `voiceflow.api.agent.updatePronunciation` | `write` | Patch pronunciation dictionary. |
| `agent.updateToolMessage` | `voiceflow.api.agent.updateToolMessage` | `write` | Update agent tool message. |
| `agent.updateVoices` | `voiceflow.api.agent.updateVoices` | `write` | Set the agent's default voice, or add, change or remove one language voice, from the voice catalog. |
| `analytics.queryApiToolUsage` | `voiceflow.api.analytics.queryApiToolUsage` | `read` | Query API tool usage. |
| `analytics.queryCallCount` | `voiceflow.api.analytics.queryCallCount` | `read` | Reports how many voice calls were placed, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take. |
| `analytics.queryCallDuration` | `voiceflow.api.analytics.queryCallDuration` | `read` | Reports how much time was spent on voice calls, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take. |
| `analytics.queryDailyTokenUsage` | `voiceflow.api.analytics.queryDailyTokenUsage` | `read` | Query daily token usage. |
| `analytics.queryFunctionUsage` | `voiceflow.api.analytics.queryFunctionUsage` | `read` | Query function usage. |
| `analytics.queryHourlyTokenUsageByOrganization` | `voiceflow.api.analytics.queryHourlyTokenUsageByOrganization` | `read` | Query hourly organization token usage. |
| `analytics.queryHourlyTokenUsageByProject` | `voiceflow.api.analytics.queryHourlyTokenUsageByProject` | `read` | Query hourly project token usage. |
| `analytics.queryIntegrationUsage` | `voiceflow.api.analytics.queryIntegrationUsage` | `read` | Query integration usage. |
| `analytics.queryIntentUsage` | `voiceflow.api.analytics.queryIntentUsage` | `read` | Reports how often each intent matched, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take. |
| `analytics.queryInteractionCountByWorkspace` | `voiceflow.api.analytics.queryInteractionCountByWorkspace` | `read` | Query workspace interaction count. |
| `analytics.queryInteractionsByProject` | `voiceflow.api.analytics.queryInteractionsByProject` | `read` | Query project interaction count. |
| `analytics.queryKnowledgeBaseDocumentUsage` | `voiceflow.api.analytics.queryKnowledgeBaseDocumentUsage` | `read` | Query knowledge base document usage. |
| `analytics.queryMcpToolUsage` | `voiceflow.api.analytics.queryMcpToolUsage` | `read` | Query MCP tool usage. |
| `analytics.queryObjectiveMetrics` | `voiceflow.api.analytics.queryObjectiveMetrics` | `read` | Query objective metrics. |
| `analytics.queryPlaybookUsage` | `voiceflow.api.analytics.queryPlaybookUsage` | `read` | Query playbook usage. |
| `analytics.queryPromptUsage` | `voiceflow.api.analytics.queryPromptUsage` | `read` | Reports how often each prompt was used, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take. |
| `analytics.queryTokenUsageByCategory` | `voiceflow.api.analytics.queryTokenUsageByCategory` | `read` | Query category token usage. |
| `analytics.queryTokenUsageByEntity` | `voiceflow.api.analytics.queryTokenUsageByEntity` | `read` | Query entity token usage. |
| `analytics.queryTokenUsageByOrganization` | `voiceflow.api.analytics.queryTokenUsageByOrganization` | `read` | Query organization token usage. |
| `analytics.queryTokenUsageByProject` | `voiceflow.api.analytics.queryTokenUsageByProject` | `read` | Query project token usage. |
| `analytics.queryTokenUsageByWorkspace` | `voiceflow.api.analytics.queryTokenUsageByWorkspace` | `read` | Query workspace token usage. |
| `analytics.queryTranscriptCost` | `voiceflow.api.analytics.queryTranscriptCost` | `read` | Query transcript cost. |
| `analytics.queryTranscriptCountByProject` | `voiceflow.api.analytics.queryTranscriptCountByProject` | `read` | Query project transcript count. |
| `analytics.queryTranscriptCountByWorkspace` | `voiceflow.api.analytics.queryTranscriptCountByWorkspace` | `read` | Query workspace transcript count. |
| `analytics.queryUniqueUserCount` | `voiceflow.api.analytics.queryUniqueUserCount` | `read` | Query unique user count. |
| `analytics.queryWorkflowUsage` | `voiceflow.api.analytics.queryWorkflowUsage` | `read` | Query workflow usage. |
| `apiTools.create` | `voiceflow.api.apiTools.create` | `write` | Adds an API tool to the environment, a saved HTTP request an agent can make. The URL, header values, and query parameter values are plain strings that reference the tool's inputs as {input_name}, and the response carries the ID that later calls address it by. |
| `apiTools.createMany` | `voiceflow.api.apiTools.createMany` | `write` | Create many API tools. |
| `apiTools.delete` | `voiceflow.api.apiTools.delete` | `destructive` | Deletes a single API tool by ID. An API tool is a saved HTTP request an agent can make. The response carries only a confirmation message, so refetch the API tools to see what is left. |
| `apiTools.execute` | `voiceflow.api.apiTools.execute` | `destructive` | Sends an API tool's saved request once, filling its input placeholders from the inputs in the body. The call stops at the tool's timeout or 18 seconds, whichever is shorter, and nothing is saved. |
| `apiTools.get` | `voiceflow.api.apiTools.get` | `read` | Returns a single API tool by ID, with the fields that define it. An API tool is a saved HTTP request an agent can make; its URL, header values, and query parameter values come back as plain strings. |
| `apiTools.getSchema` | `voiceflow.api.apiTools.getSchema` | `read` | Returns the input variables an API tool declares, which are the names the execute call needs a value for. Call it before executing so the request body has every input. |
| `apiTools.list` | `voiceflow.api.apiTools.list` | `read` | Returns every API tool in the environment. An API tool is a saved HTTP request an agent can make; its URL, header values, and query parameter values are plain strings that reference the tool's inputs as {input_name}. The call takes no paging parameters, so one request yields the whole set. |
| `apiTools.update` | `voiceflow.api.apiTools.update` | `write` | Changes an existing API tool in place, taking URL and header values as plain strings that reference the tool's inputs as {input_name}. The response lists any references that did not resolve; read the API tool again to see its new values. |
| `apiToolVariables.create` | `voiceflow.api.apiToolVariables.create` | `write` | Adds an API tool variable to its API tool, an input an API tool substitutes into its request. The response carries the ID that later calls address it by. |
| `apiToolVariables.createMany` | `voiceflow.api.apiToolVariables.createMany` | `write` | Create many variables. |
| `apiToolVariables.delete` | `voiceflow.api.apiToolVariables.delete` | `destructive` | Deletes a single API tool variable by ID. An API tool variable is an input an API tool substitutes into its request. The response carries only a confirmation message, so refetch the API tool variables to see what is left. |
| `apiToolVariables.get` | `voiceflow.api.apiToolVariables.get` | `read` | Returns a single API tool variable by ID, with the fields that define it. An API tool variable is an input an API tool substitutes into its request. |
| `apiToolVariables.list` | `voiceflow.api.apiToolVariables.list` | `read` | Returns every API tool variable in its API tool. An API tool variable is an input an API tool substitutes into its request. The call takes no paging parameters, so one request yields the whole set. |
| `apiToolVariables.update` | `voiceflow.api.apiToolVariables.update` | `write` | Changes an existing API tool variable in place. The response carries only a confirmation message, so refetch the API tool variable to read its new values. |
| `conversations.runScript` | `voiceflow.api.conversations.runScript` | `destructive` | Starts a fresh conversation against the agent, sends up to 10 messages in sequence, and condenses every turn into a short digest instead of full traces. Compile the environment first after an edit, because the script runs against the last compiled version. |
| `conversations.send` | `voiceflow.api.conversations.send` | `destructive` | Advances a conversation by one turn: the body carries the action to apply, and the response carries the traces the agent produced in reply. |
| `conversationState.delete` | `voiceflow.api.conversationState.delete` | `destructive` | Discards the stored state for one conversation, so the next turn on that `userID` begins from the start. The response carries only a confirmation message. |
| `conversationState.get` | `voiceflow.api.conversationState.get` | `read` | Returns the stored state for one conversation - where it stands and what its variables hold - addressed by the same `userID` used to run it. |
| `conversationState.update` | `voiceflow.api.conversationState.update` | `write` | Changes the stored state of a live conversation, which is how a caller seeds or corrects variables between turns without replaying the conversation. |
| `conversationState.updateVariables` | `voiceflow.api.conversationState.updateVariables` | `write` | Updates variables in the conversation state by merging with the properties in the request body. |
| `documentFolders.create` | `voiceflow.api.documentFolders.create` | `write` | Create document folder. |
| `documentFolders.delete` | `voiceflow.api.documentFolders.delete` | `destructive` | Delete document folder. |
| `documentFolders.list` | `voiceflow.api.documentFolders.list` | `read` | List document folders. |
| `documentFolders.update` | `voiceflow.api.documentFolders.update` | `write` | Update document folder. |
| `documents.createManagedSitemap` | `voiceflow.api.documents.createManagedSitemap` | `write` | Create managed sitemap. |
| `documents.createSitemap` | `voiceflow.api.documents.createSitemap` | `write` | Create documents from sitemap. |
| `documents.createTable` | `voiceflow.api.documents.createTable` | `write` | Create table document. |
| `documents.createText` | `voiceflow.api.documents.createText` | `write` | Create text document. |
| `documents.createUrl` | `voiceflow.api.documents.createUrl` | `write` | Adds a document to the knowledge base, a source the knowledge base retrieves from. The response carries the ID that later calls address it by. |
| `documents.delete` | `voiceflow.api.documents.delete` | `destructive` | Deletes a single document by ID. A document is a source the knowledge base retrieves from. The response carries only a confirmation message, so refetch the documents to see what is left. |
| `documents.get` | `voiceflow.api.documents.get` | `read` | Returns a single document by ID, with the fields that define it. A document is a source the knowledge base retrieves from. |
| `documents.list` | `voiceflow.api.documents.list` | `read` | Returns every document in the knowledge base. A document is a source the knowledge base retrieves from. The call takes no paging parameters, so one request yields the whole set. |
| `documents.listChanges` | `voiceflow.api.documents.listChanges` | `read` | List document changes. |
| `documents.previewSitemap` | `voiceflow.api.documents.previewSitemap` | `read` | Preview sitemap URLs. |
| `documents.update` | `voiceflow.api.documents.update` | `write` | Replace the complete content of a text or Markdown document, update metadata tags or move it to another Knowledge base folder in the selected Environment draft. Content isolation is workspace-gated. Replacing a document shared by another draft or published version can create a separate copy with a new ID. Read the response message, list documents again in that Environment to resolve its current ID, then Get document until status is SUCCESS. Set folderID to null to move the document to the top level. |
| `documents.updateManagedSitemap` | `voiceflow.api.documents.updateManagedSitemap` | `write` | Update managed sitemap. |
| `environments.auditWiring` | `voiceflow.api.environments.auditWiring` | `read` | Audit environment wiring. |
| `environments.clone` | `voiceflow.api.environments.clone` | `write` | Copies an environment into a new one under an alias you choose, giving somewhere to change the agent without touching the environment being cloned. |
| `environments.compile` | `voiceflow.api.environments.compile` | `write` | Rebuilds the environment’s runtime form from its current definition, which is what a conversation actually executes against. |
| `environments.delete` | `voiceflow.api.environments.delete` | `destructive` | Deletes a single environment by ID. An environment is one draft-and-published copy of the agent. The response carries only a confirmation message, so refetch the environments to see what is left. |
| `environments.diff` | `voiceflow.api.environments.diff` | `read` | Compare an environment's draft with its last publish. |
| `environments.export` | `voiceflow.api.environments.export` | `read` | Serializes the whole environment - its agent, playbooks, tools and knowledge base - into a single document you can archive or move to another project. Rich text comes back as plain strings with `{name}` references. |
| `environments.get` | `voiceflow.api.environments.get` | `read` | Returns a single environment by ID, with the fields that define it. An environment is one draft-and-published copy of the agent. |
| `environments.list` | `voiceflow.api.environments.list` | `read` | Returns every environment in the project. An environment is one draft-and-published copy of the agent. The call takes no paging parameters, so one request yields the whole set. |
| `environments.merge` | `voiceflow.api.environments.merge` | `destructive` | Folds the contents of one environment into another, so work done in a clone can be brought back to the environment it was cloned from. |
| `environments.publish` | `voiceflow.api.environments.publish` | `destructive` | Promotes the environment’s draft to its published version, which is the copy real traffic reaches. The request names the release so it can be told apart in the history. |
| `environments.searchText` | `voiceflow.api.environments.searchText` | `read` | Finds a word, phrase, ID or regular expression across the text of the whole environment and returns where each match is. Results are paged with limit and offset: pass the previous response's nextOffset as offset to get the next page. |
| `environments.update` | `voiceflow.api.environments.update` | `write` | Changes an existing environment in place. The response carries only a confirmation message, so refetch the environment to read its new values. |
| `environments.updateTrafficSplit` | `voiceflow.api.environments.updateTrafficSplit` | `destructive` | Update traffic split. |
| `evaluations.create` | `voiceflow.api.evaluations.create` | `write` | Adds a evaluation to the project, a criterion a model scores past conversations against. The response carries the ID that later calls address it by. |
| `evaluations.delete` | `voiceflow.api.evaluations.delete` | `destructive` | Deletes a single evaluation by ID. An evaluation is a criterion a model scores past conversations against. The response carries only a confirmation message, so refetch the evaluations to see what is left. |
| `evaluations.get` | `voiceflow.api.evaluations.get` | `read` | Returns a single evaluation by ID, with the fields that define it. An evaluation is a criterion a model scores past conversations against. |
| `evaluations.list` | `voiceflow.api.evaluations.list` | `read` | List all evaluations by project ID, without their judge prompts. |
| `evaluations.queueRuns` | `voiceflow.api.evaluations.queueRuns` | `destructive` | Queue evaluation runs. |
| `evaluations.run` | `voiceflow.api.evaluations.run` | `destructive` | Scores one finished conversation against an evaluation. The response carries the verdict together with the reasoning behind it, so a low score says why. |
| `evaluations.update` | `voiceflow.api.evaluations.update` | `write` | Changes an existing evaluation in place. The response carries only a confirmation message, so refetch the evaluation to read its new values. |
| `events.create` | `voiceflow.api.events.create` | `write` | Create event from Voiceflow. |
| `events.delete` | `voiceflow.api.events.delete` | `destructive` | Delete an event by ID. |
| `events.get` | `voiceflow.api.events.get` | `read` | Get event from Voiceflow. |
| `events.list` | `voiceflow.api.events.list` | `read` | List all events by project ID. |
| `events.update` | `voiceflow.api.events.update` | `write` | Update an event by ID. |
| `functionPaths.create` | `voiceflow.api.functionPaths.create` | `write` | Adds a function path to its function, one of the named exits a function can return through. The response carries the ID that later calls address it by. |
| `functionPaths.createMany` | `voiceflow.api.functionPaths.createMany` | `write` | Adds several function paths to its function in one request, each taking the fields the single-create call takes. The response carries the created function paths in the same shape the list call returns. |
| `functionPaths.delete` | `voiceflow.api.functionPaths.delete` | `destructive` | Deletes a single function path by ID. A function path is one of the named exits a function can return through. The response carries only a confirmation message, so refetch the function paths to see what is left. |
| `functionPaths.get` | `voiceflow.api.functionPaths.get` | `read` | Returns a single function path by ID, with the fields that define it. A function path is one of the named exits a function can return through. |
| `functionPaths.list` | `voiceflow.api.functionPaths.list` | `read` | Returns every function path in its function. A function path is one of the named exits a function can return through. The call takes no paging parameters, so one request yields the whole set. |
| `functionPaths.update` | `voiceflow.api.functionPaths.update` | `write` | Changes an existing function path in place. The response carries only a confirmation message, so refetch the function path to read its new values. |
| `functions.check` | `voiceflow.api.functions.check` | `destructive` | Run a function's saved code on test cases and compare the results. |
| `functions.create` | `voiceflow.api.functions.create` | `write` | Adds a function to the environment, custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. The response carries the ID that later calls address it by. |
| `functions.createMany` | `voiceflow.api.functions.createMany` | `write` | Create many functions. |
| `functions.delete` | `voiceflow.api.functions.delete` | `destructive` | Deletes a single function by ID. A function is custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. The response carries only a confirmation message, so refetch the functions to see what is left. |
| `functions.execute` | `voiceflow.api.functions.execute` | `destructive` | Runs the saved draft of a function once with the inputs in the body, without compiling the agent or starting a conversation. The run stops at the function's timeout or 18 seconds, whichever is shorter, and nothing is saved. |
| `functions.get` | `voiceflow.api.functions.get` | `read` | Returns a single function by ID, with the fields that define it. A function is custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. |
| `functions.getSchema` | `voiceflow.api.functions.getSchema` | `read` | Returns what a function takes and gives back: its input variables, its output variables, and its exit paths, read from the environment's draft. Call it before executing to learn the input names. |
| `functions.list` | `voiceflow.api.functions.list` | `read` | Returns every function in the environment. A function is custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. The call takes no paging parameters, so one request yields the whole set. |
| `functions.update` | `voiceflow.api.functions.update` | `write` | Changes an existing function in place. The response carries only a confirmation message, so refetch the function to read its new values. |
| `functionVariables.create` | `voiceflow.api.functionVariables.create` | `write` | Adds a function variable to its function, an input or output a function declares. The response carries the ID that later calls address it by. |
| `functionVariables.createMany` | `voiceflow.api.functionVariables.createMany` | `write` | Create many variables. |
| `functionVariables.delete` | `voiceflow.api.functionVariables.delete` | `destructive` | Deletes a single function variable by ID. A function variable is an input or output a function declares. The response carries only a confirmation message, so refetch the function variables to see what is left. |
| `functionVariables.get` | `voiceflow.api.functionVariables.get` | `read` | Returns a single function variable by ID, with the fields that define it. A function variable is an input or output a function declares. |
| `functionVariables.list` | `voiceflow.api.functionVariables.list` | `read` | Returns every function variable in its function. A function variable is an input or output a function declares. The call takes no paging parameters, so one request yields the whole set. |
| `functionVariables.update` | `voiceflow.api.functionVariables.update` | `write` | Changes an existing function variable in place. The response carries only a confirmation message, so refetch the function variable to read its new values. |
| `integrations.addTool` | `voiceflow.api.integrations.addTool` | `write` | Add integration tool. |
| `integrations.connect` | `voiceflow.api.integrations.connect` | `write` | Stores the credentials for one `api-key` integration on the project, in the shape that integration expects; `oauth` and `app` integrations connect through the Voiceflow UI instead. The response carries only a confirmation message, so refetch the integration list to see the connection. |
| `integrations.disconnect` | `voiceflow.api.integrations.disconnect` | `destructive` | Disconnect integration. |
| `integrations.execute` | `voiceflow.api.integrations.execute` | `destructive` | Execute integration tool. |
| `integrations.getSchema` | `voiceflow.api.integrations.getSchema` | `read` | Get integration tool schemas. |
| `integrations.list` | `voiceflow.api.integrations.list` | `read` | Returns the integrations a project can use and whether each is connected. `connectionType` says how credentials arrive: `api-key` ones connect through this API, `oauth` and `app` ones only through the Voiceflow UI. The call is unpaginated: it takes no paging parameters, so one request yields the whole set. |
| `knowledgeBase.query` | `voiceflow.api.knowledgeBase.query` | `destructive` | Query knowledge base. |
| `mcpServers.create` | `voiceflow.api.mcpServers.create` | `write` | Adds an MCP server to the environment, a registered Model Context Protocol server whose tools an agent can call. The URL and header values are plain strings that can reference a project secret as {secret_name}, and the response carries the ID that later calls address it by. |
| `mcpServers.delete` | `voiceflow.api.mcpServers.delete` | `destructive` | Deletes a single MCP server by ID. A MCP server is a registered Model Context Protocol server whose tools an agent can call. The response carries only a confirmation message, so refetch the MCP servers to see what is left. |
| `mcpServers.get` | `voiceflow.api.mcpServers.get` | `read` | Returns a single MCP server by ID, with the fields that define it. An MCP server is a registered Model Context Protocol server whose tools an agent can call; its header values read back as [redacted]. |
| `mcpServers.list` | `voiceflow.api.mcpServers.list` | `read` | Returns every MCP server in the environment. An MCP server is a registered Model Context Protocol server whose tools an agent can call; header values read back as [redacted]. The call takes no paging parameters, so one request yields the whole set. |
| `mcpServers.sync` | `voiceflow.api.mcpServers.sync` | `write` | Refreshes the stored list of tools an MCP server advertises, which is how MCP tools come to exist rather than being created by hand. |
| `mcpServers.update` | `voiceflow.api.mcpServers.update` | `write` | Changes an existing MCP server in place, taking URL and header values as plain strings that can reference a project secret as {secret_name}. The response lists any references that did not resolve; read the server again to see its new values. |
| `mcpTools.execute` | `voiceflow.api.mcpTools.execute` | `destructive` | Calls one MCP tool on its server with the arguments in the body, using the server's saved URL, headers, and authorization. No conversation is involved. |
| `mcpTools.get` | `voiceflow.api.mcpTools.get` | `read` | Returns a single MCP tool by ID, with the fields that define it. A MCP tool is a tool an MCP server advertises, populated by syncing the server rather than by hand. |
| `mcpTools.getSchema` | `voiceflow.api.mcpTools.getSchema` | `read` | Returns the arguments an MCP tool takes, both as a flat list of its top-level arguments and as its full JSON Schema. Call it before executing so the arguments match the tool's types. |
| `mcpTools.list` | `voiceflow.api.mcpTools.list` | `read` | Returns every MCP tool in its server. A MCP tool is a tool an MCP server advertises, populated by syncing the server rather than by hand. The call takes no paging parameters, so one request yields the whole set. |
| `messages.addVariant` | `voiceflow.api.messages.addVariant` | `write` | Adds another alternative text to an existing message, placed after the variants it already has. The runtime says one variant of a message, not all of them in turn. |
| `messages.create` | `voiceflow.api.messages.create` | `write` | Creates a message, which is a set of variants that say the same thing in different words, and returns it with its ID. The message belongs to nothing until a tool slot, workflow step, or reprompt holds its ID. |
| `messages.createMany` | `voiceflow.api.messages.createMany` | `write` | Create many messages. |
| `messages.delete` | `voiceflow.api.messages.delete` | `destructive` | Deletes a message and its variants. The call does not check which tool slot, step or reprompt holds the ID, so clear those owners first. The response carries only a confirmation message, so refetch the messages to see what is left. |
| `messages.deleteVariant` | `voiceflow.api.messages.deleteVariant` | `destructive` | Delete message variant. |
| `messages.get` | `voiceflow.api.messages.get` | `read` | Returns one message with all of its variants. A message is a set of alternative texts for one slot, and the runtime says one of them. |
| `messages.getMany` | `voiceflow.api.messages.getMany` | `read` | Reads several messages by ID in one call. An ID that matches no message in the environment is reported instead of failing the request. |
| `messages.update` | `voiceflow.api.messages.update` | `write` | Reorder message variants. |
| `messages.updateVariant` | `voiceflow.api.messages.updateVariant` | `write` | Update message variant. |
| `personas.create` | `voiceflow.api.personas.create` | `write` | Create a new persona. |
| `personas.delete` | `voiceflow.api.personas.delete` | `destructive` | Delete a persona by ID. |
| `personas.get` | `voiceflow.api.personas.get` | `read` | Get a persona by ID. |
| `personas.list` | `voiceflow.api.personas.list` | `read` | List all personas by project ID. |
| `personas.update` | `voiceflow.api.personas.update` | `write` | Update a persona by ID. |
| `phoneNumbers.assign` | `voiceflow.api.phoneNumbers.assign` | `write` | Points the voice side or the SMS side of a phone number at a project, optionally pinning an environment and a version. Only the side named by `target` changes, so moving a number that uses both sides takes one call per side. |
| `phoneNumbers.create` | `voiceflow.api.phoneNumbers.create` | `destructive` | Adds a phone number to a workspace, either by buying one through Voiceflow or by connecting a number you already own with its provider credentials. A new number is assigned to nothing and answers nothing until you assign it. |
| `phoneNumbers.delete` | `voiceflow.api.phoneNumbers.delete` | `destructive` | Removes a phone number from the workspace, so it stops answering calls and messages; unassign it instead to keep the number. The response carries only a confirmation message, so refetch the phone numbers to see what is left. |
| `phoneNumbers.get` | `voiceflow.api.phoneNumbers.get` | `read` | Returns one phone number with its provider and the targets each side answers as. The `phoneNumberID` is the ID Voiceflow gives the number, not the number itself. |
| `phoneNumbers.list` | `voiceflow.api.phoneNumbers.list` | `read` | Returns every phone number of one workspace in one response, or only those assigned to one project, each with the `voice` and `sms` targets it answers as. |
| `phoneNumbers.unassign` | `voiceflow.api.phoneNumbers.unassign` | `write` | Unassign phone number. |
| `phoneNumbers.update` | `voiceflow.api.phoneNumbers.update` | `write` | Renames a phone number. The name is a label shown in the workspace; it does not change the number, its provider, or where it routes. |
| `playbookPaths.create` | `voiceflow.api.playbookPaths.create` | `write` | Adds an exit path to a playbook; the model leaves the playbook through it when the path's description holds. Exit paths take effect when the playbook runs from a Playbook or Operator step in a workflow, where the new path appears as a port with no link. |
| `playbookPaths.delete` | `voiceflow.api.playbookPaths.delete` | `destructive` | Deletes one exit path from a playbook, together with its required variables. The response carries only a confirmation message, so refetch the playbook's paths to see what is left. |
| `playbookPaths.list` | `voiceflow.api.playbookPaths.list` | `read` | Returns every exit path of one playbook in one response. An exit path is a named way out of a playbook that the model takes when its exit condition holds, and workflows use its ID to link the path's port. |
| `playbookPaths.update` | `voiceflow.api.playbookPaths.update` | `write` | Changes the name, the exit condition, or both on an exit path. Workflow ports follow the path by ID, so links made on it stay in place. |
| `playbooks.addToolMessage` | `voiceflow.api.playbooks.addToolMessage` | `write` | Add playbook tool message. |
| `playbooks.create` | `voiceflow.api.playbooks.create` | `write` | Adds a playbook to the environment, a set of instructions that drives an agent toward a goal, calling tools as it needs them. The instructions are sent as a plain Markdown string, and the response carries the ID that later calls address the playbook by. |
| `playbooks.createMany` | `voiceflow.api.playbooks.createMany` | `write` | Create many playbooks. |
| `playbooks.delete` | `voiceflow.api.playbooks.delete` | `destructive` | Deletes a single playbook by ID. A playbook is a set of instructions that drives an agent toward a goal, calling tools as it needs them. The response carries only a confirmation message, so refetch the playbooks to see what is left. |
| `playbooks.deleteToolMessage` | `voiceflow.api.playbooks.deleteToolMessage` | `destructive` | Delete playbook tool message. |
| `playbooks.duplicate` | `voiceflow.api.playbooks.duplicate` | `write` | Copy a playbook with its exit paths, messages and every tool but a workflow tool. |
| `playbooks.get` | `voiceflow.api.playbooks.get` | `read` | Returns a single playbook by ID, with the fields that define it. A playbook is a set of instructions that drives an agent toward a goal, calling tools as it needs them, and its instructions come back as a plain Markdown string. |
| `playbooks.getInstructions` | `voiceflow.api.playbooks.getInstructions` | `read` | Read playbook instructions. |
| `playbooks.list` | `voiceflow.api.playbooks.list` | `read` | Returns every playbook in the environment. A playbook is a set of instructions that drives an agent toward a goal, calling tools as it needs them. The call takes no paging parameters, so one request yields the whole set, with each playbook's instructions as a plain Markdown string. |
| `playbooks.searchInstructions` | `voiceflow.api.playbooks.searchInstructions` | `read` | Search playbook instructions. |
| `playbooks.update` | `voiceflow.api.playbooks.update` | `write` | Changes an existing playbook in place, with its instructions sent as a plain Markdown string. The response lists any references or mentions that did not resolve; read the playbook again to see its new values. |
| `playbooks.updateInstructions` | `voiceflow.api.playbooks.updateInstructions` | `write` | Patch playbook instructions. |
| `playbooks.updateToolMessage` | `voiceflow.api.playbooks.updateToolMessage` | `write` | Update playbook tool message. |
| `projects.create` | `voiceflow.api.projects.create` | `write` | Adds a project to the workspace, the container that owns exactly one agent. The response carries the ID that later calls address it by. |
| `projects.delete` | `voiceflow.api.projects.delete` | `destructive` | Deletes a single project by ID. A project is the container that owns exactly one agent. The response carries only a confirmation message, so refetch the projects to see what is left. |
| `projects.get` | `voiceflow.api.projects.get` | `read` | Returns a single project by ID, with the fields that define it. A project is the container that owns exactly one agent. |
| `projects.list` | `voiceflow.api.projects.list` | `read` | Returns every project in the workspace. A project is the container that owns exactly one agent. The call takes no paging parameters, so one request yields the whole set. |
| `projects.update` | `voiceflow.api.projects.update` | `write` | Changes an existing project in place. The response carries only a confirmation message, so refetch the project to read its new values. |
| `prompts.create` | `voiceflow.api.prompts.create` | `write` | Creates a prompt, which is a system message plus optional model settings that a workflow step in prompt mode sends to the model. The prompt belongs to nothing until a step holds its ID. |
| `prompts.delete` | `voiceflow.api.prompts.delete` | `destructive` | Deletes a prompt and the messages it holds. The call does not check which workflow step or condition holds the ID, so confirm nothing uses it first. The response carries only a confirmation message, so refetch the prompts to see what is left. |
| `prompts.get` | `voiceflow.api.prompts.get` | `read` | Returns one prompt by ID. A prompt is the system text and model settings a workflow step in prompt mode sends to the model. |
| `prompts.getMany` | `voiceflow.api.prompts.getMany` | `read` | Reads several prompts by ID in one call. An ID that matches no prompt in the environment is reported instead of failing the request. |
| `prompts.update` | `voiceflow.api.prompts.update` | `write` | Changes a prompt's name, its system text, or its whole settings object, and edits it in place so the step that uses it keeps pointing at the same ID. The `settings` value you send replaces the stored one, and an empty object returns it to the project defaults. |
| `prompts.updateSettings` | `voiceflow.api.prompts.updateSettings` | `write` | Update prompt settings. |
| `secrets.create` | `voiceflow.api.secrets.create` | `write` | Creates a project secret, optionally with a value written to the `main` environment's published version and never read back. Names take letters, digits and underscores, because a `{secret_name}` token binds by name. Omit the value to leave a placeholder; MCP clients must. |
| `secrets.delete` | `voiceflow.api.secrets.delete` | `destructive` | Deletes a secret by ID, taking every value stored for it, on every version of every environment, with it. The response carries only a confirmation message, so refetch the secret list to see what is left. |
| `secrets.list` | `voiceflow.api.secrets.list` | `read` | Returns every secret on the project in one response, with its name, visibility and whether a value is stored, never the value. A tool field binds a secret by name in a `{secret_name}` token. |
| `secrets.listOverrides` | `voiceflow.api.secrets.listOverrides` | `read` | List secret overrides. |
| `secrets.setValue` | `voiceflow.api.secrets.setValue` | `write` | Sets a secret's value on one environment version. Without `environmentAlias` it writes `main`'s published version, or its draft when `versionVariant` is `draft`; with it, `versionVariant` names the version. The value is never read back; MCP clients cannot call this. |
| `testChecks.create` | `voiceflow.api.testChecks.create` | `write` | Adds a test check to its turn, one assertion about an agent turn, comparing the reply or the behaviour behind it. The response carries the ID that later calls address it by. |
| `testChecks.createMany` | `voiceflow.api.testChecks.createMany` | `write` | Adds several test checks to its turn in one request, each taking the fields the single-create call takes. The response carries the created test checks in the same shape the list call returns. |
| `testChecks.delete` | `voiceflow.api.testChecks.delete` | `destructive` | Deletes a single test check by ID. A test check is one assertion about an agent turn, comparing the reply or the behaviour behind it. The response carries only a confirmation message, so refetch the test checks to see what is left. |
| `testChecks.get` | `voiceflow.api.testChecks.get` | `read` | Returns a single test check by ID, with the fields that define it. A test check is one assertion about an agent turn, comparing the reply or the behaviour behind it. |
| `testChecks.list` | `voiceflow.api.testChecks.list` | `read` | Returns every test check in its turn. A test check is one assertion about an agent turn, comparing the reply or the behaviour behind it. The call takes no paging parameters, so one request yields the whole set. |
| `testChecks.update` | `voiceflow.api.testChecks.update` | `write` | Changes an existing test check in place. The response carries only a confirmation message, so refetch the test check to read its new values. |
| `testRuns.cancel` | `voiceflow.api.testRuns.cancel` | `write` | Stops test runs that have not finished, including queued runs, which are then no longer scheduled. The response names the runs it stopped, the ones that had already finished, and any IDs it could not find. |
| `testRuns.create` | `voiceflow.api.testRuns.create` | `destructive` | Adds a test run to the environment, one execution of a test, carrying how many of its checks passed. The response carries the ID that later calls address it by. |
| `testRuns.createMany` | `voiceflow.api.testRuns.createMany` | `destructive` | Adds several test runs to the environment in one request, each taking the fields the single-create call takes. The response carries the created test runs in the same shape the list call returns. |
| `testRuns.get` | `voiceflow.api.testRuns.get` | `read` | Returns a single test run by ID, with the fields that define it. A test run is one execution of a test, carrying how many of its checks passed. |
| `testRuns.queryLogs` | `voiceflow.api.testRuns.queryLogs` | `read` | Searches the log of one test run, filtering entries by kind, level, debug kind, turn or text, a page at a time. Each page also reports the log's total entry count and token use per model; send `nextOffset` back for the next page. |
| `testRuns.search` | `voiceflow.api.testRuns.search` | `read` | Finds past runs of a test, each carrying how many of its checks passed. The body takes `take` and `skip`, so results arrive a page at a time rather than all at once. |
| `testRuns.wait` | `voiceflow.api.testRuns.wait` | `read` | Wait until runs finish or the time is up. |
| `tests.create` | `voiceflow.api.tests.create` | `write` | Adds a test to the environment, a scripted conversation replayed against the agent. The response carries the ID that later calls address it by. |
| `tests.createMany` | `voiceflow.api.tests.createMany` | `write` | Adds several tests to the environment in one request, each taking the fields the single-create call takes. The response carries the created tests in the same shape the list call returns. |
| `tests.delete` | `voiceflow.api.tests.delete` | `destructive` | Deletes a single test by ID. A test is a scripted conversation replayed against the agent. The response carries only a confirmation message, so refetch the tests to see what is left. |
| `tests.get` | `voiceflow.api.tests.get` | `read` | Returns a single test by ID, with the fields that define it. A test is a scripted conversation replayed against the agent. |
| `tests.list` | `voiceflow.api.tests.list` | `read` | Returns every test in the environment. A test is a scripted conversation replayed against the agent. The call takes no paging parameters, so one request yields the whole set. |
| `tests.update` | `voiceflow.api.tests.update` | `write` | Changes an existing test in place. The response carries only a confirmation message, so refetch the test to read its new values. |
| `testTurns.create` | `voiceflow.api.testTurns.create` | `write` | Adds a test turn to its test, one side of a scripted conversation, either what the user says or the agent reply the checks assert on. The response carries the ID that later calls address it by. |
| `testTurns.createMany` | `voiceflow.api.testTurns.createMany` | `write` | Adds several test turns to its test in one request, each taking the fields the single-create call takes. The response carries the created test turns in the same shape the list call returns. |
| `testTurns.delete` | `voiceflow.api.testTurns.delete` | `destructive` | Deletes a single test turn by ID. A test turn is one side of a scripted conversation, either what the user says or the agent reply the checks assert on. The response carries only a confirmation message, so refetch the test turns to see what is left. |
| `testTurns.get` | `voiceflow.api.testTurns.get` | `read` | Returns a single test turn by ID, with the fields that define it. A test turn is one side of a scripted conversation, either what the user says or the agent reply the checks assert on. |
| `testTurns.list` | `voiceflow.api.testTurns.list` | `read` | Returns every test turn in its test. A test turn is one side of a scripted conversation, either what the user says or the agent reply the checks assert on. The call takes no paging parameters, so one request yields the whole set. |
| `testTurns.update` | `voiceflow.api.testTurns.update` | `write` | Changes an existing test turn in place. The response carries only a confirmation message, so refetch the test turn to read its new values. |
| `tools.create` | `voiceflow.api.tools.create` | `write` | Adds a tool to the environment, or gives the agent a workflow tool. A tool is something a playbook can call during a conversation. Message text and default input values are plain strings, and the response carries the ID that later calls address it by. |
| `tools.createMany` | `voiceflow.api.tools.createMany` | `write` | Adds several tools to the environment in one request, each taking the fields the single-create call takes, with message text and default input values as plain strings. The response carries the created tools in the same shape the list call returns. |
| `tools.delete` | `voiceflow.api.tools.delete` | `destructive` | Deletes a single tool by ID, including a workflow tool. A tool is something a playbook can call during a conversation. The response carries only a confirmation message, so refetch the tools to see what is left. |
| `tools.get` | `voiceflow.api.tools.get` | `read` | Returns a single tool by ID, including a workflow tool, with the fields that define it. A tool is something a playbook can call during a conversation. |
| `tools.list` | `voiceflow.api.tools.list` | `read` | Returns every tool in the environment, including workflow tools. A tool is something a playbook can call during a conversation. The call takes no paging parameters, so one request yields the whole set. |
| `tools.move` | `voiceflow.api.tools.move` | `write` | Move a tool attachment to the agent or to a playbook. It keeps its ID, its fields and its messages. |
| `tools.update` | `voiceflow.api.tools.update` | `write` | Changes an existing tool attachment in place, taking message text and default input values as plain strings. The response lists any references that did not resolve; read the tool again to see its new values. |
| `transcriptProperties.create` | `voiceflow.api.transcriptProperties.create` | `write` | Adds a transcript property to the project, a label you define once and then set on individual conversations. The response carries the ID that later calls address it by. |
| `transcriptProperties.delete` | `voiceflow.api.transcriptProperties.delete` | `destructive` | Deletes a single transcript property by ID. A transcript property is a label you define once and then set on individual conversations. The response carries only a confirmation message, so refetch the transcript properties to see what is left. |
| `transcriptProperties.get` | `voiceflow.api.transcriptProperties.get` | `read` | Returns a single transcript property by ID, with the fields that define it. A transcript property is a label you define once and then set on individual conversations. |
| `transcriptProperties.list` | `voiceflow.api.transcriptProperties.list` | `read` | Returns every transcript property in the project. A transcript property is a label you define once and then set on individual conversations. The call takes no paging parameters, so one request yields the whole set. |
| `transcriptProperties.setValue` | `voiceflow.api.transcriptProperties.setValue` | `write` | Sets a property’s value on one conversation. Defining the property and setting it are separate calls, so the definition is reused across every transcript that carries it. |
| `transcriptProperties.update` | `voiceflow.api.transcriptProperties.update` | `write` | Changes an existing transcript property in place. The response carries only a confirmation message, so refetch the transcript property to read its new values. |
| `transcripts.get` | `voiceflow.api.transcripts.get` | `read` | Get a transcript by ID, in the chosen view. |
| `transcripts.grep` | `voiceflow.api.transcripts.grep` | `read` | Find a pattern in the dialogue of many transcripts. |
| `transcripts.listFiles` | `voiceflow.api.transcripts.listFiles` | `read` | List transcript files. |
| `transcripts.queryLogs` | `voiceflow.api.transcripts.queryLogs` | `read` | Query transcript logs. |
| `transcripts.search` | `voiceflow.api.transcripts.search` | `read` | Search transcripts by project ID, one compact row per transcript. |
| `variables.create` | `voiceflow.api.variables.create` | `write` | Adds a variable to the project, a named slot of project state an agent can read and write. The name takes letters, digits and underscores only, up to 64 characters, and must not already be used by a variable or entity in the environment. The response carries the ID that later calls address it by. |
| `variables.createMany` | `voiceflow.api.variables.createMany` | `write` | Create many variables. |
| `variables.delete` | `voiceflow.api.variables.delete` | `destructive` | Deletes a single variable by ID. A variable is a named slot of project state an agent can read and write. The response carries only a confirmation message, so refetch the variables to see what is left. |
| `variables.get` | `voiceflow.api.variables.get` | `read` | Returns a single variable by ID, with the fields that define it. A variable is a named slot of project state an agent can read and write. |
| `variables.list` | `voiceflow.api.variables.list` | `read` | Returns every variable in the project. A variable is a named slot of project state an agent can read and write. The call takes no paging parameters, so one request yields the whole set. |
| `variables.update` | `voiceflow.api.variables.update` | `write` | Changes an existing variable in place. Send `name` only when renaming, because a new name must use letters, digits and underscores and be unused by any variable or entity in the environment. The response carries only a confirmation message, so refetch the variable to read its new values. |
| `widget.get` | `voiceflow.api.widget.get` | `read` | Returns the widget configuration stored on the environment's draft version: which surface the embed runs and the settings of each surface. Visitors see the published version, so this can differ from the live site until the environment is published. |
| `widget.getSnippet` | `voiceflow.api.widget.getSnippet` | `read` | Returns the script tag that embeds the chat widget on a website, filled in for this project and environment, to place before each page's closing body tag. |
| `widget.update` | `voiceflow.api.widget.update` | `write` | Changes the widget configuration on the environment's draft version, such as its surface, colors, launcher, disclaimers, or approved domains. The change reaches visitors once the environment is published. |
| `workflows.addActions` | `voiceflow.api.workflows.addActions` | `write` | Adds port actions to one exit of a step. They run in order when the conversation leaves through that exit, before the path reaches the next block. Add 1 to 10 at a time, and send the exit's current action IDs as `expectedActions`. |
| `workflows.addBlocks` | `voiceflow.api.workflows.addBlocks` | `write` | Creates up to 20 blocks with their steps in one write, links them to each other and to existing blocks, and can link existing ports to them. The server places the new blocks, so the request carries no coordinates. |
| `workflows.addBranch` | `voiceflow.api.workflows.addBranch` | `write` | Gives a Condition, Buttons, Card, Carousel, Code or Crew step one more way out. When you send `to`, the call also links the new branch to a block. |
| `workflows.arrangeBlocks` | `voiceflow.api.workflows.arrangeBlocks` | `write` | Arrange workflow blocks. |
| `workflows.create` | `voiceflow.api.workflows.create` | `write` | Builds a whole workflow in one request, including its blocks, steps, branches and the links between blocks. The new workflow is not reachable by the agent until you add it to the agent's workflows and write a routing rule for it. |
| `workflows.createBlock` | `voiceflow.api.workflows.createBlock` | `write` | Adds a block of 1 to 20 steps to an existing workflow, placed next to `placement.afterBlockID`. When you send `from`, the call also links that port to the new block and replaces the block that port led to. If other edits keep changing the workflow while the call saves, it returns 409 and writes nothing. |
| `workflows.delete` | `voiceflow.api.workflows.delete` | `destructive` | Removes the workflow from the environment. The agent's routing can still name it, so check the agent's rules. The response carries only a confirmation message, so refetch the workflows to see what is left. |
| `workflows.deleteBlock` | `voiceflow.api.workflows.deleteBlock` | `destructive` | Delete workflow block. |
| `workflows.deleteBranch` | `voiceflow.api.workflows.deleteBranch` | `destructive` | Delete workflow branch. |
| `workflows.deleteStep` | `voiceflow.api.workflows.deleteStep` | `destructive` | Delete workflow step. |
| `workflows.duplicate` | `voiceflow.api.workflows.duplicate` | `write` | Copies a workflow under the name you give. The copy gets its own copies of the messages, prompts, playbooks and Operator agents its steps use, while block and step IDs stay the same. |
| `workflows.get` | `voiceflow.api.workflows.get` | `read` | Reads a workflow as blocks of steps, each with its kind, content and links. Messages and prompts appear as IDs, not their text. Read it before any edit to get the block and step IDs. |
| `workflows.getRaw` | `voiceflow.api.workflows.getRaw` | `read` | Returns the workflow's canvas nodes as they are stored, with real coordinates, as a map keyed by node ID. Pass blockIDs to narrow the read to some blocks; it is larger than the standard workflow read, so use it only when that read cannot answer. |
| `workflows.getStep` | `voiceflow.api.workflows.getStep` | `read` | Reads a single step without fetching the whole workflow. An action ID from an exit's actions reads the same way. |
| `workflows.insertStep` | `voiceflow.api.workflows.insertStep` | `write` | Insert workflow step. |
| `workflows.link` | `voiceflow.api.workflows.link` | `write` | Wires an exit of a step to a block, replacing whatever the port led to before. If other edits keep changing the workflow while the call saves, it returns 409 and writes nothing; read the workflow again and resend. |
| `workflows.linkMany` | `voiceflow.api.workflows.linkMany` | `write` | Points up to 50 ports at blocks in one write. Every link is checked before anything is saved, and they save together; a port that led elsewhere now leads to the new block and keeps its actions. |
| `workflows.list` | `voiceflow.api.workflows.list` | `read` | Returns a page of the environment's workflows with the IDs the other workflow operations take. A workflow is a graph of blocks and steps the agent can run; send `nextCursor` as `cursor` for the next page. |
| `workflows.reorderActions` | `voiceflow.api.workflows.reorderActions` | `write` | Reorder port actions. |
| `workflows.replaceAction` | `voiceflow.api.workflows.replaceAction` | `write` | Replaces one action on a block exit with a new action of any kind, keeping its place in the run order. The new action gets a new ID, and an action that ends the path drops the link the exit had. |
| `workflows.splitBlock` | `voiceflow.api.workflows.splitBlock` | `write` | Split workflow block. |
| `workflows.unlink` | `voiceflow.api.workflows.unlink` | `destructive` | Disconnects an exit so the path stops there. No step or block is deleted, and any actions on the exit stay. |
| `workflows.update` | `voiceflow.api.workflows.update` | `write` | Changes a workflow's name, description or folder. It does not edit blocks or steps; use the block and step operations for that. |
| `workflows.updateBlock` | `voiceflow.api.workflows.updateBlock` | `write` | Changes a block's name or color. Its steps and links stay as they are. |
| `workflows.updateBranch` | `voiceflow.api.workflows.updateBranch` | `write` | Update workflow branch. |
| `workflows.updateStep` | `voiceflow.api.workflows.updateStep` | `write` | Update workflow step. |
| `workspaces.create` | `voiceflow.api.workspaces.create` | `write` | Adds a workspace to the account, the container that groups projects and the people who work on them. The response carries the ID that later calls address it by. |
| `workspaces.delete` | `voiceflow.api.workspaces.delete` | `destructive` | Deletes a single workspace by ID. A workspace is the container that groups projects and the people who work on them. The response carries only a confirmation message, so refetch the workspaces to see what is left. |
| `workspaces.get` | `voiceflow.api.workspaces.get` | `read` | Returns a single workspace by ID, with the fields that define it. A workspace is the container that groups projects and the people who work on them. |
| `workspaces.list` | `voiceflow.api.workspaces.list` | `read` | Returns every workspace in the account. A workspace is the container that groups projects and the people who work on them. The call takes no paging parameters, so one request yields the whole set. |
| `workspaces.update` | `voiceflow.api.workspaces.update` | `write` | Changes an existing workspace in place. The response carries only a confirmation message, so refetch the workspace to read its new values. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 14 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/voiceflow

## License

Apache-2.0
