// Generated with endpoints/operation-types.ts from MicrosoftTodo's OpenAPI spec:
// one entry per operation in microsofttodo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsofttodoSchemaEntry } from './openapi-schema';
import { createMicrosoftTodoOperation as op } from './operations';

export const microsofttodoEndpointsNested = {
	attachments: {
		create: op('attachments.create'),
		createForUser: op('attachments.createForUser'),
		createUploadSession: op('attachments.createUploadSession'),
		createUploadSessionForUser: op('attachments.createUploadSessionForUser'),
		delete: op('attachments.delete'),
		deleteForUser: op('attachments.deleteForUser'),
		download: op('attachments.download'),
		downloadForUser: op('attachments.downloadForUser'),
		get: op('attachments.get'),
		getForUser: op('attachments.getForUser'),
		list: op('attachments.list'),
		listForUser: op('attachments.listForUser'),
	},
	checklistItems: {
		create: op('checklistItems.create'),
		createForUser: op('checklistItems.createForUser'),
		delete: op('checklistItems.delete'),
		deleteForUser: op('checklistItems.deleteForUser'),
		get: op('checklistItems.get'),
		getForUser: op('checklistItems.getForUser'),
		list: op('checklistItems.list'),
		listForUser: op('checklistItems.listForUser'),
		update: op('checklistItems.update'),
		updateForUser: op('checklistItems.updateForUser'),
	},
	linkedResources: {
		create: op('linkedResources.create'),
		createForUser: op('linkedResources.createForUser'),
		delete: op('linkedResources.delete'),
		deleteForUser: op('linkedResources.deleteForUser'),
		get: op('linkedResources.get'),
		getForUser: op('linkedResources.getForUser'),
		list: op('linkedResources.list'),
		listForUser: op('linkedResources.listForUser'),
		update: op('linkedResources.update'),
		updateForUser: op('linkedResources.updateForUser'),
	},
	lists: {
		create: op('lists.create'),
		createForUser: op('lists.createForUser'),
		delete: op('lists.delete'),
		deleteForUser: op('lists.deleteForUser'),
		delta: op('lists.delta'),
		deltaForUser: op('lists.deltaForUser'),
		get: op('lists.get'),
		getForUser: op('lists.getForUser'),
		list: op('lists.list'),
		listForUser: op('lists.listForUser'),
		update: op('lists.update'),
		updateForUser: op('lists.updateForUser'),
	},
	tasks: {
		create: op('tasks.create'),
		createForUser: op('tasks.createForUser'),
		delete: op('tasks.delete'),
		deleteForUser: op('tasks.deleteForUser'),
		delta: op('tasks.delta'),
		deltaForUser: op('tasks.deltaForUser'),
		get: op('tasks.get'),
		getForUser: op('tasks.getForUser'),
		list: op('tasks.list'),
		listForUser: op('tasks.listForUser'),
		update: op('tasks.update'),
		updateForUser: op('tasks.updateForUser'),
	},
} as const;

