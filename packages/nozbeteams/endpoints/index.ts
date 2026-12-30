import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { nozbeTeamsOperations as op } from './operations';

export const nozbeTeamsEndpoints = {
	teams: {
		list: { get: op['teams.list.get'].endpoint },
		getById: { get: op['teams.getById.get'].endpoint },
		update: { put: op['teams.update.put'].endpoint },
	},
	projects: {
		list: { get: op['projects.list.get'].endpoint },
		create: { post: op['projects.create.post'].endpoint },
		getById: { get: op['projects.getById.get'].endpoint },
		update: { put: op['projects.update.put'].endpoint },
		delete: { delete: op['projects.delete.delete'].endpoint },
		fromTemplate: { post: op['projects.fromTemplate.post'].endpoint },
	},
	tasks: {
		pollNew: { get: op['tasks.pollNew.get'].endpoint },
		pollUpdated: { get: op['tasks.pollUpdated.get'].endpoint },
		list: { get: op['tasks.list.get'].endpoint },
		create: { post: op['tasks.create.post'].endpoint },
		getById: { get: op['tasks.getById.get'].endpoint },
		update: { put: op['tasks.update.put'].endpoint },
		delete: { delete: op['tasks.delete.delete'].endpoint },
	},
	taskEvents: {
		list: { get: op['taskEvents.list.get'].endpoint },
		getById: { get: op['taskEvents.getById.get'].endpoint },
	},
	comments: {
		list: { get: op['comments.list.get'].endpoint },
		create: { post: op['comments.create.post'].endpoint },
		getById: { get: op['comments.getById.get'].endpoint },
		update: { put: op['comments.update.put'].endpoint },
		delete: { delete: op['comments.delete.delete'].endpoint },
	},
	attachments: {
		getById: { get: op['attachments.getById.get'].endpoint },
		delete: { delete: op['attachments.delete.delete'].endpoint },
		list: { get: op['attachments.list.get'].endpoint },
		create: { post: op['attachments.create.post'].endpoint },
	},
	reminders: {
		list: { get: op['reminders.list.get'].endpoint },
		create: { post: op['reminders.create.post'].endpoint },
		getById: { get: op['reminders.getById.get'].endpoint },
		delete: { delete: op['reminders.delete.delete'].endpoint },
	},
	taskRecurrences: {
		list: { get: op['taskRecurrences.list.get'].endpoint },
		create: { post: op['taskRecurrences.create.post'].endpoint },
		getById: { get: op['taskRecurrences.getById.get'].endpoint },
		update: { put: op['taskRecurrences.update.put'].endpoint },
		delete: { delete: op['taskRecurrences.delete.delete'].endpoint },
	},
	projectAccesses: {
		list: { get: op['projectAccesses.list.get'].endpoint },
		create: { post: op['projectAccesses.create.post'].endpoint },
		getById: { get: op['projectAccesses.getById.get'].endpoint },
		update: { put: op['projectAccesses.update.put'].endpoint },
		delete: { delete: op['projectAccesses.delete.delete'].endpoint },
	},
	projectSections: {
		list: { get: op['projectSections.list.get'].endpoint },
		create: { post: op['projectSections.create.post'].endpoint },
		getById: { get: op['projectSections.getById.get'].endpoint },
		update: { put: op['projectSections.update.put'].endpoint },
		delete: { delete: op['projectSections.delete.delete'].endpoint },
	},
	tags: {
		list: { get: op['tags.list.get'].endpoint },
		create: { post: op['tags.create.post'].endpoint },
		getById: { get: op['tags.getById.get'].endpoint },
		update: { put: op['tags.update.put'].endpoint },
	},
	tagAssignments: {
		list: { get: op['tagAssignments.list.get'].endpoint },
		create: { post: op['tagAssignments.create.post'].endpoint },
		getById: { get: op['tagAssignments.getById.get'].endpoint },
		delete: { delete: op['tagAssignments.delete.delete'].endpoint },
	},
	projectGroups: {
		list: { get: op['projectGroups.list.get'].endpoint },
		create: { post: op['projectGroups.create.post'].endpoint },
		getById: { get: op['projectGroups.getById.get'].endpoint },
		update: { put: op['projectGroups.update.put'].endpoint },
		delete: { delete: op['projectGroups.delete.delete'].endpoint },
	},
	groupAssignments: {
		list: { get: op['groupAssignments.list.get'].endpoint },
		create: { post: op['groupAssignments.create.post'].endpoint },
		getById: { get: op['groupAssignments.getById.get'].endpoint },
		delete: { delete: op['groupAssignments.delete.delete'].endpoint },
	},
	teamMembers: {
		list: { get: op['teamMembers.list.get'].endpoint },
		create: { post: op['teamMembers.create.post'].endpoint },
		getById: { get: op['teamMembers.getById.get'].endpoint },
		update: { put: op['teamMembers.update.put'].endpoint },
		delete: { delete: op['teamMembers.delete.delete'].endpoint },
	},
	users: {
		list: { get: op['users.list.get'].endpoint },
		create: { post: op['users.create.post'].endpoint },
		getById: { get: op['users.getById.get'].endpoint },
		update: { put: op['users.update.put'].endpoint },
	},
	csv: {
		import: { post: op['csv.import.post'].endpoint },
	},
	businesses: {
		list: { get: op['businesses.list.get'].endpoint },
		getById: { get: op['businesses.getById.get'].endpoint },
	},
	businessMembers: {
		list: { get: op['businessMembers.list.get'].endpoint },
		getById: { get: op['businessMembers.getById.get'].endpoint },
		update: { put: op['businessMembers.update.put'].endpoint },
	},
} as const;

