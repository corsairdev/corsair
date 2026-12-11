// Generated from Dart's OpenAPI spec (https://app.dartai.com/api/v0/public/schema/,
// fetched 2026-12-11); dart-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DartJsonValue =
	| null
	| boolean
	| number
	| string
	| DartJsonValue[]
	| { [key: string]: DartJsonValue | undefined };

export const DART_OPERATION_IDS = [
	'account.getCurrent',
	'agents.create',
	'agents.delete',
	'agents.get',
	'agents.list',
	'agents.update',
	'comments.create',
	'comments.list',
	'dartboards.get',
	'docs.create',
	'docs.delete',
	'docs.get',
	'docs.list',
	'docs.update',
	'docs.updateText',
	'folders.get',
	'helpCenter.search',
	'skills.create',
	'skills.delete',
	'skills.get',
	'skills.getByTitle',
	'skills.list',
	'skills.update',
	'tasks.addAttachmentFromUrl',
	'tasks.addTimeTracking',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.move',
	'tasks.update',
	'tasks.updateDescription',
	'views.get',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workspace.getConfig',
] as const;

export type DartOperationId = (typeof DART_OPERATION_IDS)[number];

export type DartAgentCreateInput = {
	/** The display name of the new agent. */
	name: string;
	/** How the agent runs when triggered. */
	executionMode?: DartAgentExecutionModeInput;
	/** Instructions-mode configuration. */
	instructions?: DartAgentInstructionsInput;
	/** Forwarding-mode configuration. Include url to apply this configuration; other forwarding fields are ignored without it. Providing url replaces the configuration: omitted headers become empty, and omitted body and responseKey become empty strings. */
	forwarding?: DartAgentForwardingInput;
	/** Local-mode configuration. */
	local?: DartAgentLocalInput;
};

/** * `Instructions` - INSTRUCTIONS * `Forwarding` - FORWARDING * `Local` - LOCAL * `None` - NONE */
export type DartAgentExecutionModeInput =
	| 'Instructions'
	| 'Forwarding'
	| 'Local'
	| 'None';

export type DartAgentForwardingInput = {
	/** The URL to call when the agent is triggered. */
	url?: string;
	/** Headers to include with the forwarding request. */
	headers?: Record<string, string>;
	/** The JSON body template for the forwarding request. */
	body?: string;
	/** The JSON response key to use as the agent's comment. */
	responseKey?: string;
};

export type DartAgentInstructionsInput = {
	/** The agent's instructions in markdown format. */
	markdown?: string;
	/** The model used by instructions agents. */
	model?: DartAiModelInput;
	/** The thinking level used by instructions agents. */
	thinkingLevel?: DartAiThinkingLevelInput;
	/** Whether web access is enabled for instructions agents. */
	webEnabled?: boolean;
};

export type DartAgentLocalInput = {
	/** The local agent type used by local agents. */
	agent?: DartLocalAgentInput;
};

export type DartAgentUpdateInput = {
	/** The new display name for the agent. */
	name?: string;
	/** How the agent runs when triggered. */
	executionMode?: DartAgentExecutionModeInput;
	/** Instructions-mode configuration. */
	instructions?: DartAgentInstructionsInput;
	/** Forwarding-mode configuration. Include url to apply this configuration; other forwarding fields are ignored without it. Providing url replaces the configuration: omitted headers become empty, and omitted body and responseKey become empty strings. */
	forwarding?: DartAgentForwardingInput;
	/** Local-mode configuration. */
	local?: DartAgentLocalInput;
};

/** * `auto` - AUTO * `gpt-6.2-astra` - GPT_6_2_ASTRA * `gpt-6.2-sol` - GPT_6_2_SOL * `gpt-6-luna` - GPT_6_LUNA * `claude-fable-5-2` - CLAUDE_FABLE_5_2 * `claude-opus-5-5` - CLAUDE_OPUS_5_5 * `claude-sonnet-5-5` - CLAUDE_SONNET_5_5 * `gemini-4-carbon` - GEMINI_4_CARBON * `gemini-4-hydrogen` -… */
export type DartAiModelInput =
	| 'auto'
	| 'gpt-6.2-astra'
	| 'gpt-6.2-sol'
	| 'gpt-6-luna'
	| 'claude-fable-5-2'
	| 'claude-opus-5-5'
	| 'claude-sonnet-5-5'
	| 'gemini-4-carbon'
	| 'gemini-4-hydrogen'
	| 'gemini-4-neon'
	| 'grok-4.7'
	| 'grok-4.20'
	| 'muse-wonder-1.0'
	| 'muse-spark-1.3'
	| 'global.amazon.nova-2-lite-v1:0'
	| 'us.amazon.nova-pro-v1:0'
	| 'command-a-plus-05-2026'
	| 'command-a-03-2025';

/** * `none` - NONE * `low` - LOW * `medium` - MEDIUM * `high` - HIGH * `xhigh` - XHIGH */
export type DartAiThinkingLevelInput =
	| 'none'
	| 'low'
	| 'medium'
	| 'high'
	| 'xhigh';

export type DartCommentCreateInput = {
	/** The universal, unique ID of the parent comment, if any. */
	parentId?: string;
	/** The universal, unique ID of the task that the comment is associated with. */
	taskId: string;
	/** The full content of the comment, which can include markdown formatting. */
	text: string;
};

export type DartDocCreateInput = {
	/** The title, which is a short description of the doc. */
	title: string;
	/** The full title of the folder, which is a project or list of docs. */
	folder?: string;
	/** The full content of the doc, which can include markdown formatting. */
	text?: string;
};

export type DartDocUpdateInput = {
	/** The title, which is a short description of the doc. */
	title?: string;
	/** The full title of the folder, which is a project or list of docs. */
	folder?: string;
	/** The full content of the doc, which can include markdown formatting. */
	text?: string;
};

/** * `task.created` - TASK_CREATED * `task.deleted` - TASK_DELETED * `task.updated` - TASK_UPDATED * `task.status_updated` - TASK_STATUS_UPDATED * `task.assignees_updated` - TASK_ASSIGNEES_UPDATED * `doc.created` - DOC_CREATED * `doc.deleted` - DOC_DELETED * `doc.updated` - DOC_UPDATED *… */
export type DartEventKindsEnumInput =
	| 'task.created'
	| 'task.deleted'
	| 'task.updated'
	| 'task.status_updated'
	| 'task.assignees_updated'
	| 'doc.created'
	| 'doc.deleted'
	| 'doc.updated'
	| 'comment.created';