export const microsofttodoEndpointSchemas = {
	'attachments.create': microsofttodoSchemaEntry('attachments.create'),
	'attachments.createForUser': microsofttodoSchemaEntry(
		'attachments.createForUser',
	),
	'attachments.createUploadSession': microsofttodoSchemaEntry(
		'attachments.createUploadSession',
	),
	'attachments.createUploadSessionForUser': microsofttodoSchemaEntry(
		'attachments.createUploadSessionForUser',
	),
	'attachments.delete': microsofttodoSchemaEntry('attachments.delete'),
	'attachments.deleteForUser': microsofttodoSchemaEntry(
		'attachments.deleteForUser',
	),
	'attachments.download': microsofttodoSchemaEntry('attachments.download'),
	'attachments.downloadForUser': microsofttodoSchemaEntry(
		'attachments.downloadForUser',
	),
	'attachments.get': microsofttodoSchemaEntry('attachments.get'),
	'attachments.getForUser': microsofttodoSchemaEntry('attachments.getForUser'),
	'attachments.list': microsofttodoSchemaEntry('attachments.list'),
	'attachments.listForUser': microsofttodoSchemaEntry(
		'attachments.listForUser',
	),
	'checklistItems.create': microsofttodoSchemaEntry('checklistItems.create'),
	'checklistItems.createForUser': microsofttodoSchemaEntry(
		'checklistItems.createForUser',
	),
	'checklistItems.delete': microsofttodoSchemaEntry('checklistItems.delete'),
	'checklistItems.deleteForUser': microsofttodoSchemaEntry(
		'checklistItems.deleteForUser',
	),
	'checklistItems.get': microsofttodoSchemaEntry('checklistItems.get'),
	'checklistItems.getForUser': microsofttodoSchemaEntry(
		'checklistItems.getForUser',
	),
	'checklistItems.list': microsofttodoSchemaEntry('checklistItems.list'),
	'checklistItems.listForUser': microsofttodoSchemaEntry(
		'checklistItems.listForUser',
	),
	'checklistItems.update': microsofttodoSchemaEntry('checklistItems.update'),
	'checklistItems.updateForUser': microsofttodoSchemaEntry(
		'checklistItems.updateForUser',
	),
	'linkedResources.create': microsofttodoSchemaEntry('linkedResources.create'),
	'linkedResources.createForUser': microsofttodoSchemaEntry(
		'linkedResources.createForUser',
	),
	'linkedResources.delete': microsofttodoSchemaEntry('linkedResources.delete'),
	'linkedResources.deleteForUser': microsofttodoSchemaEntry(
		'linkedResources.deleteForUser',
	),
	'linkedResources.get': microsofttodoSchemaEntry('linkedResources.get'),
	'linkedResources.getForUser': microsofttodoSchemaEntry(
		'linkedResources.getForUser',
	),
	'linkedResources.list': microsofttodoSchemaEntry('linkedResources.list'),
	'linkedResources.listForUser': microsofttodoSchemaEntry(
		'linkedResources.listForUser',
	),
	'linkedResources.update': microsofttodoSchemaEntry('linkedResources.update'),
	'linkedResources.updateForUser': microsofttodoSchemaEntry(
		'linkedResources.updateForUser',
	),
	'lists.create': microsofttodoSchemaEntry('lists.create'),
	'lists.createForUser': microsofttodoSchemaEntry('lists.createForUser'),
	'lists.delete': microsofttodoSchemaEntry('lists.delete'),
	'lists.deleteForUser': microsofttodoSchemaEntry('lists.deleteForUser'),
	'lists.delta': microsofttodoSchemaEntry('lists.delta'),
	'lists.deltaForUser': microsofttodoSchemaEntry('lists.deltaForUser'),
	'lists.get': microsofttodoSchemaEntry('lists.get'),
	'lists.getForUser': microsofttodoSchemaEntry('lists.getForUser'),
	'lists.list': microsofttodoSchemaEntry('lists.list'),
	'lists.listForUser': microsofttodoSchemaEntry('lists.listForUser'),
	'lists.update': microsofttodoSchemaEntry('lists.update'),
	'lists.updateForUser': microsofttodoSchemaEntry('lists.updateForUser'),
	'tasks.create': microsofttodoSchemaEntry('tasks.create'),
	'tasks.createForUser': microsofttodoSchemaEntry('tasks.createForUser'),
	'tasks.delete': microsofttodoSchemaEntry('tasks.delete'),
	'tasks.deleteForUser': microsofttodoSchemaEntry('tasks.deleteForUser'),
	'tasks.delta': microsofttodoSchemaEntry('tasks.delta'),
	'tasks.deltaForUser': microsofttodoSchemaEntry('tasks.deltaForUser'),
	'tasks.get': microsofttodoSchemaEntry('tasks.get'),
	'tasks.getForUser': microsofttodoSchemaEntry('tasks.getForUser'),
	'tasks.list': microsofttodoSchemaEntry('tasks.list'),
	'tasks.listForUser': microsofttodoSchemaEntry('tasks.listForUser'),
	'tasks.update': microsofttodoSchemaEntry('tasks.update'),
	'tasks.updateForUser': microsofttodoSchemaEntry('tasks.updateForUser'),
} satisfies RequiredPluginEndpointSchemas<typeof microsofttodoEndpointsNested>;

