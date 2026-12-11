// Generated with endpoints/operation-types.ts from AmazingMarvin's OpenAPI spec:
// one entry per operation in amazingmarvin-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { amazingmarvinSchemaEntry } from './openapi-schema';
import { createAmazingMarvinOperation as op } from './operations';

export const amazingmarvinEndpointsNested = {
	account: {
		get: op('account.get'),
		testKey: op('account.testKey'),
	},
	attachments: {
		getDownloadLink: op('attachments.getDownloadLink'),
	},
	categories: {
		list: op('categories.list'),
	},
	documents: {
		create: op('documents.create'),
		delete: op('documents.delete'),
		get: op('documents.get'),
		update: op('documents.update'),
	},
	events: {
		create: op('events.create'),
	},
	goals: {
		list: op('goals.list'),
	},
	habits: {
		get: op('habits.get'),
		list: op('habits.list'),
		update: op('habits.update'),
	},
	items: {
		listChildren: op('items.listChildren'),
		listCompleted: op('items.listCompleted'),
		listDue: op('items.listDue'),
		listScheduled: op('items.listScheduled'),
	},
	labels: {
		list: op('labels.list'),
	},
	notebooks: {
		get: op('notebooks.get'),
		list: op('notebooks.list'),
	},
	projects: {
		create: op('projects.create'),
	},
	reminders: {
		delete: op('reminders.delete'),
		deleteAll: op('reminders.deleteAll'),
		list: op('reminders.list'),
		set: op('reminders.set'),
	},
	rewards: {
		claim: op('rewards.claim'),
		getKudos: op('rewards.getKudos'),
		reset: op('rewards.reset'),
		spend: op('rewards.spend'),
		unclaim: op('rewards.unclaim'),
	},
	tasks: {
		complete: op('tasks.complete'),
		create: op('tasks.create'),
	},
	timeBlocks: {
		list: op('timeBlocks.list'),
	},
	tracking: {
		getCurrent: op('tracking.getCurrent'),
		list: op('tracking.list'),
		set: op('tracking.set'),
	},
} as const;

export const amazingmarvinEndpointSchemas = {
	'account.get': amazingmarvinSchemaEntry('account.get'),
	'account.testKey': amazingmarvinSchemaEntry('account.testKey'),
	'attachments.getDownloadLink': amazingmarvinSchemaEntry(
		'attachments.getDownloadLink',
	),
	'categories.list': amazingmarvinSchemaEntry('categories.list'),
	'documents.create': amazingmarvinSchemaEntry('documents.create'),
	'documents.delete': amazingmarvinSchemaEntry('documents.delete'),
	'documents.get': amazingmarvinSchemaEntry('documents.get'),
	'documents.update': amazingmarvinSchemaEntry('documents.update'),
	'events.create': amazingmarvinSchemaEntry('events.create'),
	'goals.list': amazingmarvinSchemaEntry('goals.list'),
	'habits.get': amazingmarvinSchemaEntry('habits.get'),
	'habits.list': amazingmarvinSchemaEntry('habits.list'),
	'habits.update': amazingmarvinSchemaEntry('habits.update'),
	'items.listChildren': amazingmarvinSchemaEntry('items.listChildren'),
	'items.listCompleted': amazingmarvinSchemaEntry('items.listCompleted'),
	'items.listDue': amazingmarvinSchemaEntry('items.listDue'),
	'items.listScheduled': amazingmarvinSchemaEntry('items.listScheduled'),
	'labels.list': amazingmarvinSchemaEntry('labels.list'),
	'notebooks.get': amazingmarvinSchemaEntry('notebooks.get'),
	'notebooks.list': amazingmarvinSchemaEntry('notebooks.list'),
	'projects.create': amazingmarvinSchemaEntry('projects.create'),
	'reminders.delete': amazingmarvinSchemaEntry('reminders.delete'),
	'reminders.deleteAll': amazingmarvinSchemaEntry('reminders.deleteAll'),
	'reminders.list': amazingmarvinSchemaEntry('reminders.list'),
	'reminders.set': amazingmarvinSchemaEntry('reminders.set'),
	'rewards.claim': amazingmarvinSchemaEntry('rewards.claim'),
	'rewards.getKudos': amazingmarvinSchemaEntry('rewards.getKudos'),
	'rewards.reset': amazingmarvinSchemaEntry('rewards.reset'),
	'rewards.spend': amazingmarvinSchemaEntry('rewards.spend'),
	'rewards.unclaim': amazingmarvinSchemaEntry('rewards.unclaim'),
	'tasks.complete': amazingmarvinSchemaEntry('tasks.complete'),
	'tasks.create': amazingmarvinSchemaEntry('tasks.create'),
	'timeBlocks.list': amazingmarvinSchemaEntry('timeBlocks.list'),
	'tracking.getCurrent': amazingmarvinSchemaEntry('tracking.getCurrent'),
	'tracking.list': amazingmarvinSchemaEntry('tracking.list'),
	'tracking.set': amazingmarvinSchemaEntry('tracking.set'),
} satisfies RequiredPluginEndpointSchemas<typeof amazingmarvinEndpointsNested>;