/** * `agy` - AGY * `claude` - CLAUDE * `codex` - CODEX * `copilot` - COPILOT * `cursor` - CURSOR * `devin` - DEVIN * `gemini` - GEMINI * `grok` - GROK * `muse` - MUSE * `opencode` - OPENCODE * `prime-agent` - PRIME_AGENT * `vibe` - VIBE */
export type DartLocalAgentInput =
	| 'agy'
	| 'claude'
	| 'codex'
	| 'copilot'
	| 'cursor'
	| 'devin'
	| 'gemini'
	| 'grok'
	| 'muse'
	| 'opencode'
	| 'prime-agent'
	| 'vibe';

/** * `Critical` - CRITICAL * `High` - HIGH * `Medium` - MEDIUM * `Low` - LOW */
export type DartPriorityInput = 'Critical' | 'High' | 'Medium' | 'Low';

export type DartSkillCreateInput = {
	/** The title of the skill, describing the task type. */
	title: string;
	/** User-defined instructions for performing this skill in markdown format. */
	promptMarkdown: string;
};

export type DartSkillUpdateInput = {
	/** The title of the skill, describing the task type. */
	title?: string;
	/** User-defined instructions for performing this skill in markdown format. */
	promptMarkdown?: string;
};

export type DartTaskCreateInput = {
	/** The title, which is a short description of what needs to be done. */
	title: string;
	/** The universal, unique ID of the parent task. This can be null. These tasks have a parent-child relationship where the current task is the child and this task ID corresponds to the parent. Subtasks inherit context from their parent and are typically smaller units of work. */
	parentId?: DartTaskIdInput | null;
	/** The full title of the dartboard, which is a project or list of tasks. */
	dartboard?: string;
	/** The title of the type of the task. */
	type?: string;
	/** The status from the list of available statuses. */
	status?: string;
	/** A longer description of the task, which can include markdown formatting. */
	description?: string;
	/** Names or emails replacing all assignees for a workspace allowing multiple assignees. An empty array clears them. */
	assignees?: Array<string> | null;
	/** The assignee's name or email for a workspace using a single assignee. Null clears the assignee. */
	assignee?: string | null;
	/** Names or emails replacing all reviewers for a workspace allowing multiple reviewers. An empty array clears them. */
	reviewers?: Array<string> | null;
	/** The reviewer's name or email for a workspace using a single reviewer. Null clears the reviewer. */
	reviewer?: string | null;
	/** Tag titles replacing all task tags. An empty array clears them. Unknown titles create new tags; use / for nested tags. */
	tags?: Array<string>;
	/** The priority, which is a string that can be one of the specified options. This is used to sort tasks and determine which tasks should be done first. */
	priority?: DartPriorityInput | null;
	/** The start date, which is a date that the task should be started by in ISO format, like YYYY-MM-DD. */
	startAt?: string | null;
	/** The due date, which is a date that the task should be completed by in ISO format, like YYYY-MM-DD. */
	dueAt?: string | null;
	/** The size, which represents the amount of work that needs to be done. This is used to determine how long the task will take to complete. */
	size?: (string | number) | null;
	/** Custom properties as a dict mapping the exact, case-sensitive name values from workspace config customProperties to values. These are generated keys, not display titles or IDs (e.g., {"customCheckboxProperty": true, "customTextProperty": "Some text"}). */
	customProperties?: Record<
		string,
		| boolean
		| Array<string | null>
		| null
		| string
		| null
		| Array<string>
		| number
		| null
		| string
	> | null;
	/** The relationships associated with the task. */
	taskRelationships?: DartTaskRelationshipsInput | null;
};

/** The universal, unique ID of the task. */
export type DartTaskIdInput = string;

export type DartTaskRelationshipsInput = {
	/** Array of task IDs that are subtasks of this task. These tasks have a parent-child relationship where this task is the parent. Subtasks inherit context from their parent and are typically smaller units of work. */
	subtaskIds?: Array<DartTaskIdInput>;
	/** Array of task IDs that block this task from being completed. These are dependencies that must be resolved/completed before this task can proceed. The blocking tasks have priority over this task. */
	blockerIds?: Array<DartTaskIdInput>;
	/** Array of task IDs that are blocked by this task. This task must be completed before the blocked tasks can proceed. This task is a dependency for the blocked tasks and has priority over them. */
	blockingIds?: Array<DartTaskIdInput>;
	/** Array of task IDs that are duplicates of this task. These represent the same work item and should typically be consolidated to avoid duplicate effort. Only one of the duplicates should be completed. */
	duplicateIds?: Array<DartTaskIdInput>;
	/** Array of task IDs that are related to this task. These tasks have some contextual relationship but no direct dependency. They may share similar goals, components, or be part of the same feature/epic. */
	relatedIds?: Array<DartTaskIdInput>;
} | null;

