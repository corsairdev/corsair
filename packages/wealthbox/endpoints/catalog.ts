// Generated with endpoints/operation-types.ts from the Wealthbox v1 API reference:
// one entry per operation in wealthbox-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { wealthboxSchemaEntry } from './openapi-schema';
import { createWealthboxOperation as op } from './operations';

export const wealthboxEndpointsNested = {
	activity: {
		list: op('activity.list'),
	},
	categories: {
		list: op('categories.list'),
	},
	comments: {
		list: op('comments.list'),
	},
	contactRoles: {
		list: op('contactRoles.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	customFields: {
		list: op('customFields.list'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	householdMembers: {
		create: op('householdMembers.create'),
		delete: op('householdMembers.delete'),
	},
	notes: {
		create: op('notes.create'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		update: op('opportunities.update'),
	},
	profile: {
		get: op('profile.get'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	tags: {
		list: op('tags.list'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	teams: {
		list: op('teams.list'),
	},
	userGroups: {
		list: op('userGroups.list'),
	},
	users: {
		list: op('users.list'),
	},
	workflowSteps: {
		update: op('workflowSteps.update'),
	},
	workflowTemplates: {
		get: op('workflowTemplates.get'),
		list: op('workflowTemplates.list'),
	},
	workflows: {
		create: op('workflows.create'),
		delete: op('workflows.delete'),
		get: op('workflows.get'),
		list: op('workflows.list'),
	},
} as const;

export const wealthboxEndpointSchemas = {
	'activity.list': wealthboxSchemaEntry('activity.list'),
	'categories.list': wealthboxSchemaEntry('categories.list'),
	'comments.list': wealthboxSchemaEntry('comments.list'),
	'contactRoles.list': wealthboxSchemaEntry('contactRoles.list'),
	'contacts.create': wealthboxSchemaEntry('contacts.create'),
	'contacts.delete': wealthboxSchemaEntry('contacts.delete'),
	'contacts.get': wealthboxSchemaEntry('contacts.get'),
	'contacts.list': wealthboxSchemaEntry('contacts.list'),
	'contacts.update': wealthboxSchemaEntry('contacts.update'),
	'customFields.list': wealthboxSchemaEntry('customFields.list'),
	'events.create': wealthboxSchemaEntry('events.create'),
	'events.delete': wealthboxSchemaEntry('events.delete'),
	'events.get': wealthboxSchemaEntry('events.get'),
	'events.list': wealthboxSchemaEntry('events.list'),
	'events.update': wealthboxSchemaEntry('events.update'),
	'householdMembers.create': wealthboxSchemaEntry('householdMembers.create'),
	'householdMembers.delete': wealthboxSchemaEntry('householdMembers.delete'),
	'notes.create': wealthboxSchemaEntry('notes.create'),
	'notes.get': wealthboxSchemaEntry('notes.get'),
	'notes.list': wealthboxSchemaEntry('notes.list'),
	'notes.update': wealthboxSchemaEntry('notes.update'),
	'opportunities.create': wealthboxSchemaEntry('opportunities.create'),
	'opportunities.delete': wealthboxSchemaEntry('opportunities.delete'),
	'opportunities.get': wealthboxSchemaEntry('opportunities.get'),
	'opportunities.list': wealthboxSchemaEntry('opportunities.list'),
	'opportunities.update': wealthboxSchemaEntry('opportunities.update'),
	'profile.get': wealthboxSchemaEntry('profile.get'),
	'projects.create': wealthboxSchemaEntry('projects.create'),
	'projects.delete': wealthboxSchemaEntry('projects.delete'),
	'projects.get': wealthboxSchemaEntry('projects.get'),
	'projects.list': wealthboxSchemaEntry('projects.list'),
	'projects.update': wealthboxSchemaEntry('projects.update'),
	'tags.list': wealthboxSchemaEntry('tags.list'),
	'tasks.create': wealthboxSchemaEntry('tasks.create'),
	'tasks.delete': wealthboxSchemaEntry('tasks.delete'),
	'tasks.get': wealthboxSchemaEntry('tasks.get'),
	'tasks.list': wealthboxSchemaEntry('tasks.list'),
	'tasks.update': wealthboxSchemaEntry('tasks.update'),
	'teams.list': wealthboxSchemaEntry('teams.list'),
	'userGroups.list': wealthboxSchemaEntry('userGroups.list'),
	'users.list': wealthboxSchemaEntry('users.list'),
	'workflowSteps.update': wealthboxSchemaEntry('workflowSteps.update'),
	'workflowTemplates.get': wealthboxSchemaEntry('workflowTemplates.get'),
	'workflowTemplates.list': wealthboxSchemaEntry('workflowTemplates.list'),
	'workflows.create': wealthboxSchemaEntry('workflows.create'),
	'workflows.delete': wealthboxSchemaEntry('workflows.delete'),
	'workflows.get': wealthboxSchemaEntry('workflows.get'),
	'workflows.list': wealthboxSchemaEntry('workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof wealthboxEndpointsNested>;

export const wealthboxEndpointMeta = {
	'activity.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return all of the activity stream items for the user who has authenticated with their access token.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return every instance of the specified category name which are owned by the account (workspace) of the user authenticated with the API.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the comments that are accessible by the user for the specified resource.',
	},
	'contactRoles.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return every contact role in the authenticated user’s account (workspace).',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description: 'Create a new contact. in the connected Wealthbox workspace.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific contact using its unique identifier.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific contact using its unique identifier. The contact returned will include the attributes listed below.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'When retrieving contacts, results can optionally be filtered by the following parameters. The parameters that can be used are listed below and can be used individually or in any combination.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific contact using its unique identifier. Any of the attributes that are returned by GET /v1/contacts/{id} may be updated using this request. All fields are optional; any fields not included in the request will not be updated. The contact returned will include all of the attributes for GET /v1/contacts/{id}, with the updated values of the attributes in the request.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return every custom field in the authenticated user’s account (workspace).',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create a new event in the connected Wealthbox workspace.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing event from your account (workspace). This event will not be available to you going forward in the future.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific event using its unique identifier. The event returned will include the attributes listed below.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the events that are accessible by the user. This way the user can not access any events they don’t have access to.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description:
			'Update a existing event with new properties, these properties will be saved to the database and the new event will be returned.',
	},
	'householdMembers.create': {
		riskLevel: 'destructive',
		description: 'This endpoint will add a member to the household.',
	},
	'householdMembers.delete': {
		riskLevel: 'destructive',
		description: 'This endpoint will remove a member from a household.',
	},
	'notes.create': {
		riskLevel: 'destructive',
		description: 'Create a new note. in the connected Wealthbox workspace.',
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific note using its unique identifier. The note returned will include the attributes listed below.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the notes that are accessible by the user. This way the user can not access any notes they don’t have access to. Notes are returned in the status_updates array.',
	},
	'notes.update': {
		riskLevel: 'destructive',
		description:
			'Update a existing note with new properties, these properties will be saved to the database and the new note will be returned.',
	},
	'opportunities.create': {
		riskLevel: 'destructive',
		description: 'Create a new opportunity.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing opportunity from your account (workspace). This opportunity will not be available to you going forward in the future.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific opportunity using its unique identifier. The opportunity returned will include the attributes listed below.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the opportunities that are accessible by the user. This way the user can not access any opportunities they don’t have access to.',
	},
	'opportunities.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing opportunity with new properties. The API saves the changes and returns the updated opportunity.',
	},
	'profile.get': {
		riskLevel: 'read',
		description:
			'This endpoint will return information about the user’s login profile.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description: 'Create a new project. in the connected Wealthbox workspace.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing project from your account (workspace). This project will not be available to you going forward in the future.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific project using its unique identifier. The project returned will include the attributes listed below.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the projects that are accessible by the user. This way the user can not access any projects they don’t have access to.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Update a existing project with new properties, these properties will be saved to the database and the new project will be returned.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return every tag in the authenticated user’s account (workspace).',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create a new task and assign it to a user. This route also supports the other assignment or step variant.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing task from your account (workspace). This task will not be available to you going forward in the future.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific task using its unique identifier. The task returned will include the attributes listed below. This also includes subtasks for parent tasks (tasks that are not subtasks themselves).',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the tasks that are accessible by the user. This way the user can not access any tasks they don’t have access to. This also includes subtasks for parent tasks (tasks that are not subtasks themselves).',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing task and assign it to a user with some new properties, these properties will be saved to the database and the new task will be returned. This route also supports the other assignment or step variant.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return all of the teams associated with the account (workspace) of the user interacting with the API access token.',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description:
			'This endpoint will return all of the user groups associated with the account (workspace) of the user interacting with the API access token.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the active users for the current account. Results can optionally be filtered by user status.',
	},
	'workflowSteps.update': {
		riskLevel: 'destructive',
		description:
			'Update Wealthbox workflow steps in the connected workspace. This route also supports the other assignment or step variant.',
	},
	'workflowTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific workflow template using its unique identifier. The workflow template returned will include the attributes listed below.',
	},
	'workflowTemplates.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the workflow templates that are accessible by the user. This way the user can not access any workflow templates they don’t have access to.',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description: 'Create a new workflow. in the connected Wealthbox workspace.',
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing workflow from your account (workspace). This workflow will not be available to you going forward in the future.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific workflow using its unique identifier. The workflow returned will include the attributes listed below.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'This endpoint will retrieve all of the workflows that are accessible by the user. This way the user can not access any workflows they don’t have access to.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof wealthboxEndpointsNested
>;
