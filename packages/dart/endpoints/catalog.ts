// Generated with endpoints/operation-types.ts from Dart's OpenAPI spec:
// one entry per operation in dart-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dartSchemaEntry } from './openapi-schema';
import { createDartOperation as op } from './operations';

export const dartEndpointsNested = {
	account: {
		getCurrent: op('account.getCurrent'),
	},
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		list: op('agents.list'),
		update: op('agents.update'),
	},
	comments: {
		create: op('comments.create'),
		list: op('comments.list'),
	},
	dartboards: {
		get: op('dartboards.get'),
	},
	docs: {
		create: op('docs.create'),
		delete: op('docs.delete'),
		get: op('docs.get'),
		list: op('docs.list'),
		update: op('docs.update'),
		updateText: op('docs.updateText'),
	},
	folders: {
		get: op('folders.get'),
	},
	helpCenter: {
		search: op('helpCenter.search'),
	},
	skills: {
		create: op('skills.create'),
		delete: op('skills.delete'),
		get: op('skills.get'),
		getByTitle: op('skills.getByTitle'),
		list: op('skills.list'),
		update: op('skills.update'),
	},
	tasks: {
		addAttachmentFromUrl: op('tasks.addAttachmentFromUrl'),
		addTimeTracking: op('tasks.addTimeTracking'),
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		move: op('tasks.move'),
		update: op('tasks.update'),
		updateDescription: op('tasks.updateDescription'),
	},
	views: {
		get: op('views.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workspace: {
		getConfig: op('workspace.getConfig'),
	},
} as const;

export const dartEndpointSchemas = {
	'account.getCurrent': dartSchemaEntry('account.getCurrent'),
	'agents.create': dartSchemaEntry('agents.create'),
	'agents.delete': dartSchemaEntry('agents.delete'),
	'agents.get': dartSchemaEntry('agents.get'),
	'agents.list': dartSchemaEntry('agents.list'),
	'agents.update': dartSchemaEntry('agents.update'),
	'comments.create': dartSchemaEntry('comments.create'),
	'comments.list': dartSchemaEntry('comments.list'),
	'dartboards.get': dartSchemaEntry('dartboards.get'),
	'docs.create': dartSchemaEntry('docs.create'),
	'docs.delete': dartSchemaEntry('docs.delete'),
	'docs.get': dartSchemaEntry('docs.get'),
	'docs.list': dartSchemaEntry('docs.list'),
	'docs.update': dartSchemaEntry('docs.update'),
	'docs.updateText': dartSchemaEntry('docs.updateText'),
	'folders.get': dartSchemaEntry('folders.get'),
	'helpCenter.search': dartSchemaEntry('helpCenter.search'),
	'skills.create': dartSchemaEntry('skills.create'),
	'skills.delete': dartSchemaEntry('skills.delete'),
	'skills.get': dartSchemaEntry('skills.get'),
	'skills.getByTitle': dartSchemaEntry('skills.getByTitle'),
	'skills.list': dartSchemaEntry('skills.list'),
	'skills.update': dartSchemaEntry('skills.update'),
	'tasks.addAttachmentFromUrl': dartSchemaEntry('tasks.addAttachmentFromUrl'),
	'tasks.addTimeTracking': dartSchemaEntry('tasks.addTimeTracking'),
	'tasks.create': dartSchemaEntry('tasks.create'),
	'tasks.delete': dartSchemaEntry('tasks.delete'),
	'tasks.get': dartSchemaEntry('tasks.get'),
	'tasks.list': dartSchemaEntry('tasks.list'),
	'tasks.move': dartSchemaEntry('tasks.move'),
	'tasks.update': dartSchemaEntry('tasks.update'),
	'tasks.updateDescription': dartSchemaEntry('tasks.updateDescription'),
	'views.get': dartSchemaEntry('views.get'),
	'webhooks.create': dartSchemaEntry('webhooks.create'),
	'webhooks.delete': dartSchemaEntry('webhooks.delete'),
	'webhooks.get': dartSchemaEntry('webhooks.get'),
	'webhooks.list': dartSchemaEntry('webhooks.list'),
	'webhooks.update': dartSchemaEntry('webhooks.update'),
	'workspace.getConfig': dartSchemaEntry('workspace.getConfig'),
} satisfies RequiredPluginEndpointSchemas<typeof dartEndpointsNested>;