export type DartTaskUpdateInput = {
	/** The title, which is a short description of what needs to be done. */
	title?: string;
	/** The universal, unique ID of the parent task. This can be null. These tasks have a parent-child relationship where the current task is the child and this task ID corresponds to the parent. Subtasks inherit context from their parent and are typically smaller units of work. */
	parentId?: DartTaskIdInput | null;
	/** The full title of the dartboard, which is a project or list of tasks. */
	dartboard?: string;
	/** The title of the type of the task. */
	type?: string;
	/** The status from the list of available statuses. */
	status?: string;
	/** A longer description of the task, which can include markdown formatting. */
	description?: string;
	/** Names or emails replacing all assignees for a workspace allowing multiple assignees. An empty array clears them. */
	assignees?: Array<string> | null;
	/** The assignee's name or email for a workspace using a single assignee. Null clears the assignee. */
	assignee?: string | null;
	/** Names or emails replacing all reviewers for a workspace allowing multiple reviewers. An empty array clears them. */
	reviewers?: Array<string> | null;
	/** The reviewer's name or email for a workspace using a single reviewer. Null clears the reviewer. */
	reviewer?: string | null;
	/** Tag titles replacing all task tags. An empty array clears them. Unknown titles create new tags; use / for nested tags. */
	tags?: Array<string>;
	/** The priority, which is a string that can be one of the specified options. This is used to sort tasks and determine which tasks should be done first. */
	priority?: DartPriorityInput | null;
	/** The start date, which is a date that the task should be started by in ISO format, like YYYY-MM-DD. */
	startAt?: string | null;
	/** The due date, which is a date that the task should be completed by in ISO format, like YYYY-MM-DD. */
	dueAt?: string | null;
	/** The size, which represents the amount of work that needs to be done. This is used to determine how long the task will take to complete. */
	size?: (string | number) | null;
	/** Custom properties as a dict mapping the exact, case-sensitive name values from workspace config customProperties to values. These are generated keys, not display titles or IDs (e.g., {"customCheckboxProperty": true, "customTextProperty": "Some text"}). Only supplied properties change. Null… */
	customProperties?: Record<
		string,
		| boolean
		| Array<string | null>
		| null
		| string
		| null
		| Array<string>
		| number
		| null
		| string
	> | null;
	/** The relationships associated with the task. */
	taskRelationships?: DartTaskRelationshipsInput | null;
};

export type DartTextUpdateInput = {
	/** The kind of update. "replace" swaps oldText for newText. "insert_before" and "insert_after" insert newText immediately before or after anchorText. "delete" removes oldText. */
	type: DartTextUpdateKindInput;
	/** The exact text to find. Required for "replace" and "delete". */
	oldText?: string;
	/** The exact text to find as an insertion anchor. Required for "insert_before" and "insert_after". */
	anchorText?: string;
	/** The text to insert. Required for "replace", "insert_before", and "insert_after". */
	newText?: string;
	/** Which occurrence of oldText or anchorText to act on, 1-indexed. When omitted, the search text must be unique in the current content. */
	occurrence?: number;
};

/** * `replace` - REPLACE * `insert_before` - INSERT_BEFORE * `insert_after` - INSERT_AFTER * `delete` - DELETE */
export type DartTextUpdateKindInput =
	| 'replace'
	| 'insert_before'
	| 'insert_after'
	| 'delete';

export type DartWebhookCreateInput = {
	enabled?: boolean;
	/** The webhook title. */
	title?: string;
	/** The URL that webhook events will be sent to. */
	url: string;
	/** The event kinds that will trigger the webhook. */
	eventKinds: Array<DartEventKindsEnumInput>;
};

export type DartWebhookUpdateInput = {
	enabled?: boolean;
	/** The webhook title. */
	title?: string;
	/** The URL that webhook events will be sent to. */
	url?: string;
	/** The event kinds that will trigger the webhook. */
	eventKinds?: Array<DartEventKindsEnumInput>;
};

export type DartAgent = {
	/** The unique ID of the agent. */
	id?: DartAgentId | null;
	/** The display name of the agent. */
	name?: string | null;
	/** Whether the agent is currently enabled. */
	enabled?: boolean | null;
	/** How the agent runs when triggered. */
	executionMode?: DartAgentExecutionMode | null;
	/** Instructions-mode configuration. */
	instructions?: DartAgentInstructions | null;
	/** Forwarding-mode configuration. Include url to apply this configuration; other forwarding fields are ignored without it. Providing url replaces the configuration: omitted headers become empty, and omitted body and responseKey become empty strings. */
	forwarding?: DartAgentForwarding | null;
	/** Local-mode configuration. */
	local?: DartAgentLocal | null;
};

/** * `Instructions` - INSTRUCTIONS * `Forwarding` - FORWARDING * `Local` - LOCAL * `None` - NONE */
export type DartAgentExecutionMode = string;

export type DartAgentForwarding = {
	/** The URL to call when the agent is triggered. */
	url?: string | null;
	/** Headers to include with the forwarding request. */
	headers?: Record<string, string> | null;
	/** The JSON body template for the forwarding request. */
	body?: string | null;
	/** The JSON response key to use as the agent's comment. */
	responseKey?: string | null;
};

/** The universal, unique ID of the agent. */
export type DartAgentId = string;

export type DartAgentInstructions = {
	/** The agent's instructions in markdown format. */
	markdown?: string | null;
	/** The model used by instructions agents. */
	model?: DartAiModel | null;
	/** The thinking level used by instructions agents. */
	thinkingLevel?: DartAiThinkingLevel | null;
	/** Whether web access is enabled for instructions agents. */
	webEnabled?: boolean | null;
};

export type DartAgentLocal = {
	/** The local agent type used by local agents. */
	agent?: DartLocalAgent | null;
};

/** * `auto` - AUTO * `gpt-6.2-astra` - GPT_6_2_ASTRA * `gpt-6.2-sol` - GPT_6_2_SOL * `gpt-6-luna` - GPT_6_LUNA * `claude-fable-5-2` - CLAUDE_FABLE_5_2 * `claude-opus-5-5` - CLAUDE_OPUS_5_5 * `claude-sonnet-5-5` - CLAUDE_SONNET_5_5 * `gemini-4-carbon` - GEMINI_4_CARBON * `gemini-4-hydrogen` -… */
export type DartAiModel = string;

/** * `none` - NONE * `low` - LOW * `medium` - MEDIUM * `high` - HIGH * `xhigh` - XHIGH */
export type DartAiThinkingLevel = string;

export type DartAttachment = {
	/** The name of the attachment. */
	name?: string | null;
	/** The link to access the attachment. */
	url?: string | null;
	/** The MIME type of the attachment */
	kind?: string | null;
};

export type DartAuthenticatedUser = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
};

export type DartComment = {
	id?: DartCommentId | null;
	/** The universal, unique ID of the parent comment, if any. */
	parentId?: string | null;
	/** The URL that can be used to open the comment in the Dart web UI. */
	htmlUrl?: string | null;
	/** The name or email of the user that authored the comment. */
	author?: string | null;
	/** The universal, unique ID of the task that the comment is associated with. */
	taskId?: string | null;
	/** The full content of the comment, which can include markdown formatting. */
	text?: string | null;
};

/** The universal, unique ID of the comment. */
export type DartCommentId = string;

