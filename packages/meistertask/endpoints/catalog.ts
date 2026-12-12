// Generated with endpoints/operation-types.ts from MeisterTask's OpenAPI spec:
// one entry per operation in meistertask-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { meistertaskSchemaEntry } from './openapi-schema';
import { createMeisterTaskOperation as op } from './operations';

export const meistertaskEndpointsNested = {
	attachments: {
		delete: op('attachments.delete'),
		get: op('attachments.get'),
		list: op('attachments.list'),
	},
	checklistItems: {
		create: op('checklistItems.create'),
		delete: op('checklistItems.delete'),
		get: op('checklistItems.get'),
		list: op('checklistItems.list'),
		listByTask: op('checklistItems.listByTask'),
		update: op('checklistItems.update'),
	},
	checklists: {
		createForProject: op('checklists.createForProject'),
		createForTask: op('checklists.createForTask'),
		delete: op('checklists.delete'),
		get: op('checklists.get'),
		listByProject: op('checklists.listByProject'),
		listByTask: op('checklists.listByTask'),
		update: op('checklists.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
	},
	customFieldTypes: {
		create: op('customFieldTypes.create'),
		delete: op('customFieldTypes.delete'),
		get: op('customFieldTypes.get'),
		list: op('customFieldTypes.list'),
		update: op('customFieldTypes.update'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	dropdownItems: {
		create: op('dropdownItems.create'),
		delete: op('dropdownItems.delete'),
		get: op('dropdownItems.get'),
		list: op('dropdownItems.list'),
		update: op('dropdownItems.update'),
	},
	groups: {
		get: op('groups.get'),
		list: op('groups.list'),
	},
	labels: {
		create: op('labels.create'),
		delete: op('labels.delete'),
		get: op('labels.get'),
		list: op('labels.list'),
		listByTask: op('labels.listByTask'),
		update: op('labels.update'),
	},
	persons: {
		get: op('persons.get'),
		list: op('persons.list'),
		listByProject: op('persons.listByProject'),
		me: op('persons.me'),
	},
	projectImages: {
		delete: op('projectImages.delete'),
		getByProject: op('projectImages.getByProject'),
	},
	projectMembers: {
		list: op('projectMembers.list'),
	},
	projectMemberships: {
		create: op('projectMemberships.create'),
		delete: op('projectMemberships.delete'),
		update: op('projectMemberships.update'),
	},
	projectRights: {
		create: op('projectRights.create'),
		delete: op('projectRights.delete'),
		update: op('projectRights.update'),
	},
	projectSettings: {
		disable: op('projectSettings.disable'),
		enable: op('projectSettings.enable'),
		list: op('projectSettings.list'),
	},
	projects: {
		create: op('projects.create'),
		duplicate: op('projects.duplicate'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	sections: {
		create: op('sections.create'),
		get: op('sections.get'),
		list: op('sections.list'),
		listByProject: op('sections.listByProject'),
		update: op('sections.update'),
	},
	subtasks: {
		create: op('subtasks.create'),
		listByTask: op('subtasks.listByTask'),
	},
	taskLabels: {
		create: op('taskLabels.create'),
		delete: op('taskLabels.delete'),
		get: op('taskLabels.get'),
		listByTask: op('taskLabels.listByTask'),
	},
	taskRelationships: {
		create: op('taskRelationships.create'),
		delete: op('taskRelationships.delete'),
		list: op('taskRelationships.list'),
	},
	taskSubscriptions: {
		create: op('taskSubscriptions.create'),
		delete: op('taskSubscriptions.delete'),
		list: op('taskSubscriptions.list'),
	},
	tasks: {
		create: op('tasks.create'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listByProject: op('tasks.listByProject'),
		listBySection: op('tasks.listBySection'),
		update: op('tasks.update'),
	},
	workIntervals: {
		create: op('workIntervals.create'),
		delete: op('workIntervals.delete'),
		listByProject: op('workIntervals.listByProject'),
		listByTask: op('workIntervals.listByTask'),
		update: op('workIntervals.update'),
	},
} as const;

export const meistertaskEndpointSchemas = {
	'attachments.delete': meistertaskSchemaEntry('attachments.delete'),
	'attachments.get': meistertaskSchemaEntry('attachments.get'),
	'attachments.list': meistertaskSchemaEntry('attachments.list'),
	'checklistItems.create': meistertaskSchemaEntry('checklistItems.create'),
	'checklistItems.delete': meistertaskSchemaEntry('checklistItems.delete'),
	'checklistItems.get': meistertaskSchemaEntry('checklistItems.get'),
	'checklistItems.list': meistertaskSchemaEntry('checklistItems.list'),
	'checklistItems.listByTask': meistertaskSchemaEntry(
		'checklistItems.listByTask',
	),
	'checklistItems.update': meistertaskSchemaEntry('checklistItems.update'),
	'checklists.createForProject': meistertaskSchemaEntry(
		'checklists.createForProject',
	),
	'checklists.createForTask': meistertaskSchemaEntry(
		'checklists.createForTask',
	),
	'checklists.delete': meistertaskSchemaEntry('checklists.delete'),
	'checklists.get': meistertaskSchemaEntry('checklists.get'),
	'checklists.listByProject': meistertaskSchemaEntry(
		'checklists.listByProject',
	),
	'checklists.listByTask': meistertaskSchemaEntry('checklists.listByTask'),
	'checklists.update': meistertaskSchemaEntry('checklists.update'),
	'comments.create': meistertaskSchemaEntry('comments.create'),
	'comments.delete': meistertaskSchemaEntry('comments.delete'),
	'comments.get': meistertaskSchemaEntry('comments.get'),
	'comments.list': meistertaskSchemaEntry('comments.list'),
	'customFieldTypes.create': meistertaskSchemaEntry('customFieldTypes.create'),
	'customFieldTypes.delete': meistertaskSchemaEntry('customFieldTypes.delete'),
	'customFieldTypes.get': meistertaskSchemaEntry('customFieldTypes.get'),
	'customFieldTypes.list': meistertaskSchemaEntry('customFieldTypes.list'),
	'customFieldTypes.update': meistertaskSchemaEntry('customFieldTypes.update'),
	'customFields.create': meistertaskSchemaEntry('customFields.create'),
	'customFields.delete': meistertaskSchemaEntry('customFields.delete'),
	'customFields.get': meistertaskSchemaEntry('customFields.get'),
	'customFields.list': meistertaskSchemaEntry('customFields.list'),
	'customFields.update': meistertaskSchemaEntry('customFields.update'),
	'dropdownItems.create': meistertaskSchemaEntry('dropdownItems.create'),
	'dropdownItems.delete': meistertaskSchemaEntry('dropdownItems.delete'),
	'dropdownItems.get': meistertaskSchemaEntry('dropdownItems.get'),
	'dropdownItems.list': meistertaskSchemaEntry('dropdownItems.list'),
	'dropdownItems.update': meistertaskSchemaEntry('dropdownItems.update'),
	'groups.get': meistertaskSchemaEntry('groups.get'),
	'groups.list': meistertaskSchemaEntry('groups.list'),
	'labels.create': meistertaskSchemaEntry('labels.create'),
	'labels.delete': meistertaskSchemaEntry('labels.delete'),
	'labels.get': meistertaskSchemaEntry('labels.get'),
	'labels.list': meistertaskSchemaEntry('labels.list'),
	'labels.listByTask': meistertaskSchemaEntry('labels.listByTask'),
	'labels.update': meistertaskSchemaEntry('labels.update'),
	'persons.get': meistertaskSchemaEntry('persons.get'),
	'persons.list': meistertaskSchemaEntry('persons.list'),
	'persons.listByProject': meistertaskSchemaEntry('persons.listByProject'),
	'persons.me': meistertaskSchemaEntry('persons.me'),
	'projectImages.delete': meistertaskSchemaEntry('projectImages.delete'),
	'projectImages.getByProject': meistertaskSchemaEntry(
		'projectImages.getByProject',
	),
	'projectMembers.list': meistertaskSchemaEntry('projectMembers.list'),
	'projectMemberships.create': meistertaskSchemaEntry(
		'projectMemberships.create',
	),
	'projectMemberships.delete': meistertaskSchemaEntry(
		'projectMemberships.delete',
	),
	'projectMemberships.update': meistertaskSchemaEntry(
		'projectMemberships.update',
	),
	'projectRights.create': meistertaskSchemaEntry('projectRights.create'),
	'projectRights.delete': meistertaskSchemaEntry('projectRights.delete'),
	'projectRights.update': meistertaskSchemaEntry('projectRights.update'),
	'projectSettings.disable': meistertaskSchemaEntry('projectSettings.disable'),
	'projectSettings.enable': meistertaskSchemaEntry('projectSettings.enable'),
	'projectSettings.list': meistertaskSchemaEntry('projectSettings.list'),
	'projects.create': meistertaskSchemaEntry('projects.create'),
	'projects.duplicate': meistertaskSchemaEntry('projects.duplicate'),
	'projects.get': meistertaskSchemaEntry('projects.get'),
	'projects.list': meistertaskSchemaEntry('projects.list'),
	'projects.update': meistertaskSchemaEntry('projects.update'),
	'sections.create': meistertaskSchemaEntry('sections.create'),
	'sections.get': meistertaskSchemaEntry('sections.get'),
	'sections.list': meistertaskSchemaEntry('sections.list'),
	'sections.listByProject': meistertaskSchemaEntry('sections.listByProject'),
	'sections.update': meistertaskSchemaEntry('sections.update'),
	'subtasks.create': meistertaskSchemaEntry('subtasks.create'),
	'subtasks.listByTask': meistertaskSchemaEntry('subtasks.listByTask'),
	'taskLabels.create': meistertaskSchemaEntry('taskLabels.create'),
	'taskLabels.delete': meistertaskSchemaEntry('taskLabels.delete'),
	'taskLabels.get': meistertaskSchemaEntry('taskLabels.get'),
	'taskLabels.listByTask': meistertaskSchemaEntry('taskLabels.listByTask'),
	'taskRelationships.create': meistertaskSchemaEntry(
		'taskRelationships.create',
	),
	'taskRelationships.delete': meistertaskSchemaEntry(
		'taskRelationships.delete',
	),
	'taskRelationships.list': meistertaskSchemaEntry('taskRelationships.list'),
	'taskSubscriptions.create': meistertaskSchemaEntry(
		'taskSubscriptions.create',
	),
	'taskSubscriptions.delete': meistertaskSchemaEntry(
		'taskSubscriptions.delete',
	),
	'taskSubscriptions.list': meistertaskSchemaEntry('taskSubscriptions.list'),
	'tasks.create': meistertaskSchemaEntry('tasks.create'),
	'tasks.get': meistertaskSchemaEntry('tasks.get'),
	'tasks.list': meistertaskSchemaEntry('tasks.list'),
	'tasks.listByProject': meistertaskSchemaEntry('tasks.listByProject'),
	'tasks.listBySection': meistertaskSchemaEntry('tasks.listBySection'),
	'tasks.update': meistertaskSchemaEntry('tasks.update'),
	'workIntervals.create': meistertaskSchemaEntry('workIntervals.create'),
	'workIntervals.delete': meistertaskSchemaEntry('workIntervals.delete'),
	'workIntervals.listByProject': meistertaskSchemaEntry(
		'workIntervals.listByProject',
	),
	'workIntervals.listByTask': meistertaskSchemaEntry(
		'workIntervals.listByTask',
	),
	'workIntervals.update': meistertaskSchemaEntry('workIntervals.update'),
} satisfies RequiredPluginEndpointSchemas<typeof meistertaskEndpointsNested>;

export const meistertaskEndpointMeta = {
	'attachments.delete': {
		riskLevel: 'destructive',
		description: 'Delete the attachment.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'Get an attachment. Supply the record identifier to retrieve its current details.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'Get all attachments of a task.',
	},
	'checklistItems.create': {
		riskLevel: 'write',
		description: 'Create a checklist-item in a checklist.',
	},
	'checklistItems.delete': {
		riskLevel: 'destructive',
		description: 'Delete a checklist-item.',
	},
	'checklistItems.get': {
		riskLevel: 'read',
		description: 'Get a checklist-item.',
	},
	'checklistItems.list': {
		riskLevel: 'read',
		description:
			'Get all checklist-items of a checklist. The response includes page metadata and the next page number when present.',
	},
	'checklistItems.listByTask': {
		riskLevel: 'read',
		description:
			'Get all checklist-items of a task. The response includes page metadata and the next page number when present.',
	},
	'checklistItems.update': {
		riskLevel: 'write',
		description: 'Update a checklist-item.',
	},
	'checklists.createForProject': {
		riskLevel: 'write',
		description: 'Create a checklist in a project.',
	},
	'checklists.createForTask': {
		riskLevel: 'write',
		description: 'Create a checklist in a task.',
	},
	'checklists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a checklist. Supply the record identifier to remove it from MeisterTask.',
	},
	'checklists.get': {
		riskLevel: 'read',
		description:
			'Get a checklist. Supply the record identifier to retrieve its current details.',
	},
	'checklists.listByProject': {
		riskLevel: 'read',
		description:
			'Get all checklists of a project. The response includes page metadata and the next page number when present.',
	},
	'checklists.listByTask': {
		riskLevel: 'read',
		description:
			'Get all checklists of a task. The response includes page metadata and the next page number when present.',
	},
	'checklists.update': {
		riskLevel: 'write',
		description:
			'Update a checklist. Supply the values to save in MeisterTask.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Create a comment. Posting a comment can notify task subscribers.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a comment. Supply the record identifier to remove it from MeisterTask.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Get a comment. Supply the record identifier to retrieve its current details.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Get all comments of a task. The response includes page metadata and the next page number when present.',
	},
	'customFieldTypes.create': {
		riskLevel: 'write',
		description: 'Create a custom field type.',
	},
	'customFieldTypes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a custom field type.',
	},
	'customFieldTypes.get': {
		riskLevel: 'read',
		description: 'Get a custom field type.',
	},
	'customFieldTypes.list': {
		riskLevel: 'read',
		description: 'Get all custom field types of a project.',
	},
	'customFieldTypes.update': {
		riskLevel: 'write',
		description: 'Update a custom field type.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description: 'Create a custom field.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		description: 'Delete a custom field.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'Get a custom field. Supply the record identifier to retrieve its current details.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'Get all custom fields of a task.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description: 'Update a custom field.',
	},
	'dropdownItems.create': {
		riskLevel: 'write',
		description: 'Create a dropdown item.',
	},
	'dropdownItems.delete': {
		riskLevel: 'destructive',
		description: 'Delete a dropdown item.',
	},
	'dropdownItems.get': {
		riskLevel: 'read',
		description: 'Get a dropdown item.',
	},
	'dropdownItems.list': {
		riskLevel: 'read',
		description: 'Get all dropdown items of a custom field type.',
	},
	'dropdownItems.update': {
		riskLevel: 'write',
		description: 'Update a dropdown item.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Get a group. Supply the record identifier to retrieve its current details.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'Get all groups. Meistertask Business Plan only!.',
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'Create a label. Supply the values to save in MeisterTask.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a label. Supply the record identifier to remove it from MeisterTask.',
	},
	'labels.get': {
		riskLevel: 'read',
		description:
			'Get a label. Supply the record identifier to retrieve its current details.',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'Get all labels of a project.',
	},
	'labels.listByTask': {
		riskLevel: 'read',
		description: 'Get all labels of a task.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: 'Update a label. Supply the values to save in MeisterTask.',
	},
	'persons.get': {
		riskLevel: 'read',
		description:
			'Get a person. Supply the record identifier to retrieve its current details.',
	},
	'persons.list': {
		riskLevel: 'read',
		description: 'Get all available persons.',
	},
	'persons.listByProject': {
		riskLevel: 'read',
		description: 'Get all persons who have access to a project.',
	},
	'persons.me': {
		riskLevel: 'read',
		description: 'Get the current person.',
	},
	'projectImages.delete': {
		riskLevel: 'destructive',
		description: 'Remove a project image.',
	},
	'projectImages.getByProject': {
		riskLevel: 'read',
		description: 'Get a project image.',
	},
	'projectMembers.list': {
		riskLevel: 'read',
		description: 'Get all members of a project.',
	},
	'projectMemberships.create': {
		riskLevel: 'destructive',
		description: 'Add a project right. Meistertask Business Plan only!.',
	},
	'projectMemberships.delete': {
		riskLevel: 'destructive',
		description:
			'Removes a project membership. Meistertask Business Plan only!.',
	},
	'projectMemberships.update': {
		riskLevel: 'destructive',
		description:
			'Update a project membership. Meistertask Business Plan only!.',
	},
	'projectRights.create': {
		riskLevel: 'destructive',
		description: 'Add a project right.',
	},
	'projectRights.delete': {
		riskLevel: 'destructive',
		description: 'Remove a project right.',
	},
	'projectRights.update': {
		riskLevel: 'destructive',
		description: 'Update a project right.',
	},
	'projectSettings.disable': {
		riskLevel: 'destructive',
		description: 'Disables a project setting.',
	},
	'projectSettings.enable': {
		riskLevel: 'destructive',
		description: 'Enable a project setting.',
	},
	'projectSettings.list': {
		riskLevel: 'read',
		description: 'Get all project settings of a project.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			'Create a project. The share mode controls whether the project is private, public or shared with the team.',
	},
	'projects.duplicate': {
		riskLevel: 'destructive',
		description:
			'Duplicate a project. Can copy project access rights and attachments.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Get a project. Supply the record identifier to retrieve its current details.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Get all available projects. The response includes page metadata and the next page number when present.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Update a project. The share mode controls whether the project is private, public or shared with the team.',
	},
	'sections.create': {
		riskLevel: 'write',
		description: 'Create a section. Supply the values to save in MeisterTask.',
	},
	'sections.get': {
		riskLevel: 'read',
		description:
			'Get a section. Supply the record identifier to retrieve its current details.',
	},
	'sections.list': {
		riskLevel: 'read',
		description:
			'Get all available sections. The response includes page metadata and the next page number when present.',
	},
	'sections.listByProject': {
		riskLevel: 'read',
		description:
			'Get all section of a project. The response includes page metadata and the next page number when present.',
	},
	'sections.update': {
		riskLevel: 'destructive',
		description:
			'Update a section. The status can move the section to the trash.',
	},
	'subtasks.create': {
		riskLevel: 'destructive',
		description:
			'Create a subtask and link it to its parent in one request. The status can trash a task, and assigning a person can notify them.',
	},
	'subtasks.listByTask': {
		riskLevel: 'read',
		description:
			'List the subtasks of the parent task. The response includes page metadata and the next page number when present.',
	},
	'taskLabels.create': {
		riskLevel: 'write',
		description: 'Add a label to a task.',
	},
	'taskLabels.delete': {
		riskLevel: 'destructive',
		description: 'Remove a label from a task.',
	},
	'taskLabels.get': {
		riskLevel: 'read',
		description:
			'Get a task label. Supply the record identifier to retrieve its current details.',
	},
	'taskLabels.listByTask': {
		riskLevel: 'read',
		description: 'Get all task labels of a task.',
	},
	'taskRelationships.create': {
		riskLevel: 'write',
		description: 'Create a task relationship.',
	},
	'taskRelationships.delete': {
		riskLevel: 'destructive',
		description: 'Delete a task relationship.',
	},
	'taskRelationships.list': {
		riskLevel: 'read',
		description: 'Get all task relationships of a task.',
	},
	'taskSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a task subscription. Subscribing a person makes them eligible for task notifications.',
	},
	'taskSubscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a task subscription.',
	},
	'taskSubscriptions.list': {
		riskLevel: 'read',
		description: 'Get all task subscriptions of a task.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create a task. The status can trash a task, and assigning a person can notify them.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Get a task. Supply the record identifier to retrieve its current details.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Get all available tasks. The response includes page metadata and the next page number when present.',
	},
	'tasks.listByProject': {
		riskLevel: 'read',
		description:
			'Get all tasks of a project. The response includes page metadata and the next page number when present.',
	},
	'tasks.listBySection': {
		riskLevel: 'read',
		description:
			'Get all tasks of a section. The response includes page metadata and the next page number when present.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update a task. The status can trash a task, and assigning a person can notify them.',
	},
	'workIntervals.create': {
		riskLevel: 'write',
		description: 'Create or start a work interval for a task.',
	},
	'workIntervals.delete': {
		riskLevel: 'destructive',
		description: 'Delete a work interval.',
	},
	'workIntervals.listByProject': {
		riskLevel: 'read',
		description: 'Get all work intervals of a project.',
	},
	'workIntervals.listByTask': {
		riskLevel: 'read',
		description: 'Get all work intervals of a task.',
	},
	'workIntervals.update': {
		riskLevel: 'write',
		description: 'Update or close a work interval.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof meistertaskEndpointsNested
>;