export const amazingmarvinEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Retrieve information about your account.',
	},
	'account.testKey': {
		riskLevel: 'read',
		description: 'Test whether your credentials are correct (stable).',
	},
	'attachments.getDownloadLink': {
		riskLevel: 'read',
		description:
			'Get an expiring direct download URL for a task or project attachment.',
	},
	'categories.list': {
		riskLevel: 'read',
		description: 'Get a list of all categories (stable).',
	},
	'documents.create': {
		riskLevel: 'destructive',
		description:
			'Create any document (experimental). Be careful with this API!.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description:
			"Delete any document (experimental). Be careful - Marvin's Trash functionality is client-side only!.",
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Get any individual document in the couchdb database by ID (stable).',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description:
			'Update any document (experimental). Be careful with this API!.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			'Create a Marvin item. The response can contain the new item ID.',
	},
	'goals.list': {
		riskLevel: 'read',
		description: 'Get a list of all goals (stable).',
	},
	'habits.get': {
		riskLevel: 'read',
		description: 'Retrieve a Habit including its full history (experimental).',
	},
	'habits.list': {
		riskLevel: 'read',
		description:
			'List recorded habit history. Set raw to 1 to list full habit documents with the full-access token.',
	},
	'habits.update': {
		riskLevel: 'destructive',
		description:
			'Record a habit, undo the last recording, or replace its history. Choose one of time and value, undo, or history.',
	},
	'items.listChildren': {
		riskLevel: 'read',
		description:
			'Get all items that have parentId equal to the ID you provide (experimental).',
	},
	'items.listCompleted': {
		riskLevel: 'read',
		description: 'List completed tasks and projects by scheduled day.',
	},
	'items.listDue': {
		riskLevel: 'read',
		description:
			'Get open Tasks and Projects that are due today or earlier (stable).',
	},
	'items.listScheduled': {
		riskLevel: 'read',
		description:
			'Get tasks and projects scheduled today, including rollover/auto-schedule due items if enabled (stable).',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'Get a list of all labels in their sort order (stable).',
	},
	'notebooks.get': {
		riskLevel: 'read',
		description: 'Read a notebook and its pages by notebook ID or parent ID.',
	},
	'notebooks.list': {
		riskLevel: 'read',
		description: 'List notebook metadata and page titles.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Create a Marvin item. The response can contain the new item ID.',
	},
	'reminders.delete': {
		riskLevel: 'destructive',
		description: 'Delete reminders by their IDs.',
	},
	'reminders.deleteAll': {
		riskLevel: 'destructive',
		description: 'Delete all reminders.',
	},
	'reminders.list': {
		riskLevel: 'read',
		description: 'Get an array of all reminders that are currently scheduled.',
	},
	'reminders.set': {
		riskLevel: 'write',
		description:
			'Set one or more reminders (currently only pushed to mobile phones).',
	},
	'rewards.claim': {
		riskLevel: 'write',
		description: 'Claim reward points for completing a task or celebrating.',
	},
	'rewards.getKudos': {
		riskLevel: 'read',
		description: 'Get kudos, level, and remaining kudos information.',
	},
	'rewards.reset': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes earn/spend history and resets reward points to 0.',
	},
	'rewards.spend': {
		riskLevel: 'destructive',
		description: 'Spend reward points.',
	},
	'rewards.unclaim': {
		riskLevel: 'destructive',
		description:
			'Unclaim reward points for user error or task marked incomplete.',
	},
	'tasks.complete': {
		riskLevel: 'destructive',
		description: 'Mark a task done by POSTing its ID (experimental).',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			'Create a Marvin item. The response can contain the new item ID.',
	},
	'timeBlocks.list': {
		riskLevel: 'read',
		description: "Get a list of today's time blocks (experimental).",
	},
	'tracking.getCurrent': {
		riskLevel: 'read',
		description:
			'Get the currently tracked task (stable, but will be extended to include how long tracked).',
	},
	'tracking.list': {
		riskLevel: 'read',
		description:
			'Read time tracking by up to 100 task IDs or by date and timezone offset in minutes. A date query returns at most 100 tasks.',
	},
	'tracking.set': {
		riskLevel: 'write',
		description: 'Start or stop time tracking a task by its ID.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof amazingmarvinEndpointsNested
>;