/** This concise doc serializer is going to be used in docs listing view only. */
export type DartConciseDoc = {
	id?: DartDocId | null;
	/** The URL that can be used to open the doc in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of the doc. */
	title?: string | null;
	/** The full title of the folder, which is a project or list of docs. */
	folder?: string | null;
};

/** This concise task serializer is going to be used in tasks listing view only. */
export type DartConciseTask = {
	id?: DartTaskId | null;
	/** The URL that can be used to open the task in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of what needs to be done. */
	title?: string | null;
	/** The universal, unique ID of the parent task. This can be null. These tasks have a parent-child relationship where the current task is the child and this task ID corresponds to the parent. Subtasks inherit context from their parent and are typically smaller units of work. */
	parentId?: DartTaskId | null;
	/** The full title of the dartboard, which is a project or list of tasks. */
	dartboard?: string | null;
	/** The title of the type of the task. */
	type?: string | null;
	/** The status from the list of available statuses. */
	status?: string | null;
	/** Names or emails replacing all assignees for a workspace allowing multiple assignees. An empty array clears them. */
	assignees?: Array<string> | null;
	/** The assignee's name or email for a workspace using a single assignee. Null clears the assignee. */
	assignee?: string | null;
	/** Names or emails replacing all reviewers for a workspace allowing multiple reviewers. An empty array clears them. */
	reviewers?: Array<string> | null;
	/** The reviewer's name or email for a workspace using a single reviewer. Null clears the reviewer. */
	reviewer?: string | null;
	/** Tag titles replacing all task tags. An empty array clears them. Unknown titles create new tags; use / for nested tags. */
	tags?: Array<string> | null;
	/** The priority, which is a string that can be one of the specified options. This is used to sort tasks and determine which tasks should be done first. */
	priority?: DartPriority | null;
	/** The start date, which is a date that the task should be started by in ISO format, like YYYY-MM-DD. */
	startAt?: string | null;
	/** The due date, which is a date that the task should be completed by in ISO format, like YYYY-MM-DD. */
	dueAt?: string | null;
	/** The size, which represents the amount of work that needs to be done. This is used to determine how long the task will take to complete. */
	size?: (string | number) | null;
	/** The time tracking, which is a string that indicates the amount of time spent on the task in hh:mm:ss format (or an empty string if no time has been tracked). */
	timeTracking?: string | null;
	/** Custom properties as a dict mapping the exact, case-sensitive name values from workspace config customProperties to values. These are generated keys, not display titles or IDs (e.g., {"customCheckboxProperty": true, "customTextProperty": "Some text"}). */
	customProperties?: Record<
		string,
		| boolean
		| Array<string | null>
		| null
		| string
		| null
		| Array<string>
		| number
		| null
		| string
	> | null;
	/** The name or email (moniker) of the user that created the task. */
	createdBy?: string | null;
	/** The date and time when the task was created in ISO format. */
	createdAt?: string | null;
	/** The name or email (moniker) of the user that last updated the task. */
	updatedBy?: string | null;
	/** The date and time when the task was last updated in ISO format. */
	updatedAt?: string | null;
	/** The date and time when the task was completed in ISO format. Null if the task is not completed. */
	completedAt?: string | null;
};

export type DartDartboard = {
	id?: DartDartboardId | null;
	/** The URL that can be used to open the dartboard in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of the dartboard. */
	title?: string | null;
	/** The description, which is a longer description of the dartboard. */
	description?: string | null;
};

/** The universal, unique ID of the dartboard. */
export type DartDartboardId = string;

export type DartDoc = {
	id?: DartDocId | null;
	/** The URL that can be used to open the doc in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of the doc. */
	title?: string | null;
	/** The full title of the folder, which is a project or list of docs. */
	folder?: string | null;
	/** The full content of the doc, which can include markdown formatting. */
	text?: string | null;
};

/** The universal, unique ID of the doc. */
export type DartDocId = string;

/** * `task.created` - TASK_CREATED * `task.deleted` - TASK_DELETED * `task.updated` - TASK_UPDATED * `task.status_updated` - TASK_STATUS_UPDATED * `task.assignees_updated` - TASK_ASSIGNEES_UPDATED * `doc.created` - DOC_CREATED * `doc.deleted` - DOC_DELETED * `doc.updated` - DOC_UPDATED *… */
export type DartEventKindsEnum = string;

export type DartFolder = {
	id?: DartFolderId | null;
	/** The URL that can be used to open the folder in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of the folder. */
	title?: string | null;
	/** The description, which is a longer description of the folder. */
	description?: string | null;
};

/** The universal, unique ID of the folder. */
export type DartFolderId = string;

export type DartHelpCenterArticle = {
	url?: string | null;
	title?: string | null;
	description?: string | null;
};

/** * `agy` - AGY * `claude` - CLAUDE * `codex` - CODEX * `copilot` - COPILOT * `cursor` - CURSOR * `devin` - DEVIN * `gemini` - GEMINI * `grok` - GROK * `muse` - MUSE * `opencode` - OPENCODE * `prime-agent` - PRIME_AGENT * `vibe` - VIBE */
export type DartLocalAgent = string;

export type DartMe = {
	isLoggedIn?: boolean | null;
	user?: DartAuthenticatedUser | null;
};

export type DartPaginatedAgentList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DartAgent> | null;
	meta?: {
		/** Whether default filters or ordering were applied to the response. */
		defaultsApplied?: boolean | null;
		/** The default filters that were applied automatically, if any. */
		appliedDefaultFilters?: Record<string, string> | null;
		/** The default ordering fields that were applied automatically, if any. */
		appliedDefaultSorts?: Array<string> | null;
		/** Guidance on how to disable or override default filters and ordering. */
		instructions?: string | null;
	} | null;
};

export type DartPaginatedCommentList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DartComment> | null;
	meta?: {
		/** Whether default filters or ordering were applied to the response. */
		defaultsApplied?: boolean | null;
		/** The default filters that were applied automatically, if any. */
		appliedDefaultFilters?: Record<string, string> | null;
		/** The default ordering fields that were applied automatically, if any. */
		appliedDefaultSorts?: Array<string> | null;
		/** Guidance on how to disable or override default filters and ordering. */
		instructions?: string | null;
	} | null;
};