export const nozbeTeamsEndpointSchemas = {
	'teams.list.get': {
		input: op['teams.list.get'].input,
		output: op['teams.list.get'].output,
	},
	'teams.getById.get': {
		input: op['teams.getById.get'].input,
		output: op['teams.getById.get'].output,
	},
	'teams.update.put': {
		input: op['teams.update.put'].input,
		output: op['teams.update.put'].output,
	},
	'projects.list.get': {
		input: op['projects.list.get'].input,
		output: op['projects.list.get'].output,
	},
	'projects.create.post': {
		input: op['projects.create.post'].input,
		output: op['projects.create.post'].output,
	},
	'projects.getById.get': {
		input: op['projects.getById.get'].input,
		output: op['projects.getById.get'].output,
	},
	'projects.update.put': {
		input: op['projects.update.put'].input,
		output: op['projects.update.put'].output,
	},
	'projects.delete.delete': {
		input: op['projects.delete.delete'].input,
		output: op['projects.delete.delete'].output,
	},
	'projects.fromTemplate.post': {
		input: op['projects.fromTemplate.post'].input,
		output: op['projects.fromTemplate.post'].output,
	},
	'tasks.pollNew.get': {
		input: op['tasks.pollNew.get'].input,
		output: op['tasks.pollNew.get'].output,
	},
	'tasks.pollUpdated.get': {
		input: op['tasks.pollUpdated.get'].input,
		output: op['tasks.pollUpdated.get'].output,
	},
	'tasks.list.get': {
		input: op['tasks.list.get'].input,
		output: op['tasks.list.get'].output,
	},
	'tasks.create.post': {
		input: op['tasks.create.post'].input,
		output: op['tasks.create.post'].output,
	},
	'tasks.getById.get': {
		input: op['tasks.getById.get'].input,
		output: op['tasks.getById.get'].output,
	},
	'tasks.update.put': {
		input: op['tasks.update.put'].input,
		output: op['tasks.update.put'].output,
	},
	'tasks.delete.delete': {
		input: op['tasks.delete.delete'].input,
		output: op['tasks.delete.delete'].output,
	},
	'taskEvents.list.get': {
		input: op['taskEvents.list.get'].input,
		output: op['taskEvents.list.get'].output,
	},
	'taskEvents.getById.get': {
		input: op['taskEvents.getById.get'].input,
		output: op['taskEvents.getById.get'].output,
	},
	'comments.list.get': {
		input: op['comments.list.get'].input,
		output: op['comments.list.get'].output,
	},
	'comments.create.post': {
		input: op['comments.create.post'].input,
		output: op['comments.create.post'].output,
	},
	'comments.getById.get': {
		input: op['comments.getById.get'].input,
		output: op['comments.getById.get'].output,
	},
	'comments.update.put': {
		input: op['comments.update.put'].input,
		output: op['comments.update.put'].output,
	},
	'comments.delete.delete': {
		input: op['comments.delete.delete'].input,
		output: op['comments.delete.delete'].output,
	},
	'attachments.getById.get': {
		input: op['attachments.getById.get'].input,
		output: op['attachments.getById.get'].output,
	},
	'attachments.delete.delete': {
		input: op['attachments.delete.delete'].input,
		output: op['attachments.delete.delete'].output,
	},
	'attachments.list.get': {
		input: op['attachments.list.get'].input,
		output: op['attachments.list.get'].output,
	},
	'attachments.create.post': {
		input: op['attachments.create.post'].input,
		output: op['attachments.create.post'].output,
	},
	'reminders.list.get': {
		input: op['reminders.list.get'].input,
		output: op['reminders.list.get'].output,
	},
	'reminders.create.post': {
		input: op['reminders.create.post'].input,
		output: op['reminders.create.post'].output,
	},
	'reminders.getById.get': {
		input: op['reminders.getById.get'].input,
		output: op['reminders.getById.get'].output,
	},
	'reminders.delete.delete': {
		input: op['reminders.delete.delete'].input,
		output: op['reminders.delete.delete'].output,
	},
	'taskRecurrences.list.get': {
		input: op['taskRecurrences.list.get'].input,
		output: op['taskRecurrences.list.get'].output,
	},
	'taskRecurrences.create.post': {
		input: op['taskRecurrences.create.post'].input,
		output: op['taskRecurrences.create.post'].output,
	},
	'taskRecurrences.getById.get': {
		input: op['taskRecurrences.getById.get'].input,
		output: op['taskRecurrences.getById.get'].output,
	},
	'taskRecurrences.update.put': {
		input: op['taskRecurrences.update.put'].input,
		output: op['taskRecurrences.update.put'].output,
	},
	'taskRecurrences.delete.delete': {
		input: op['taskRecurrences.delete.delete'].input,
		output: op['taskRecurrences.delete.delete'].output,
	},
	'projectAccesses.list.get': {
		input: op['projectAccesses.list.get'].input,
		output: op['projectAccesses.list.get'].output,
	},
	'projectAccesses.create.post': {
		input: op['projectAccesses.create.post'].input,
		output: op['projectAccesses.create.post'].output,
	},
	'projectAccesses.getById.get': {
		input: op['projectAccesses.getById.get'].input,
		output: op['projectAccesses.getById.get'].output,
	},
	'projectAccesses.update.put': {
		input: op['projectAccesses.update.put'].input,
		output: op['projectAccesses.update.put'].output,
	},
	'projectAccesses.delete.delete': {
		input: op['projectAccesses.delete.delete'].input,
		output: op['projectAccesses.delete.delete'].output,
	},
	'projectSections.list.get': {
		input: op['projectSections.list.get'].input,
		output: op['projectSections.list.get'].output,
	},
	'projectSections.create.post': {
		input: op['projectSections.create.post'].input,
		output: op['projectSections.create.post'].output,
	},
	'projectSections.getById.get': {
		input: op['projectSections.getById.get'].input,
		output: op['projectSections.getById.get'].output,
	},
	'projectSections.update.put': {
		input: op['projectSections.update.put'].input,
		output: op['projectSections.update.put'].output,
	},
	'projectSections.delete.delete': {
		input: op['projectSections.delete.delete'].input,
		output: op['projectSections.delete.delete'].output,
	},
	'tags.list.get': {
		input: op['tags.list.get'].input,
		output: op['tags.list.get'].output,
	},
	'tags.create.post': {
		input: op['tags.create.post'].input,
		output: op['tags.create.post'].output,
	},
	'tags.getById.get': {
		input: op['tags.getById.get'].input,
		output: op['tags.getById.get'].output,
	},
	'tags.update.put': {
		input: op['tags.update.put'].input,
		output: op['tags.update.put'].output,
	},
	'tagAssignments.list.get': {
		input: op['tagAssignments.list.get'].input,
		output: op['tagAssignments.list.get'].output,
	},
	'tagAssignments.create.post': {
		input: op['tagAssignments.create.post'].input,
		output: op['tagAssignments.create.post'].output,
	},
	'tagAssignments.getById.get': {
		input: op['tagAssignments.getById.get'].input,
		output: op['tagAssignments.getById.get'].output,
	},
	'tagAssignments.delete.delete': {
		input: op['tagAssignments.delete.delete'].input,
		output: op['tagAssignments.delete.delete'].output,
	},
	'projectGroups.list.get': {
		input: op['projectGroups.list.get'].input,
		output: op['projectGroups.list.get'].output,
	},
	'projectGroups.create.post': {
		input: op['projectGroups.create.post'].input,
		output: op['projectGroups.create.post'].output,
	},
	'projectGroups.getById.get': {
		input: op['projectGroups.getById.get'].input,
		output: op['projectGroups.getById.get'].output,
	},
	'projectGroups.update.put': {
		input: op['projectGroups.update.put'].input,
		output: op['projectGroups.update.put'].output,
	},
	'projectGroups.delete.delete': {
		input: op['projectGroups.delete.delete'].input,
		output: op['projectGroups.delete.delete'].output,
	},
	'groupAssignments.list.get': {
		input: op['groupAssignments.list.get'].input,
		output: op['groupAssignments.list.get'].output,
	},
	'groupAssignments.create.post': {
		input: op['groupAssignments.create.post'].input,
		output: op['groupAssignments.create.post'].output,
	},
	'groupAssignments.getById.get': {
		input: op['groupAssignments.getById.get'].input,
		output: op['groupAssignments.getById.get'].output,
	},
	'groupAssignments.delete.delete': {
		input: op['groupAssignments.delete.delete'].input,
		output: op['groupAssignments.delete.delete'].output,
	},
	'teamMembers.list.get': {
		input: op['teamMembers.list.get'].input,
		output: op['teamMembers.list.get'].output,
	},
	'teamMembers.create.post': {
		input: op['teamMembers.create.post'].input,
		output: op['teamMembers.create.post'].output,
	},
	'teamMembers.getById.get': {
		input: op['teamMembers.getById.get'].input,
		output: op['teamMembers.getById.get'].output,
	},
	'teamMembers.update.put': {
		input: op['teamMembers.update.put'].input,
		output: op['teamMembers.update.put'].output,
	},
	'teamMembers.delete.delete': {
		input: op['teamMembers.delete.delete'].input,
		output: op['teamMembers.delete.delete'].output,
	},
	'users.list.get': {
		input: op['users.list.get'].input,
		output: op['users.list.get'].output,
	},
	'users.create.post': {
		input: op['users.create.post'].input,
		output: op['users.create.post'].output,
	},
	'users.getById.get': {
		input: op['users.getById.get'].input,
		output: op['users.getById.get'].output,
	},
	'users.update.put': {
		input: op['users.update.put'].input,
		output: op['users.update.put'].output,
	},
	'csv.import.post': {
		input: op['csv.import.post'].input,
		output: op['csv.import.post'].output,
	},
	'businesses.list.get': {
		input: op['businesses.list.get'].input,
		output: op['businesses.list.get'].output,
	},
	'businesses.getById.get': {
		input: op['businesses.getById.get'].input,
		output: op['businesses.getById.get'].output,
	},
	'businessMembers.list.get': {
		input: op['businessMembers.list.get'].input,
		output: op['businessMembers.list.get'].output,
	},
	'businessMembers.getById.get': {
		input: op['businessMembers.getById.get'].input,
		output: op['businessMembers.getById.get'].output,
	},
	'businessMembers.update.put': {
		input: op['businessMembers.update.put'].input,
		output: op['businessMembers.update.put'].output,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof nozbeTeamsEndpoints>;

export const nozbeTeamsEndpointMeta = {
	'teams.list.get': op['teams.list.get'].meta,
	'teams.getById.get': op['teams.getById.get'].meta,
	'teams.update.put': op['teams.update.put'].meta,
	'projects.list.get': op['projects.list.get'].meta,
	'projects.create.post': op['projects.create.post'].meta,
	'projects.getById.get': op['projects.getById.get'].meta,
	'projects.update.put': op['projects.update.put'].meta,
	'projects.delete.delete': op['projects.delete.delete'].meta,
	'projects.fromTemplate.post': op['projects.fromTemplate.post'].meta,
	'tasks.pollNew.get': op['tasks.pollNew.get'].meta,
	'tasks.pollUpdated.get': op['tasks.pollUpdated.get'].meta,
	'tasks.list.get': op['tasks.list.get'].meta,
	'tasks.create.post': op['tasks.create.post'].meta,
	'tasks.getById.get': op['tasks.getById.get'].meta,
	'tasks.update.put': op['tasks.update.put'].meta,
	'tasks.delete.delete': op['tasks.delete.delete'].meta,
	'taskEvents.list.get': op['taskEvents.list.get'].meta,
	'taskEvents.getById.get': op['taskEvents.getById.get'].meta,
	'comments.list.get': op['comments.list.get'].meta,
	'comments.create.post': op['comments.create.post'].meta,
	'comments.getById.get': op['comments.getById.get'].meta,
	'comments.update.put': op['comments.update.put'].meta,
	'comments.delete.delete': op['comments.delete.delete'].meta,
	'attachments.getById.get': op['attachments.getById.get'].meta,
	'attachments.delete.delete': op['attachments.delete.delete'].meta,
	'attachments.list.get': op['attachments.list.get'].meta,
	'attachments.create.post': op['attachments.create.post'].meta,
	'reminders.list.get': op['reminders.list.get'].meta,
	'reminders.create.post': op['reminders.create.post'].meta,
	'reminders.getById.get': op['reminders.getById.get'].meta,
	'reminders.delete.delete': op['reminders.delete.delete'].meta,
	'taskRecurrences.list.get': op['taskRecurrences.list.get'].meta,
	'taskRecurrences.create.post': op['taskRecurrences.create.post'].meta,
	'taskRecurrences.getById.get': op['taskRecurrences.getById.get'].meta,
	'taskRecurrences.update.put': op['taskRecurrences.update.put'].meta,
	'taskRecurrences.delete.delete': op['taskRecurrences.delete.delete'].meta,
	'projectAccesses.list.get': op['projectAccesses.list.get'].meta,
	'projectAccesses.create.post': op['projectAccesses.create.post'].meta,
	'projectAccesses.getById.get': op['projectAccesses.getById.get'].meta,
	'projectAccesses.update.put': op['projectAccesses.update.put'].meta,
	'projectAccesses.delete.delete': op['projectAccesses.delete.delete'].meta,
	'projectSections.list.get': op['projectSections.list.get'].meta,
	'projectSections.create.post': op['projectSections.create.post'].meta,
	'projectSections.getById.get': op['projectSections.getById.get'].meta,
	'projectSections.update.put': op['projectSections.update.put'].meta,
	'projectSections.delete.delete': op['projectSections.delete.delete'].meta,
	'tags.list.get': op['tags.list.get'].meta,
	'tags.create.post': op['tags.create.post'].meta,
	'tags.getById.get': op['tags.getById.get'].meta,
	'tags.update.put': op['tags.update.put'].meta,
	'tagAssignments.list.get': op['tagAssignments.list.get'].meta,
	'tagAssignments.create.post': op['tagAssignments.create.post'].meta,
	'tagAssignments.getById.get': op['tagAssignments.getById.get'].meta,
	'tagAssignments.delete.delete': op['tagAssignments.delete.delete'].meta,
	'projectGroups.list.get': op['projectGroups.list.get'].meta,
	'projectGroups.create.post': op['projectGroups.create.post'].meta,
	'projectGroups.getById.get': op['projectGroups.getById.get'].meta,
	'projectGroups.update.put': op['projectGroups.update.put'].meta,
	'projectGroups.delete.delete': op['projectGroups.delete.delete'].meta,
	'groupAssignments.list.get': op['groupAssignments.list.get'].meta,
	'groupAssignments.create.post': op['groupAssignments.create.post'].meta,
	'groupAssignments.getById.get': op['groupAssignments.getById.get'].meta,
	'groupAssignments.delete.delete': op['groupAssignments.delete.delete'].meta,
	'teamMembers.list.get': op['teamMembers.list.get'].meta,
	'teamMembers.create.post': op['teamMembers.create.post'].meta,
	'teamMembers.getById.get': op['teamMembers.getById.get'].meta,
	'teamMembers.update.put': op['teamMembers.update.put'].meta,
	'teamMembers.delete.delete': op['teamMembers.delete.delete'].meta,
	'users.list.get': op['users.list.get'].meta,
	'users.create.post': op['users.create.post'].meta,
	'users.getById.get': op['users.getById.get'].meta,
	'users.update.put': op['users.update.put'].meta,
	'csv.import.post': op['csv.import.post'].meta,
	'businesses.list.get': op['businesses.list.get'].meta,
	'businesses.getById.get': op['businesses.getById.get'].meta,
	'businessMembers.list.get': op['businessMembers.list.get'].meta,
	'businessMembers.getById.get': op['businessMembers.getById.get'].meta,
	'businessMembers.update.put': op['businessMembers.update.put'].meta,
} as const satisfies RequiredPluginEndpointMeta<typeof nozbeTeamsEndpoints>;

export { nozbeTeamsOperations } from './operations';
export type {
	NozbeTeamsEndpointInputs,
	NozbeTeamsEndpointOutputs,
} from './types';