export const microsofttodoEndpointMeta = {
	'attachments.create': {
		riskLevel: 'write',
		description: 'Create taskFileAttachment.',
	},
	'attachments.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to attachments for users.',
	},
	'attachments.createUploadSession': {
		riskLevel: 'write',
		description: 'Invoke action createUploadSession.',
	},
	'attachments.createUploadSessionForUser': {
		riskLevel: 'write',
		description: 'Invoke action createUploadSession.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete taskFileAttachment.',
	},
	'attachments.deleteForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property attachments for users.',
	},
	'attachments.download': {
		riskLevel: 'read',
		description: 'List taskFileAttachments.',
	},
	'attachments.downloadForUser': {
		riskLevel: 'read',
		description:
			'Get media content for the navigation property attachments from users.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description: 'Get taskFileAttachment.',
	},
	'attachments.getForUser': {
		riskLevel: 'read',
		description: 'Get attachments from users.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'List taskFileAttachments.',
	},
	'attachments.listForUser': {
		riskLevel: 'read',
		description: 'Get attachments from users.',
	},
	'checklistItems.create': {
		riskLevel: 'write',
		description: 'Create checklistItem.',
	},
	'checklistItems.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to checklistItems for users.',
	},
	'checklistItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete checklistItem.',
	},
	'checklistItems.deleteForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property checklistItems for users.',
	},
	'checklistItems.get': {
		riskLevel: 'read',
		description:
			'Get checklistItem in Microsoft To Do using the documented API.',
	},
	'checklistItems.getForUser': {
		riskLevel: 'read',
		description: 'Get checklistItems from users.',
	},
	'checklistItems.list': {
		riskLevel: 'read',
		description:
			'List checklistItems in Microsoft To Do using the documented API.',
	},
	'checklistItems.listForUser': {
		riskLevel: 'read',
		description: 'Get checklistItems from users.',
	},
	'checklistItems.update': {
		riskLevel: 'write',
		description: 'Update checklistItem.',
	},
	'checklistItems.updateForUser': {
		riskLevel: 'write',
		description: 'Update the navigation property checklistItems in users.',
	},
	'linkedResources.create': {
		riskLevel: 'write',
		description: 'Create linkedResource.',
	},
	'linkedResources.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to linkedResources for users.',
	},
	'linkedResources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete linkedResource.',
	},
	'linkedResources.deleteForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property linkedResources for users.',
	},
	'linkedResources.get': {
		riskLevel: 'read',
		description:
			'Get linkedResource in Microsoft To Do using the documented API.',
	},
	'linkedResources.getForUser': {
		riskLevel: 'read',
		description: 'Get linkedResources from users.',
	},
	'linkedResources.list': {
		riskLevel: 'read',
		description: 'List linkedResources.',
	},
	'linkedResources.listForUser': {
		riskLevel: 'read',
		description: 'Get linkedResources from users.',
	},
	'linkedResources.update': {
		riskLevel: 'write',
		description: 'Update linkedResource.',
	},
	'linkedResources.updateForUser': {
		riskLevel: 'write',
		description: 'Update the navigation property linkedResources in users.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Create todoTaskList in Microsoft To Do using the documented API.',
	},
	'lists.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to lists for users.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete todoTaskList in Microsoft To Do using the documented API.',
	},
	'lists.deleteForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property lists for users.',
	},
	'lists.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'lists.deltaForUser': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'Get todoTaskList in Microsoft To Do using the documented API.',
	},
	'lists.getForUser': {
		riskLevel: 'read',
		description: 'Get lists from users.',
	},
	'lists.list': {
		riskLevel: 'read',
		description: 'List lists in Microsoft To Do using the documented API.',
	},
	'lists.listForUser': {
		riskLevel: 'read',
		description: 'Get lists from users.',
	},
	'lists.update': {
		riskLevel: 'write',
		description:
			'Update todoTaskList in Microsoft To Do using the documented API.',
	},
	'lists.updateForUser': {
		riskLevel: 'write',
		description: 'Update the navigation property lists in users.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create todoTask in Microsoft To Do using the documented API.',
	},
	'tasks.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to tasks for users.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete todoTask in Microsoft To Do using the documented API.',
	},
	'tasks.deleteForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property tasks for users.',
	},
	'tasks.delta': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'tasks.deltaForUser': {
		riskLevel: 'read',
		description: 'Invoke function delta.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get todoTask in Microsoft To Do using the documented API.',
	},
	'tasks.getForUser': {
		riskLevel: 'read',
		description: 'Get tasks from users.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List tasks in Microsoft To Do using the documented API.',
	},
	'tasks.listForUser': {
		riskLevel: 'read',
		description: 'Get tasks from users.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update todoTask in Microsoft To Do using the documented API.',
	},
	'tasks.updateForUser': {
		riskLevel: 'write',
		description: 'Update the navigation property tasks in users.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsofttodoEndpointsNested
>;