export type DartPaginatedConciseDocList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DartConciseDoc> | null;
	meta?: {
		/** Whether default filters or ordering were applied to the response. */
		defaultsApplied?: boolean | null;
		/** The default filters that were applied automatically, if any. */
		appliedDefaultFilters?: Record<string, string> | null;
		/** The default ordering fields that were applied automatically, if any. */
		appliedDefaultSorts?: Array<string> | null;
		/** Guidance on how to disable or override default filters and ordering. */
		instructions?: string | null;
	} | null;
};

export type DartPaginatedConciseTaskList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DartConciseTask> | null;
	meta?: {
		/** Whether default filters or ordering were applied to the response. */
		defaultsApplied?: boolean | null;
		/** The default filters that were applied automatically, if any. */
		appliedDefaultFilters?: Record<string, string> | null;
		/** The default ordering fields that were applied automatically, if any. */
		appliedDefaultSorts?: Array<string> | null;
		/** Guidance on how to disable or override default filters and ordering. */
		instructions?: string | null;
	} | null;
};

export type DartPaginatedSkillList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DartSkill> | null;
	meta?: {
		/** Whether default filters or ordering were applied to the response. */
		defaultsApplied?: boolean | null;
		/** The default filters that were applied automatically, if any. */
		appliedDefaultFilters?: Record<string, string> | null;
		/** The default ordering fields that were applied automatically, if any. */
		appliedDefaultSorts?: Array<string> | null;
		/** Guidance on how to disable or override default filters and ordering. */
		instructions?: string | null;
	} | null;
};

export type DartPaginatedWebhookList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DartWebhook> | null;
	meta?: {
		/** Whether default filters or ordering were applied to the response. */
		defaultsApplied?: boolean | null;
		/** The default filters that were applied automatically, if any. */
		appliedDefaultFilters?: Record<string, string> | null;
		/** The default ordering fields that were applied automatically, if any. */
		appliedDefaultSorts?: Array<string> | null;
		/** Guidance on how to disable or override default filters and ordering. */
		instructions?: string | null;
	} | null;
};

/** * `Critical` - CRITICAL * `High` - HIGH * `Medium` - MEDIUM * `Low` - LOW */
export type DartPriority = string;

export type DartSkill = {
	id?: DartSkillId | null;
	/** The title of the skill, describing the task type. */
	title?: string | null;
	/** User-defined instructions for performing this skill in markdown format. */
	promptMarkdown?: string | null;
	/** Attachments linked to the skill, including their accessible URLs. */
	attachments?: Array<DartAttachment> | null;
};

/** The universal, unique ID of the skill. */
export type DartSkillId = string;

export type DartTask = {
	id?: DartTaskId | null;
	/** The URL that can be used to open the task in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of what needs to be done. */
	title?: string | null;
	/** The universal, unique ID of the parent task. This can be null. These tasks have a parent-child relationship where the current task is the child and this task ID corresponds to the parent. Subtasks inherit context from their parent and are typically smaller units of work. */
	parentId?: DartTaskId | null;
	/** The full title of the dartboard, which is a project or list of tasks. */
	dartboard?: string | null;
	/** The title of the type of the task. */
	type?: string | null;
	/** The status from the list of available statuses. */
	status?: string | null;
	/** A longer description of the task, which can include markdown formatting. */
	description?: string | null;
	/** Names or emails replacing all assignees for a workspace allowing multiple assignees. An empty array clears them. */
	assignees?: Array<string> | null;
	/** The assignee's name or email for a workspace using a single assignee. Null clears the assignee. */
	assignee?: string | null;
	/** Names or emails replacing all reviewers for a workspace allowing multiple reviewers. An empty array clears them. */
	reviewers?: Array<string> | null;
	/** The reviewer's name or email for a workspace using a single reviewer. Null clears the reviewer. */
	reviewer?: string | null;
	/** Tag titles replacing all task tags. An empty array clears them. Unknown titles create new tags; use / for nested tags. */
	tags?: Array<string> | null;
	/** The priority, which is a string that can be one of the specified options. This is used to sort tasks and determine which tasks should be done first. */
	priority?: DartPriority | null;
	/** The start date, which is a date that the task should be started by in ISO format, like YYYY-MM-DD. */
	startAt?: string | null;
	/** The due date, which is a date that the task should be completed by in ISO format, like YYYY-MM-DD. */
	dueAt?: string | null;
	/** The size, which represents the amount of work that needs to be done. This is used to determine how long the task will take to complete. */
	size?: (string | number) | null;
	/** The time tracking, which is a string that indicates the amount of time spent on the task in hh:mm:ss format (or an empty string if no time has been tracked). */
	timeTracking?: string | null;
	/** The attachments, which is a list of attachments that are associated with the task. */
	attachments?: Array<DartAttachment> | null;
	/** Custom properties as a dict mapping the exact, case-sensitive name values from workspace config customProperties to values. These are generated keys, not display titles or IDs (e.g., {"customCheckboxProperty": true, "customTextProperty": "Some text"}). */
	customProperties?: Record<
		string,
		| boolean
		| Array<string | null>
		| null
		| string
		| null
		| Array<string>
		| number
		| null
		| string
	> | null;
	/** The relationships associated with the task. */
	taskRelationships?: DartTaskRelationships | null;
	/** The name or email (moniker) of the user that created the task. */
	createdBy?: string | null;
	/** The date and time when the task was created in ISO format. */
	createdAt?: string | null;
	/** The name or email (moniker) of the user that last updated the task. */
	updatedBy?: string | null;
	/** The date and time when the task was last updated in ISO format. */
	updatedAt?: string | null;
	/** The date and time when the task was completed in ISO format. Null if the task is not completed. */
	completedAt?: string | null;
};

/** The universal, unique ID of the task. */
export type DartTaskId = string;