export const dartEndpointMeta = {
	'account.getCurrent': {
		riskLevel: 'read',
		description:
			'Check the current public API authentication token and return the authenticated user.',
	},
	'agents.create': {
		riskLevel: 'destructive',
		description:
			'Create a new agent in the workspace with a name and optional description or instructions.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		description: 'Delete an agent by its ID.',
	},
	'agents.get': {
		riskLevel: 'read',
		description:
			'Retrieve an existing agent by its ID, including its name and current description or instructions.',
	},
	'agents.list': {
		riskLevel: 'read',
		description:
			'List all agents in the workspace. Agents are AI assistants that can be assigned tasks and have customizable instructions.',
	},
	'agents.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing agent.  Use the same ID as the path id; omitted top-level fields keep their current values.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Record a new comment that the user intends to add to a given task. This will save the comment in Dart for later access, search, etc.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List comments for a task with filtering options. Filter by author, text content, or date range. Sort by date or hierarchical thread order. Task ID required. Supports pagination.',
	},
	'dartboards.get': {
		riskLevel: 'read',
		description:
			"Retrieve an existing dartboard. This will return the dartboard's information, including the title and description.",
	},
	'docs.create': {
		riskLevel: 'write',
		description:
			'Record a new doc that the user intends to write down. This will save the doc in Dart for later access, search, etc. By default the created doc will be in the Docs folder. More information can be included in the text.',
	},
	'docs.delete': {
		riskLevel: 'destructive',
		description:
			'Move an existing doc to the trash, where it can be recovered if needed. Nothing else about the doc will be changed.',
	},
	'docs.get': {
		riskLevel: 'read',
		description:
			"Retrieve an existing doc. This will return the doc's information, including the title, folder, text and others.",
	},
	'docs.list': {
		riskLevel: 'read',
		description:
			'List docs with filtering and search capabilities. Filter by folder, title, text content, or use full-text search. Sort by creation/update date or title. Supports pagination.',
	},
	'docs.update': {
		riskLevel: 'destructive',
		description:
			'Update certain properties of an existing doc. This will save the doc in Dart for later access, search, etc. Any properties that are not specified will not be changed.',
	},
	'docs.updateText': {
		riskLevel: 'destructive',
		description:
			'Apply targeted text updates to a doc\'s content; use instead of updateDoc when only the text body changes. Each update is one of: "replace" (swap oldText for newText), "insert_before" / "insert_after" (insert newText relative to anchorText), or "delete" (remove oldText), applied in order and atomically. When occurrence is omitted, the target text must be unique; otherwise specify occurrence (1-indexed). Preferred over a full update for long content: fewer tokens, and no risk of rewriting unrelated text.',
	},
	'folders.get': {
		riskLevel: 'read',
		description:
			"Retrieve an existing folder. This will return the folder's information, including the title, description, all docs within it, and others.",
	},
	'helpCenter.search': {
		riskLevel: 'read',
		description:
			'Search for up to two help center articles by their semantic similarity to a short (1-5 word) query.',
	},
	'skills.create': {
		riskLevel: 'write',
		description:
			'Create a new custom skill with a title and instructions in markdown. The skill will be available to all workspace members.',
	},
	'skills.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a skill by its ID. The skill will be permanently removed from the workspace.',
	},
	'skills.get': {
		riskLevel: 'read',
		description:
			"Retrieve an existing skill by its ID. Returns the skill's title and instructions.",
	},
	'skills.getByTitle': {
		riskLevel: 'read',
		description:
			"Retrieve a skill by its title. Skills are user-defined instructions or templates for performing specific task types in the workspace. Returns the skill's title and instructions if found.",
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			'List all skills in the workspace. Skills are user-defined instructions or templates for performing specific task types.',
	},
	'skills.update': {
		riskLevel: 'write',
		description:
			"Update an existing skill's title and/or instructions. Only the fields provided will be updated. The skill is identified by its ID in the URL.",
	},
	'tasks.addAttachmentFromUrl': {
		riskLevel: 'destructive',
		description:
			'Attach a file from a provided URL to a task. The file will be downloaded and attached asynchronously. This operation may take a few moments to complete.',
	},
	'tasks.addTimeTracking': {
		riskLevel: 'write',
		description:
			'Record an additional time tracking entry on a task and return the updated task with refreshed time tracking.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			'Record a new task that the user intends to do. By default the task will be assigned to the current user, have an unstarted status, have no parent, and be in the default dartboard. More information can be included in the description.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Move an existing task to the trash, where it can be recovered if needed. Nothing else about the task will be changed.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			"Retrieve an existing task. This will return the task's information, including the title, dartboard, status, description and others.",
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks with powerful filtering options. Filter by dartboard, status, assignee, tags, priority, dates, completion state, view, and more. Supports pagination with limit/offset.',
	},
	'tasks.move': {
		riskLevel: 'write',
		description:
			'Move a task to a specific position within results sorted by the order field. Use afterTaskId to place the task after a specific task, or beforeTaskId to place it before one.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Update properties of an existing task. For customProperties, use property NAME (not ID) as key. Get property names from workspace config. Example: {"customTextProperty": "Some text"}. Fields not provided are unchanged.',
	},
	'tasks.updateDescription': {
		riskLevel: 'destructive',
		description:
			'Apply targeted text updates to a task\'s description; use instead of updateTask when only the description changes. Each update is one of: "replace" (swap oldText for newText), "insert_before" / "insert_after" (insert newText relative to anchorText), or "delete" (remove oldText), applied in order and atomically. When occurrence is omitted, the target text must be unique; otherwise specify occurrence (1-indexed). Preferred over a full update for long content: fewer tokens, and no risk of rewriting unrelated text.',
	},
	'views.get': {
		riskLevel: 'read',
		description:
			"Retrieve an existing view. This will return the view's information, including the title, description, and others.",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new webhook that sends selected workspace events to a URL.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook by its ID.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieve an existing webhook by its ID.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List all webhooks in the workspace.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing webhook. Only the fields provided will be updated.',
	},
	'workspace.getConfig': {
		riskLevel: 'read',
		description:
			"Get information about the user's space, including all of the possible values that can be provided to other endpoints.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dartEndpointsNested>;
