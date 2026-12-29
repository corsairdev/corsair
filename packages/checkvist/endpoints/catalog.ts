// Generated with endpoints/operation-types.ts from Checkvist's OpenAPI spec:
// one entry per operation in checkvist-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { checkvistSchemaEntry } from './openapi-schema';
import { createCheckvistOperation as op } from './operations';

export const checkvistEndpointsNested = {
	checklists: {
		create: op('checklists.create'),
		delete: op('checklists.delete'),
		exportMarkdown: op('checklists.exportMarkdown'),
		exportOpml: op('checklists.exportOpml'),
		exportText: op('checklists.exportText'),
		get: op('checklists.get'),
		list: op('checklists.list'),
		update: op('checklists.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		import: op('tasks.import'),
		importWithFiles: op('tasks.importWithFiles'),
		list: op('tasks.list'),
		setRepeat: op('tasks.setRepeat'),
		setStatus: op('tasks.setStatus'),
		update: op('tasks.update'),
		updateTags: op('tasks.updateTags'),
	},
	users: {
		getCurrent: op('users.getCurrent'),
	},
} as const;

export const checkvistEndpointSchemas = {
	'checklists.create': checkvistSchemaEntry('checklists.create'),
	'checklists.delete': checkvistSchemaEntry('checklists.delete'),
	'checklists.exportMarkdown': checkvistSchemaEntry(
		'checklists.exportMarkdown',
	),
	'checklists.exportOpml': checkvistSchemaEntry('checklists.exportOpml'),
	'checklists.exportText': checkvistSchemaEntry('checklists.exportText'),
	'checklists.get': checkvistSchemaEntry('checklists.get'),
	'checklists.list': checkvistSchemaEntry('checklists.list'),
	'checklists.update': checkvistSchemaEntry('checklists.update'),
	'notes.create': checkvistSchemaEntry('notes.create'),
	'notes.delete': checkvistSchemaEntry('notes.delete'),
	'notes.list': checkvistSchemaEntry('notes.list'),
	'notes.update': checkvistSchemaEntry('notes.update'),
	'tasks.create': checkvistSchemaEntry('tasks.create'),
	'tasks.delete': checkvistSchemaEntry('tasks.delete'),
	'tasks.get': checkvistSchemaEntry('tasks.get'),
	'tasks.import': checkvistSchemaEntry('tasks.import'),
	'tasks.importWithFiles': checkvistSchemaEntry('tasks.importWithFiles'),
	'tasks.list': checkvistSchemaEntry('tasks.list'),
	'tasks.setRepeat': checkvistSchemaEntry('tasks.setRepeat'),
	'tasks.setStatus': checkvistSchemaEntry('tasks.setStatus'),
	'tasks.update': checkvistSchemaEntry('tasks.update'),
	'tasks.updateTags': checkvistSchemaEntry('tasks.updateTags'),
	'users.getCurrent': checkvistSchemaEntry('users.getCurrent'),
} satisfies RequiredPluginEndpointSchemas<typeof checkvistEndpointsNested>;

export const checkvistEndpointMeta = {
	'checklists.create': {
		riskLevel: 'destructive',
		description: 'Create a checklist.',
	},
	'checklists.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the list (with all its data) for deletion. Actual deletion happens later, once a day. Returns the deleted checklist representation.',
	},
	'checklists.exportMarkdown': {
		riskLevel: 'read',
		description: 'Export a checklist as Markdown.',
	},
	'checklists.exportOpml': {
		riskLevel: 'read',
		description: 'Export a checklist as OPML.',
	},
	'checklists.exportText': {
		riskLevel: 'read',
		description: 'Export a checklist as plain text.',
	},
	'checklists.get': {
		riskLevel: 'read',
		description: 'Get the list record and its current metadata.',
	},
	'checklists.list': {
		riskLevel: 'read',
		description:
			'Sorted the same way as in the Checkvist UI (most recently updated first by default).',
	},
	'checklists.update': {
		riskLevel: 'destructive',
		description:
			'Updates the checklist name, public status and/or tags. Only the parameters you send are changed; omitted ones keep their current value.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Create a note.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a note.',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'Get notes of a list item.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update a note.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a list item.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the item including its children. Returns the deleted item.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Returns the requested item first, followed by its parents up to the root.',
	},
	'tasks.import': {
		riskLevel: 'destructive',
		description:
			"Imports list items (in the format supported by Checkvist's import function), organised into a hierarchy according to the input. Items are added to the beginning of the target list. Returns the created items. When OPML is imported into a list that has no items — an empty list, or any list imported with `replace_existing=true` — the list is renamed to the OPML `/opml/head/title`. The list's tags are also taken from that title: `#tags` in it replace the list's current tags, and a title without `#tags` leaves the list untagged. Large imports are slow: allow at least a minute for the request to return, and do not retry it before then — a retry can import the same items twice. Files can be attached to the import by sending the request as `multipart/form-data` and adding one file part per attachment, named `add_files[1]`, `add_files[2]`, … . All the files are attached to the first imported item. Attachments require a PRO account and available upload space; for non-PRO users the files are silently ignored and the items are still imported.",
	},
	'tasks.importWithFiles': {
		riskLevel: 'destructive',
		description:
			'Import outline items and attach files to the first new item. This PRO operation can replace every existing item when replace_existing is true.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List items are sorted by `parent_id, position`.',
	},
	'tasks.setRepeat': {
		riskLevel: 'write',
		description: 'Set repeating-task information.',
	},
	'tasks.setStatus': {
		riskLevel: 'write',
		description:
			'Changes the status of the item. For non-leaf items, the status of their children is changed (the parent status is the cumulative status of its children). Returns the changed item and its children.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description: 'Updates the item. This method does not change task status.',
	},
	'tasks.updateTags': {
		riskLevel: 'destructive',
		description:
			"When `delete_tag` is given, that tag is removed from the list item (and from every item listed in `task_ids`). Otherwise the item's tags are set from the `tags` parameter. Returns the affected list item(s) with their new tags. A request without a `.json`/`.xml` suffix returns the JavaScript response used by the Checkvist web UI instead of a JSON/XML body.",
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Get the current user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof checkvistEndpointsNested
>;