export type DartTaskRelationships = {
	/** Array of task IDs that are subtasks of this task. These tasks have a parent-child relationship where this task is the parent. Subtasks inherit context from their parent and are typically smaller units of work. */
	subtaskIds?: Array<DartTaskId> | null;
	/** Array of task IDs that block this task from being completed. These are dependencies that must be resolved/completed before this task can proceed. The blocking tasks have priority over this task. */
	blockerIds?: Array<DartTaskId> | null;
	/** Array of task IDs that are blocked by this task. This task must be completed before the blocked tasks can proceed. This task is a dependency for the blocked tasks and has priority over them. */
	blockingIds?: Array<DartTaskId> | null;
	/** Array of task IDs that are duplicates of this task. These represent the same work item and should typically be consolidated to avoid duplicate effort. Only one of the duplicates should be completed. */
	duplicateIds?: Array<DartTaskId> | null;
	/** Array of task IDs that are related to this task. These tasks have some contextual relationship but no direct dependency. They may share similar goals, components, or be part of the same feature/epic. */
	relatedIds?: Array<DartTaskId> | null;
} | null;

export type DartUser = {
	name?: string | null;
	email?: string | null;
};

export type DartUserSpaceConfiguration = {
	today?: string | null;
	user?: DartUser | null;
	dartboards?: Array<string> | null;
	folders?: Array<string> | null;
	types?: Array<string> | null;
	statuses?: Array<string> | null;
	assignees?: Array<DartUser> | null;
	tags?: Array<string> | null;
	priorities?: Array<string> | null;
	sizes?: (string | Array<string | number>) | null;
	skills?: Array<string> | null;
	customProperties?: Array<
		| {
				name?: string | null;
				type?: string | null;
		  }
		| {
				name?: string | null;
				type?: string | null;
				isRange?: boolean | null;
		  }
		| {
				name?: string | null;
				type?: string | null;
				options?: Array<string> | null;
		  }
		| {
				name?: string | null;
				type?: string | null;
				format?: string | null;
		  }
		| {
				name?: string | null;
				type?: string | null;
				statuses?: Array<string> | null;
		  }
		| {
				name?: string | null;
				type?: string | null;
				isMultiple?: boolean | null;
		  }
	> | null;
};

export type DartView = {
	id?: DartViewId | null;
	/** The URL that can be used to open the view in the Dart web UI. */
	htmlUrl?: string | null;
	/** The title, which is a short description of the view. */
	title?: string | null;
	/** The description, which is a longer description of the view. */
	description?: string | null;
};

/** The universal, unique ID of the view. */
export type DartViewId = string;

export type DartWebhook = {
	id?: DartWebhookId | null;
	enabled?: boolean | null;
	/** The webhook title. */
	title?: string | null;
	/** The URL that webhook events will be sent to. */
	url?: string | null;
	/** The event kinds that will trigger the webhook. */
	eventKinds?: Array<DartEventKindsEnum> | null;
};

/** The universal, unique ID of the webhook. */
export type DartWebhookId = string;

export type DartWrappedAgent = {
	item?: DartAgent | null;
};

export type DartWrappedComment = {
	item?: DartComment | null;
};

export type DartWrappedDartboard = {
	item?: DartDartboard | null;
};

export type DartWrappedDoc = {
	item?: DartDoc | null;
};

export type DartWrappedFolder = {
	item?: DartFolder | null;
};

export type DartWrappedHelpCenterArticles = {
	items?: Array<DartHelpCenterArticle> | null;
};

export type DartWrappedSkill = {
	item?: DartSkill | null;
};

export type DartWrappedTask = {
	item?: DartTask | null;
};

export type DartWrappedView = {
	item?: DartView | null;
};

export type DartWrappedWebhook = {
	item?: DartWebhook | null;
};

export type DartOperationInputs = {
	'account.getCurrent': Record<string, never>;
	'agents.create': {
		/** The new agent's name and optional instructions and execution settings. */
		item: DartAgentCreateInput;
	};
	'agents.delete': {
		/** The agent's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. Use an internal agent ID returned by the agent listing. */
		id: string;
	};
	'agents.get': {
		/** The agent's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. Use an internal agent ID returned by the agent listing. */
		id: string;
	};
	'agents.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'agents.update': {
		/** The agent's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. Use an internal agent ID returned by the agent listing. */
		id: string;
		/** The agent ID and fields to change. Use the same ID as the path id; omitted top-level fields keep their current values. */
		item: DartAgentUpdateInput;
	};
	'comments.create': {
		/** The target task ID and comment text, with an optional parent comment ID for a reply. */
		item: DartCommentCreateInput;
	};
	'comments.list': {
		/** Case-insensitive substring of the comment author's name or email. */
		author?: string;
		/** The Dart user ID of the comment author; accepts an ID, not a name or email. */
		author_id?: string;
		/** Comma-separated Dart IDs to include. Each ID is a 12-character alphanumeric string. */
		ids?: string;
		/** Number of results to return per page. */
		limit?: number;
		/** Ordering * `published_at` - Published At * `-published_at` - Published At (descending) * `hierarchical` - Hierarchical */
		o?: Array<'-published_at' | 'hierarchical' | 'published_at'>;
		/** The initial index from which to return the results. */
		offset?: number;
		/** The Dart ID of the parent comment whose replies to return. An empty string matches top-level comments. */
		parent_id?: string;
		/** Exact comment publication time to match. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		published_at?: string;
		/** Inclusive lower bound on comment publication time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		published_at_after?: string;
		/** Inclusive upper bound on comment publication time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		published_at_before?: string;
		/** Case-insensitive substring of the commented task's title. */
		task?: string;
		/** The Dart ID of the task whose comments to list; required even when task is provided. */
		task_id: string;
		/** Case-insensitive substring of the stored rich-text content, including formatting metadata. */
		text?: string;
	};
	'dartboards.get': {
		/** The dartboard's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'docs.create': {
		/** The new doc's title and optional folder and Markdown text. */
		item: DartDocCreateInput;
	};
	'docs.delete': {
		/** The doc's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'docs.get': {
		/** The doc's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'docs.list': {
		/** Case-insensitive substring of the editor's name or email. An empty string matches items with no editor. */
		editor?: string;
		/** Case-insensitive substring of the folder title, optionally prefixed with Space/ to also match the space title. */
		folder?: string;
		/** The Dart ID of the folder to filter by; accepts an ID, not a title. */
		folder_id?: string;
		/** Comma-separated Dart IDs to include. Each ID is a 12-character alphanumeric string. */
		ids?: string;
		/** Whether to return trashed items instead of non-trashed items. Defaults to false, even with no_defaults=true. */
		in_trash?: boolean;
		/** Number of results to return per page. */
		limit?: number;
		/** Whether to skip workspace-specific default filters. Defaults to true. Default ordering and the exclusion of trashed items still apply; use o and in_trash to override them. */
		no_defaults?: boolean;
		/** Ordering * `folder__order` - Folder order * `-folder__order` - Folder order (desc) * `order` - Order * `-order` - Order (desc) * `created_at` - Created * `-created_at` - Created (desc) * `updated_at` - Updated * `-updated_at` - Updated (desc) * `title` - Title * `-title` - Title (desc) */
		o?: Array<
			| '-created_at'
			| '-folder__order'
			| '-order'
			| '-title'
			| '-updated_at'
			| 'created_at'
			| 'folder__order'
			| 'order'
			| 'title'
			| 'updated_at'
		>;
		/** The initial index from which to return the results. */
		offset?: number;
		/** Search by title, text, or folder title */
		s?: string;
		/** Case-insensitive substring of the stored rich-text content, including formatting metadata. */
		text?: string;
		/** Case-insensitive substring of the title. */
		title?: string;
	};
	'docs.update': {
		/** The doc's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** The doc ID and fields to change. Use the same ID as the path id; omitted fields keep their current values. */
		item: DartDocUpdateInput;
	};
	'docs.updateText': {
		/** The doc's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** An ordered list of text updates to apply. Each one operates on the result of the previous one. Applied atomically — if any update fails, none are persisted. */
		updates: Array<DartTextUpdateInput>;
	};
	'folders.get': {
		/** The folder's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'helpCenter.search': {
		/** The search query (1-5 words) to find relevant help articles */
		query?: string;
	};
	'skills.create': {
		item: DartSkillCreateInput;
	};
	'skills.delete': {
		id: string;
	};
	'skills.get': {
		id: string;
	};
	'skills.getByTitle': {
		/** The title of the skill to retrieve */
		title: string;
	};
	'skills.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'skills.update': {
		id: string;
		item: DartSkillUpdateInput;
	};
	'tasks.addAttachmentFromUrl': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** The name of the file to upload. */
		name: string;
		/** The URL of the file to upload. */
		url: string;
	};
	'tasks.addTimeTracking': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** The name or email of the user to attribute the tracked time to or null to use the current user. */
		user?: string | null;
		/** The start timestamp for the tracked time entry. Use an ISO 8601 date and time with Z or a UTC offset, e.g. 2026-09-09T10:00:00Z or 2026-09-09T12:00:00+02:00. A date alone or a timestamp without a timezone is invalid. */
		startedAt: string;
		/** The end timestamp for the tracked time entry. Must be after the start time. Use an ISO 8601 date and time with Z or a UTC offset, e.g. 2026-09-09T10:00:00Z or 2026-09-09T12:00:00+02:00. A date alone or a timestamp without a timezone is invalid. */
		finishedAt: string;
		/** The time tracking custom property name listed in config customProperties. Must be a time tracking type. If omitted, defaults to the main time tracking property. */
		customPropertyName?: string | null;
	};
	'tasks.create': {
		/** The new task's title and optional properties. Use workspace config for workspace-specific property values. */
		item: DartTaskCreateInput;
	};
	'tasks.delete': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'tasks.get': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'tasks.list': {
		/** Case-insensitive substring of the assignee's name or email. An empty string matches items with no assignee. */
		assignee?: string;
		/** The Dart user ID of the assignee; accepts an ID, not a name or email. An empty string matches items with no assignee. */
		assignee_id?: string;
		/** Exact completion time to match. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		completed_at?: string;
		/** Inclusive lower bound on completion time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		completed_at_after?: string;
		/** Inclusive upper bound on completion time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		completed_at_before?: string;
		/** Exact creation time to match. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		created_at?: string;
		/** Inclusive lower bound on creation time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		created_at_after?: string;
		/** Inclusive upper bound on creation time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		created_at_before?: string;
		/** Case-insensitive substring of the creator's name or email. */
		created_by?: string;
		/** The Dart user ID of the creator; accepts an ID, not a name or email. An empty string matches items with no creator. */
		created_by_id?: string;
		/** Dartboard title or full Space/Dartboard title, matched exactly ignoring case. Use the configuration response for available values. */
		dartboard?: string;
		/** The Dart ID of the dartboard to filter by; accepts an ID, not a title. */
		dartboard_id?: string;
		/** Case-insensitive substring of the stored task description, including rich-text formatting metadata. */
		description?: string;
		/** Exact due calendar date to match. Use YYYY-MM-DD, e.g. 2026-09-09. If a timestamp includes Z or an offset, its date is taken in America/Los_Angeles and may differ. */
		due_at?: string;
		/** Inclusive lower bound on due calendar date. Use YYYY-MM-DD, e.g. 2026-09-09. If a timestamp includes Z or an offset, its date is taken in America/Los_Angeles and may differ. */
		due_at_after?: string;
		/** Inclusive upper bound on due calendar date. Use YYYY-MM-DD, e.g. 2026-09-09. If a timestamp includes Z or an offset, its date is taken in America/Los_Angeles and may differ. */
		due_at_before?: string;
		/** Comma-separated Dart IDs to include. Each ID is a 12-character alphanumeric string. */
		ids?: string;
		/** Whether to return trashed items instead of non-trashed items. Defaults to false, even with no_defaults=true. */
		in_trash?: boolean;
		/** Whether to return tasks with a completed status; false returns tasks without one. */
		is_completed?: boolean;
		/** Number of results to return per page. */
		limit?: number;
		/** Whether to skip workspace-specific default filters. Defaults to true. Default ordering and the exclusion of trashed items still apply; use o and in_trash to override them. */
		no_defaults?: boolean;
		/** Ordering * `dartboard__order` - Dartboard order * `-dartboard__order` - Dartboard order (desc) * `order` - Order * `-order` - Order (desc) * `created_at` - Created * `-created_at` - Created (desc) * `updated_at` - Updated * `-updated_at` - Updated (desc) * `completed_at` - Completed *… */
		o?: Array<
			| '-completed_at'
			| '-created_at'
			| '-dartboard__order'
			| '-order'
			| '-title'
			| '-updated_at'
			| 'completed_at'
			| 'created_at'
			| 'dartboard__order'
			| 'order'
			| 'title'
			| 'updated_at'
		>;
		/** The initial index from which to return the results. */
		offset?: number;
		/** The Dart ID of the parent task whose direct subtasks to return. An empty string matches tasks with no parent. */
		parent_id?: string;
		/** Case-insensitive substring of a priority (Critical, High, Medium, or Low). An empty string matches tasks with no priority. */
		priority?: string;
		/** Case-insensitive substring of the reviewer's name or email. An empty string matches items with no reviewer. */
		reviewer?: string;
		/** The Dart user ID of the reviewer; accepts an ID, not a name or email. An empty string matches items with no reviewer. */
		reviewer_id?: string;
		/** Exact numeric task size, including the stored numeric value for T-shirt sizes. */
		size?: number;
		/** Exact start calendar date to match. Use YYYY-MM-DD, e.g. 2026-09-09. If a timestamp includes Z or an offset, its date is taken in America/Los_Angeles and may differ. */
		start_at?: string;
		/** Inclusive lower bound on start calendar date. Use YYYY-MM-DD, e.g. 2026-09-09. If a timestamp includes Z or an offset, its date is taken in America/Los_Angeles and may differ. */
		start_at_after?: string;
		/** Inclusive upper bound on start calendar date. Use YYYY-MM-DD, e.g. 2026-09-09. If a timestamp includes Z or an offset, its date is taken in America/Los_Angeles and may differ. */
		start_at_before?: string;
		/** Case-insensitive substring of the task status title. Use the configuration response for available statuses. */
		status?: string;
		/** The Dart ID of the task status to filter by; accepts an ID, not a title. */
		status_id?: string;
		/** Case-insensitive substring of a tag title. An empty string matches tasks with no tags. */
		tag?: string;
		/** The Dart ID of a tag. An empty string matches tasks with no tags. */
		tag_id?: string;
		/** Case-insensitive substring of the title. */
		title?: string;
		/** Case-insensitive substring of the task type title. Use the configuration response for available types. */
		type?: string;
		/** The Dart ID of the task type to filter by; accepts an ID, not a title. */
		type_id?: string;
		/** Exact last update time to match. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		updated_at?: string;
		/** Inclusive lower bound on last update time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		updated_at_after?: string;
		/** Inclusive upper bound on last update time. Use an ISO 8601 timestamp, preferably with Z or a UTC offset, e.g. 2026-09-09T12:00:00Z. */
		updated_at_before?: string;
		/** Case-insensitive substring of the last updater's name or email. */
		updated_by?: string;
		/** The Dart user ID of the last updater; accepts an ID, not a name or email. An empty string matches items with no last updater. */
		updated_by_id?: string;
		/** Case-insensitive substring of a view title. Uses the first matching view; use the view ID filter for an unambiguous selection. */
		view?: string;
		/** The Dart ID of the view whose tasks to return; accepts an ID, not a title. */
		view_id?: string;
	};
	'tasks.move': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** Move the task immediately before this task. For example: if tasks are [A, B, C], then beforeTaskId=B produces [A, moved_task, B, C]. Use null to move to the beginning (first position). */
		beforeTaskId?: DartTaskIdInput | null;
		/** Move the task immediately after this task. For example: if tasks are [A, B, C], then afterTaskId=B produces [A, B, moved_task, C]. Use null to move to the end (last position). */
		afterTaskId?: DartTaskIdInput | null;
	};
	'tasks.update': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** The task ID and fields to change. Use the same ID as the path id; omitted fields keep their current values. */
		item: DartTaskUpdateInput;
	};
	'tasks.updateDescription': {
		/** The task's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
		/** An ordered list of text updates to apply. Each one operates on the result of the previous one. Applied atomically — if any update fails, none are persisted. */
		updates: Array<DartTextUpdateInput>;
	};
	'views.get': {
		/** The view's 12-character alphanumeric Dart ID; accepts an ID, not a title or URL. */
		id: string;
	};
	'webhooks.create': {
		item: DartWebhookCreateInput;
	};
	'webhooks.delete': {
		id: string;
	};
	'webhooks.get': {
		id: string;
	};
	'webhooks.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'webhooks.update': {
		id: string;
		item: DartWebhookUpdateInput;
	};
	'workspace.getConfig': Record<string, never>;
};

export type DartOperationOutputs = {
	'account.getCurrent':
		| DartMe
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'agents.create':
		| DartWrappedAgent
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'agents.delete':
		| DartWrappedAgent
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'agents.get':
		| DartWrappedAgent
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'agents.list':
		| DartPaginatedAgentList
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'agents.update':
		| DartWrappedAgent
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'comments.create':
		| DartWrappedComment
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'comments.list':
		| DartPaginatedCommentList
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'dartboards.get':
		| DartWrappedDartboard
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'docs.create':
		| DartWrappedDoc
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'docs.delete':
		| DartWrappedDoc
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'docs.get':
		| DartWrappedDoc
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'docs.list':
		| DartPaginatedConciseDocList
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'docs.update':
		| DartWrappedDoc
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'docs.updateText':
		| DartWrappedDoc
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'folders.get':
		| DartWrappedFolder
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'helpCenter.search':
		| DartWrappedHelpCenterArticles
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'skills.create':
		| DartWrappedSkill
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'skills.delete':
		| DartWrappedSkill
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'skills.get':
		| DartWrappedSkill
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'skills.getByTitle':
		| DartWrappedSkill
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'skills.list':
		| DartPaginatedSkillList
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'skills.update':
		| DartWrappedSkill
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.addAttachmentFromUrl':
		| DartAttachment
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.addTimeTracking':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.create':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.delete':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.get':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.list':
		| DartPaginatedConciseTaskList
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.move':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.update':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'tasks.updateDescription':
		| DartWrappedTask
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'views.get':
		| DartWrappedView
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'webhooks.create':
		| DartWrappedWebhook
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'webhooks.delete':
		| DartWrappedWebhook
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'webhooks.get':
		| DartWrappedWebhook
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'webhooks.list':
		| DartPaginatedWebhookList
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'webhooks.update':
		| DartWrappedWebhook
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
	'workspace.getConfig':
		| DartUserSpaceConfiguration
		| {
				/** Dart accepted the call. */ success: true;
				status?: number;
				unrecognizedResponse?: true;
		  };
};
